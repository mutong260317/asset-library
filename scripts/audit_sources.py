"""只读行情体检。缺省比较 41 个产品和 9 个宽基；位置参数保留导出文件诊断。"""
import argparse
from collections import Counter
from concurrent.futures import ThreadPoolExecutor
import datetime as dt
import hashlib
import json
import logging
from pathlib import Path
import statistics

from fetch_drawdown import TARGETS, fetch_a_akshare, fetch_a_tencent, fetch_us_akshare, http_get, load_reviewed_jumps
from longbridge_source import canonical_symbol, fetch_longbridge, fetch_product_candles, product_symbol, rows_from_candles
from market_quality import (APPROVED_MOVE_TOLERANCE, checked_rows, consistent_ohlc, last_closed_session,
                            positive_ohlc, schedule, utc_now)
from refresh_asset_prices import asset_data, fetch_product_akshare, load_split_ratios
from reviewed_bars import load_reviewed_bars

ROOT = Path(__file__).resolve().parents[1]
PROVIDERS = ("Longbridge", "AkShare(新浪)", "腾讯证券")
PRODUCT_DAYS = 45


def audit(path):
    raw=Path(path).read_bytes();snapshot=json.loads(raw)
    results=[]
    now=dt.datetime.fromisoformat(snapshot['observedAt'].replace('Z','+00:00'))
    for symbol,candles in snapshot['symbols'].items():
        row={'symbol':symbol,'receivedBars':len(candles),'status':'quarantined'}
        try:
            market='US' if symbol.endswith('.US') else 'A'
            _,quality=checked_rows(rows_from_candles(candles,market),market,now)
            row.update(status='checked',quality=quality)
        except Exception as error:row['reason']=str(error)
        results.append(row)
    return {'provider':snapshot['provider'],'observedAt':snapshot['observedAt'],
            'exportSHA256':hashlib.sha256(raw).hexdigest(),'symbols':results,
            'note':'Passing these checks is not an independent price audit. Quarantined series must not replace trusted data.'}


def universe():
    products = [dict(group="产品", code=a["c"], market=a["m"], symbol=product_symbol(a["c"], a["m"]),
                     limit=.60 if a["cat"] == "杠杆" else .15) for a in asset_data(ROOT)["assets"]]
    indices = [dict(group="宽基", code=code, market=market, symbol=canonical_symbol(symbol, market),
                    feed=symbol, start=start, limit=.15) for code, _, market, symbol, _, start in TARGETS]
    return products + indices


def tencent_us_symbols(targets):
    # 腾讯日线需要其自己的交易所后缀。报价接口只用于解析标识符。
    codes = sorted({t["code"] for t in targets if t["market"] == "US"})
    if not codes:
        return {}
    response = http_get("https://qt.gtimg.cn/q=" + ",".join("us" + code for code in codes), timeout=8)
    result = {}
    for line in response.text.splitlines():
        name, _, payload = line.partition("=")
        fields = payload.split("~")
        code = name.strip().removeprefix("v_us")
        if code in codes and len(fields) > 2 and fields[2].partition(".")[0] == code:
            result[code] = "us" + fields[2]
    return result


def tencent_raw(symbol, market, count):
    endpoint = "usfqkline" if market == "US" else "fqkline"
    # 美股接口要求复权参数，取原始 day 字段，拒绝用 hfqday/qfqday 混入未复权比较。
    adjust = "hfq" if market == "US" else ""
    rows, end = [], ""
    # 美股单次上限 1000；后一页以首日之前一天为上界。
    for offset in range(0, count, 1000):
        size = min(1000, count - offset)
        url = f"https://web.ifzq.gtimg.cn/appstock/app/{endpoint}/get?param={symbol},day,,{end},{size},{adjust}"
        payload = http_get(url, timeout=8).json()
        data = (payload.get("data") or {}).get(symbol, {})
        page = data.get("day")
        if payload.get("code") != 0 or not page:
            raise ValueError("腾讯未返回原始 day 日线")
        rows = [(r[0], *map(float, r[1:5])) for r in page] + rows
        if len(page) < size:
            break
        end = (dt.date.fromisoformat(page[0][0]) - dt.timedelta(days=1)).isoformat()
    return rows


