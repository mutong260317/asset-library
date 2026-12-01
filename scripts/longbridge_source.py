"""Read-only CLI adapter. Reuses CLI login; never reads/copies credentials."""
import datetime as dt
import json
import logging
import os
import re
import shutil
import subprocess
import time
from zoneinfo import ZoneInfo

SNAPSHOT = None
LOG = logging.getLogger(__name__)


def _failure_kind(message):
    message = message.lower()
    for kind, pattern in (
        ("auth", r"unauthorized|unauthenticated|invalid token|token expired|login required|not logged in|登录|認證|认证|\b401\b"),
        ("entitlement", r"forbidden|permission|entitlement|subscription required|权限|權限|\b403\b"),
        ("rate_limit", r"rate.limit|too many requests|请求频率|限流|\b429\b"),
        ("timeout", r"timed?\s*out|timeout|超时|逾時|\b10060\b"),
        ("connection", r"\b1005[34]\b|\b10061\b|\bconnect(?:ion)?\b|connectionreset|broken pipe|network unreachable|连接|連線"),
    ):
        if re.search(pattern, message):
            return kind
    return "request_failed"


class LongbridgeError(ValueError):
    def __init__(self, kind, method, region):
        self.kind = kind
        super().__init__(f"Longbridge {kind}: method={method} region={region}")


def configure_snapshot(path):
    global SNAPSHOT
    from pathlib import Path
    SNAPSHOT = json.loads(Path(path).read_text(encoding="utf-8"))
    if SNAPSHOT.get("provider") != "Longbridge":
        raise ValueError("unexpected snapshot provider")


def canonical_symbol(symbol, market):
    if market == "US":
        return symbol + ".US"
    return symbol[2:] + (".SH" if symbol.startswith("sh") else ".SZ")


def product_symbol(code, market):
    return code + (".US" if market == "US" else ".SH" if code.startswith("5") else ".SZ")


def _read_rpc(method, params, timeout=75):
    exe = shutil.which("longbridge")
    if not exe:
        raise LongbridgeError("cli_unavailable", method, "unresolved")
    requests = [dict(jsonrpc="2.0", id=i, method=method, params=p) for i, p in enumerate(params)]
    env = dict(os.environ)
    region = (env.get("LONGBRIDGE_REGION") or "global").lower()
    routes = [region, "cn", "cn"] if region == "global" else [region, region]
    payload = "".join(json.dumps(request) + "\n" for request in requests)
    for attempt, route in enumerate(routes, 1):
        try:
            result = _rpc_attempt(exe, method, payload, len(requests), timeout,
                                  {**env, "LONGBRIDGE_REGION": route})
        except LongbridgeError as error:
            LOG.warning("%s attempt=%d/%d", error, attempt, len(routes))
            if error.kind not in ("timeout", "connection") or attempt == len(routes):
                raise
            # 优先切换可用路由。同一路由的第二次尝试做短暂退避。
            if routes[attempt] == route:
                time.sleep(1)
        else:
            if attempt > 1:
                LOG.info("Longbridge recovered: method=%s region=%s attempt=%d", method, route, attempt)
            return result


def _rpc_attempt(exe, method, payload, count, timeout, env):
    route = env["LONGBRIDGE_REGION"]
    try:
        output = subprocess.run([exe, "serve"], input=payload, capture_output=True, text=True,
                                encoding="utf-8", errors="surrogateescape", timeout=timeout, env=env)
    except subprocess.TimeoutExpired:
        raise LongbridgeError("timeout", method, route) from None
    except OSError:
        raise LongbridgeError("cli_start_failed", method, route) from None
    if output.returncode:
        raise LongbridgeError(_failure_kind(output.stderr), method, route)
    try:
        messages = [json.loads(line) for line in output.stdout.splitlines() if line.strip()]
        if any(not isinstance(message, dict) for message in messages):
            raise ValueError()
        responses = {}
        for message in messages:
            if "id" not in message or message["id"] is None:
                continue
            id_ = message["id"]
            if type(id_) is not int or not 0 <= id_ < count or id_ in responses:
                raise ValueError()
            responses[id_] = message
    except ValueError:
        raise LongbridgeError("invalid_response", method, route) from None
    results = [responses.get(i, {}).get("result") for i in range(count)]
    kinds = {}
    for i, result in enumerate(results):
        if result is None:
            message = responses.get(i, {})
            kind = _failure_kind(json.dumps(message["error"], ensure_ascii=False)) if "error" in message else "missing_response"
            kinds[kind] = kinds.get(kind, 0) + 1
    if kinds and all(result is None for result in results) and set(kinds) != {"rate_limit"}:
        kind = next(iter(kinds)) if len(kinds) == 1 else (
            "connection" if set(kinds) <= {"timeout", "connection", "missing_response"} and
            set(kinds) & {"timeout", "connection"} else "mixed_rpc_failure")
        raise LongbridgeError(kind, method, route)
    if kinds:
        LOG.warning("Longbridge partial RPC: method=%s region=%s failures=%s", method, route, kinds)
    return results