def fetch_series(provider, targets, now):
    products = [t for t in targets if t["group"] == "产品"]
    if provider == "Longbridge" and products:
        try:
            product_bars = dict(zip((t["code"] for t in products),
                                    fetch_product_candles([{"c": t["code"], "m": t["market"]} for t in products],
                                                          now, days=PRODUCT_DAYS)))
        except ValueError as error:
            product_bars = dict.fromkeys((t["code"] for t in products), error)
    if provider == "腾讯证券":
        try:
            tencent_symbols = tencent_us_symbols(targets)
        except Exception as error:
            tencent_symbols = error
    for target in targets:
        product = target["group"] == "产品"
        code, market = target["code"], target["market"]
        basis = ("unadjusted" if product else "index" if market == "A" else
                 "qfq" if provider == "Longbridge" else "unadjusted")
        try:
            if provider == "Longbridge":
                if product:
                    candles = product_bars[code]
                    if isinstance(candles, Exception):
                        raise candles
                    rows = rows_from_candles(candles, market)
                else:
                    rows = fetch_longbridge(target["feed"], market, now)
            elif provider == "AkShare(新浪)":
                rows = (fetch_product_akshare(code, market) if product else
                        fetch_us_akshare(code) if market == "US" else fetch_a_akshare(target["feed"]))
            elif not product and market == "A":
                rows = fetch_a_tencent(target["feed"])
            else:
                if market == "US" and isinstance(tencent_symbols, Exception):
                    raise tencent_symbols
                symbol = (tencent_symbols.get(code) if market == "US" else
                          target["symbol"][-2:].lower() + code)
                if not symbol:
                    raise ValueError("腾讯交易所代码未解析")
                rows = tencent_raw(symbol, market, PRODUCT_DAYS if product else 2000)
            yield basis, rows, None
        except Exception as error:
            yield basis, [], error


def diagnose(rows, target, provider, basis, now, expected, reviews, moves, splits):
    latest = expected[target["market"]]
    cutoff = ((now.date() - dt.timedelta(days=PRODUCT_DAYS)).isoformat()
              if target["group"] == "产品" else target["start"])
    window = [tuple(row) for row in rows if not cutoff or row[0] >= cutoff]
    review = reviews.get((target["symbol"], provider, basis), {})
    code = target["code"]
    split_ratios = splits.get(code, {}) if basis == "unadjusted" else {}
    approved = moves.get(code, {})
    market = target["market"]
    try:
        checked, quality = checked_rows(window, market, now, minimum_rows=1 if target["group"] == "产品" else 200,
                                        max_daily_move=target["limit"], approved_moves=approved,
                                        split_ratios=split_ratios, reviewed_bars=review)
        status, details = "通过", []
        details += [f'{bar["date"]} 复核修复 {bar["id"]} {bar["original"]} → {bar["replacement"]}'
                    for bar in quality["reviewedBars"]]
        details += [f"{day} 复核跳变" for day in quality["approvedJumps"]]
        details += [f"{day} 已核实拆股，仅调整跳变校验" for day in quality["reviewedSplits"]]
        return status, {r[0]: r[2] for r in checked}, details
    except ValueError as error:
        details = [str(error)]

    # 隔离源的有效单日仍可用于诊断价差；重复日、坏 OHLC、未收盘日不参与。
    cal, _ = schedule(market, now)
    first = cal.first_session.date().isoformat()
    valid, seen, duplicated = {}, set(), set()
    previous = None
    for row in [r for r in window if first <= r[0] <= latest][-2000:]:
        day, *values = row
        try:
            is_session = cal.is_session(day)
        except ValueError:
            details.append(f"{day} 日期格式异常")
            continue
        if day in seen or previous and day < previous:
            details.append(f"{day} 重复或逆序")
            duplicated.add(day)
        seen.add(day)
        previous = day
        if not is_session:
            details.append(f"{day} 非交易日")
        elif not positive_ohlc(values) or not consistent_ohlc(values):
            details.append(f"{day} 异常 O/C/H/L {values}")
        else:
            valid[day] = values[1]
    for day in duplicated:
        valid.pop(day, None)
    days = sorted(valid)
    if days:
        sessions = (session.date().isoformat() for session in cal.sessions_in_range(days[0], latest))
        missing = [session for session in sessions if session not in seen]
        if missing:
            details.append(f"交易日缺口 {len(missing)} 日：{', '.join(missing[:8])}" +
                           ("…" if len(missing) > 8 else ""))
    for left, right in zip(days, days[1:]):
        if cal.next_session(left).date().isoformat() != right:
            continue
        move = valid[right] * split_ratios.get(right, 1) / valid[left] - 1
        if abs(move) > target["limit"] and abs(move - approved.get(right, 0)) > APPROVED_MOVE_TOLERANCE:
            details.append(f"{right} 跳变 {move:+.2%}")
    return "隔离", valid, list(dict.fromkeys(details))