def fetch_quotes(symbols):
    result, = _read_rpc("quote.quote", [{"symbols": symbols}], timeout=12)
    if not isinstance(result, list) or not result:
        raise ValueError("Longbridge returned no quotes")
    return result


def _history_request(symbol, start, end, adjust):
    return dict(symbol=symbol, period="day", adjust_type=adjust, start=start.isoformat(),
                end=end.isoformat(), trade_sessions="intraday")


def fetch_product_candles(assets, now, days=10):
    start = now.date() - dt.timedelta(days=days)
    requests = [_history_request(product_symbol(a['c'], a['m']), start, now.date(), "none")
                for a in assets]
    method = "quote.history_candlesticks_by_date"
    results = _read_rpc(method, requests)
    missing = [i for i, result in enumerate(results) if not result]
    # A large batch can hit the provider's rolling request limit (e.g. 20/30s
    # across 41 products). Preserve successes and retry remaining failures up to
    # two rounds after the rolling window clears.
    for _ in range(2):
        if not missing or len(results) <= 25:
            break
        time.sleep(31)
        retry = _read_rpc(method, [requests[i] for i in missing])
        for i, result in zip(missing, retry):
            results[i] = result
        missing = [i for i, result in enumerate(results) if not result]
    return results


def dedupe_exact_bars(rows):
    """Drop only adjacent fully-identical bars.

    Longbridge occasionally repeats a daily candle (same date and OHLC), which
    otherwise fails the generic unique/ascending check. Same-date bars with
    different values are kept so checked_rows can still reject a real conflict.
    """
    out = []
    removed = 0
    for row in rows:
        if out and tuple(row) == tuple(out[-1]):
            removed += 1
            continue
        out.append(tuple(row))
    return out, removed


def rows_from_candles(candles, market):
    if not isinstance(candles, list) or not candles:
        raise ValueError("Longbridge returned no candles")
    zone = ZoneInfo("America/New_York" if market == "US" else "Asia/Shanghai")
    out = []
    for c in candles:
        if isinstance(c, list):
            c = dict(zip(("timestamp", "open", "close", "high", "low"), c))
        if c.get("trade_session", "Intraday").lower() != "intraday":
            raise ValueError("unexpected extended-hours candle")
        timestamp = c["timestamp"]
        if isinstance(timestamp, (int, float)):
            stamp = dt.datetime.fromtimestamp(timestamp, dt.timezone.utc)
        else:
            stamp = dt.datetime.fromisoformat(timestamp.replace("Z", "+00:00"))
        if stamp.tzinfo is None:
            raise ValueError("Longbridge timestamp lacks timezone")
        day = stamp.astimezone(zone).date().isoformat()
        out.append((day, *(float(c[k]) for k in ("open", "close", "high", "low"))))
    out, _removed = dedupe_exact_bars(out)
    return out


def fetch_longbridge(symbol, market, now=None, recent=False):
    if SNAPSHOT is not None:
        from market_quality import last_closed_session
        now = now or dt.datetime.now(dt.timezone.utc)
        observed = dt.datetime.fromisoformat(SNAPSHOT["observedAt"].replace("Z", "+00:00"))
        if observed.tzinfo is None or not dt.timedelta(0) <= now - observed <= dt.timedelta(hours=6):
            raise ValueError("imported Longbridge snapshot expired/future (six-hour limit)")
        if last_closed_session(market, observed) != last_closed_session(market, now):
            raise ValueError('snapshot was observed before latest session completed; cannot relabel intraday data as close')
        return rows_from_candles(SNAPSHOT["symbols"][canonical_symbol(symbol, market)], market)
    now = now or dt.datetime.now(dt.timezone.utc)
    start = now.date()-dt.timedelta(days=10) if recent else dt.date(now.year - 10, 1, 1)
    end = now.date()
    requests = []
    # Year-sized calls avoid silent per-request bar limits. No key in arguments.
    while start <= end:
        stop = min(dt.date(start.year, 12, 31), end)
        adjust = "forward" if market == "US" and not recent else "none"
        requests.append(_history_request(canonical_symbol(symbol, market), start, stop, adjust))
        start = stop + dt.timedelta(days=1)
    pages = _read_rpc("quote.history_candlesticks_by_date", requests)
    if any(not isinstance(page, list) for page in pages):
        raise ValueError("Longbridge daily history has a failed or missing page")
    return rows_from_candles([candle for page in pages for candle in page], market)