def compare(left, right):
    days = sorted(left.keys() & right.keys())
    if not days:
        return "无重叠"
    gaps = [abs(left[d] - right[d]) / right[d] for d in days]
    high = max(range(len(days)), key=gaps.__getitem__)
    return (f"{len(days)}日（{days[0]} 至 {days[-1]}），中位 {statistics.median(gaps):.3%}，"
            f"最大 {gaps[high]:.3%}（{days[high]}），>0.5% {sum(g > .005 for g in gaps)} 日")


def source_report(targets, now):
    expected = {market: last_closed_session(market, now) for market in ("US", "A")}
    reviews, moves, splits = load_reviewed_bars(), load_reviewed_jumps(), load_split_ratios()

    def inspect(provider):
        results = []
        for target, (basis, rows, error) in zip(targets, fetch_series(provider, targets, now)):
            if rows:
                status, closes, details = diagnose(rows, target, provider, basis, now, expected, reviews, moves, splits)
            else:
                # 异常类型足以诊断外部库失败，避免把响应体或环境信息抄入报告。
                description = str(error) if isinstance(error, ValueError) else type(error).__name__
                status, closes, details = "不可用", {}, [description[:180] if error else "无日线"]
            results.append((status, basis, len(rows), closes, details))
        return results

    with ThreadPoolExecutor(max_workers=len(PROVIDERS)) as pool:
        sources = list(pool.map(inspect, PROVIDERS))
    report = ["# 行情源体检", "", f"- 观测时间（UTC） {now.isoformat()}",
              f'- 最近已完成交易日 A 股 {expected["A"]} · 美股 {expected["US"]}',
              f"- 检查 {len(targets)} 项。产品近 {PRODUCT_DAYS} 个自然日，宽基最多 2000 个交易日。",
              "- 价差按相同交易日的收盘计算（右侧来源为分母）。不同复权口径的价差仅作参考。",
              "- 隔离序列的有效单日也可参与比对，不代表该序列通过行情发布校验。", "",
              "| 来源 | 通过 | 隔离 | 不可用 |", "| --- | ---: | ---: | ---: |"]
    for provider, results in zip(PROVIDERS, sources):
        totals = Counter(result[0] for result in results)
        report.append(f"| {provider} | {totals['通过']} | {totals['隔离']} | {totals['不可用']} |")
    report += ["", "## 逐标的日线质量", "", "| 标的 | 来源 | 状态 | 口径 | 返回根数 | 可比较交易日 |",
               "| --- | --- | --- | --- | ---: | --- |"]
    comparisons, anomalies = [], []
    for target, results in zip(targets, zip(*sources)):
        name = f'{target["group"]} {target["symbol"]}'
        for provider, (status, basis, count, closes, details) in zip(PROVIDERS, results):
            span = f"{min(closes)} 至 {max(closes)}（{len(closes)}日）" if closes else "—"
            report.append(f"| {name} | {provider} | {status} | {basis} | {count} | {span} |")
            if details:
                anomalies += [f"- {name} · {provider} · {detail}" for detail in details]
        for i, j in ((0, 1), (0, 2), (1, 2)):
            left, right = results[i], results[j]
            basis = "（口径不同）" if left[1] != right[1] else ""
            comparisons.append(f"| {name} | {PROVIDERS[i]} / {PROVIDERS[j]}{basis} | {compare(left[3], right[3])} |")
    return "\n".join(report + ["", "## 重叠交易日价差", "", "| 标的 | 来源对 | 收盘价差 |",
                               "| --- | --- | --- |"] + comparisons +
                     ["", "## 异常与复核记录", ""] + (anomalies or ["- 本次未发现。"])) + "\n"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("input", nargs="?", help="已有长桥导出（沿用 JSON 诊断模式）")
    parser.add_argument("--output", type=Path, help="可选报告输出文件；默认输出到终端")
    parser.add_argument("--symbol", nargs="+", help="样本检查，如 SPY.US 510300.SH SH000300")
    args = parser.parse_args()
    logging.basicConfig(level=logging.INFO, format="%(levelname)s %(message)s")
    if args.input:
        if args.symbol:
            parser.error("导出诊断与 --symbol 不能同时使用")
        report = json.dumps(audit(args.input), ensure_ascii=False, indent=2) + "\n"
    else:
        targets = universe()
        if args.symbol:
            chosen = {symbol.upper() for symbol in args.symbol}
            known = {t[key] for t in targets for key in ("code", "symbol")}
            if chosen - known:
                parser.error("未知标的 " + ", ".join(sorted(chosen - known)))
            targets = [t for t in targets if {t["code"], t["symbol"]} & chosen]
        report = source_report(targets, utc_now())
    if args.output:
        # 防止指定已存在的市场/状态文件作为报告路径而覆盖数据。
        with args.output.open("x", encoding="utf-8") as output:
            output.write(report)
    else:
        print(report, end="")


if __name__ == "__main__":
    main()
