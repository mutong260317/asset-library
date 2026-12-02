/* ============================================================
 * 分批定投计划器 + 组合历史回撤压力测试 · 纯逻辑层 dca.js
 * ------------------------------------------------------------
 * 只做算术，不碰 DOM、不碰 localStorage、不发起网络请求。
 * 数据来源：data.js 的静态目标权重（decision.w）与单标的历史最大
 * 回撤（signal.drawdown.historicalMax）。所有结果均为「静态目标权重
 * × 历史回撤的算术估算」，不构成投资建议或回撤保证。
 * 用法：
 *   浏览器：<script src="./dca.js"> → window.DCA
 *   Node：   require("./dca.js")
 * ============================================================ */
(function (root, factory) {
  var api = factory();
  if (typeof module !== "undefined" && module.exports) { module.exports = api; }
  if (root) { root.DCA = api; }
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  var TIERS = ["c", "y", "a"];
  var TIER_LABEL = { c: "保守", y: "基准", a: "激进" };
  var MARKET_LABEL = { A: "A股", US: "美股" };
  var MARKET_CCY = { A: "CNY", US: "USD" };
  var MARKET_SYMBOL = { A: "¥", US: "$" };
  // 分期期数快捷档位（也允许用户自定义正整数）
  var PERIOD_PRESETS = [3, 6, 12];
  // 抗跌/防守类判定：历史最大回撤绝对值 ≤ 该值（%），视为抗跌/防守类资产
  var DEFENSIVE_DRAWDOWN_LIMIT = 30;

  function isFiniteNum(v) { return typeof v === "number" && isFinite(v); }

  /* 四舍五入到 decimals 位（half-up）。仅用于展示类数值，金额分配走 allocate。 */
  function round(n, decimals) {
    if (!isFiniteNum(n)) return NaN;
    decimals = decimals == null ? 2 : decimals;
    var f = Math.pow(10, decimals);
    return Math.round((n + Number.EPSILON) * f) / f;
  }

  /* 预算按权重分配，金额四舍五入到 decimals 位且总和守恒（最大余数法，整数最小单位结算）。
   * 与 rebalance.js 的 allocateAmounts 算法一致，此处独立实现以便 dca.js 单独加载。 */
  function allocate(budget, weights, decimals) {
    decimals = decimals == null ? 2 : decimals;
    weights = weights || [];
    if (!isFiniteNum(budget) || budget <= 0) return weights.map(function () { return 0; });
    var factor = Math.pow(10, decimals);
    var sumW = 0;
    for (var i = 0; i < weights.length; i++) { var w = weights[i]; if (isFiniteNum(w) && w > 0) sumW += w; }
    if (sumW <= 0) return weights.map(function () { return 0; });

    var totalUnits = Math.round(budget * factor);
    var items = weights.map(function (w, idx) {
      var ww = isFiniteNum(w) && w > 0 ? w : 0;
      var exactUnits = budget * (ww / sumW) * factor;
      var floor = Math.floor(exactUnits + 1e-9);
      return { i: idx, units: floor, rem: exactUnits - floor };
    });
    var assigned = items.reduce(function (s, it) { return s + it.units; }, 0);
    var remain = totalUnits - assigned;
    items.sort(function (a, b) { return (b.rem - a.rem) || (a.i - b.i); });
    for (var k = 0; k < remain && k < items.length; k++) items[k].units += 1;
    items.sort(function (a, b) { return a.i - b.i; });

    var result = items.map(function (it) { return it.units; });
    var finalSum = result.reduce(function (s, v) { return s + v; }, 0);
    var diff = totalUnits - finalSum;
    if (diff !== 0 && result.length) result[0] += diff;
    return result.map(function (v) { return v / factor; });
  }

  /* 参考股数估算：金额 ÷ 收盘价，向下取整。缺失/非法价格返回 null（不做猜测、不补 0）。 */
  function estimateShares(amount, price) {
    if (!isFiniteNum(price) || price <= 0) return null;
    if (!isFiniteNum(amount) || amount <= 0) return 0;
    return Math.floor(amount / price);
  }

  /* 从 assets 提取某市场某档位的行（含权重 / 收盘价 / 历史最大回撤），按权重降序、代码升序稳定排序。
   * 价格仅在 signal.priceStatus === "checked" 且为正数时取用，否则为 null。
   * 历史最大回撤仅在 signal.drawdown.historicalMax 为负数时取用，否则为 null（缺失时显式提示，不猜 0）。 */
  function marketRows(assets, market, tier) {
    return (assets || []).filter(function (x) { return x && x.m === market; })
      .map(function (x) {
        var d = x.decision && x.decision.w ? x.decision.w : {};
        var w = isFiniteNum(d[tier]) && d[tier] > 0 ? d[tier] : 0;
        var s = x.signal || {};
        var price = (s.priceStatus === "checked" && isFiniteNum(s.price) && s.price > 0) ? s.price : null;
        var dd = (s.drawdown && isFiniteNum(s.drawdown.historicalMax) && s.drawdown.historicalMax < 0) ? s.drawdown.historicalMax : null;
        return { code: x.c, name: x.n, cat: x.cat || "", weight: w, price: price, priceAsOf: s.priceAsOf || null, historicalMax: dd };
      })
      .sort(function (a, b) { return (b.weight - a.weight) || (a.code < b.code ? -1 : 1); });
  }

  /* 该市场行内最近收盘日（取所有非空 priceAsOf 的最大值）；无则返回 "—"。 */
  function latestCloseDate(rows) {
    var d = null;
    (rows || []).forEach(function (r) {
      if (r && r.priceAsOf && (!d || r.priceAsOf > d)) d = r.priceAsOf;
    });
    return d || "—";
  }

  /* ============================================================
   * 分批定投计划器（DCA）
   * planDca(opts)：
   *   opts.budget   总建仓预算（或 opts.perPeriod 每期固定投入，二选一）
   *   opts.periods  分期期数（正整数，1–360）
   *   opts.weights  各标的目标权重（百分比口径，如 12 表示 12%）
   *   opts.prices   各标的收盘价（与 weights 等长；缺失传 null）
   * 返回：
   *   { mode, periods, perPeriod, inputBudget, amounts[], totals[], shares[],
   *     effectiveTotal, gap } 或 null（输入非法）
   *   amounts[i]  = 每期该标的建议投入（四舍五入到分，各期合计守恒）
   *   totals[i]   = 该标的 N 期累计投入 = amounts[i] × periods（四舍五入到分）
   *   effectiveTotal = 各标的累计投入之和（与输入预算可能因每期舍入到分产生极小尾差）
   * ============================================================ */
  function planDca(opts) {
    opts = opts || {};
    var periods = parseInt(opts.periods, 10);
    if (!isFiniteNum(periods) || periods < 1 || periods > 360) return null;
    var weights = opts.weights || [];
    var prices = opts.prices || [];
    var perPeriod = parseFloat(opts.perPeriod);
    var budget = parseFloat(opts.budget);
    var mode;
    if (isFiniteNum(perPeriod) && perPeriod > 0) { mode = "per-period"; budget = perPeriod * periods; }
    else if (isFiniteNum(budget) && budget > 0) { mode = "budget"; perPeriod = budget / periods; }
    else return null;

    var amounts = allocate(perPeriod, weights);
    var totals = amounts.map(function (a) { return round(a * periods, 2); });
    var shares = amounts.map(function (a, i) { return estimateShares(a, prices[i]); });
    var effectiveTotal = round(totals.reduce(function (s, v) { return s + v; }, 0), 2);
    return {
      mode: mode,
      periods: periods,
      perPeriod: round(perPeriod, 2),
      inputBudget: round(budget, 2),
      amounts: amounts,
      totals: totals,
      shares: shares,
      effectiveTotal: effectiveTotal,
      gap: round(effectiveTotal - budget, 2)
    };
  }

  /* 生成 Markdown 分批定投备忘。ctx: { market, tier, plan, meta, rows }。 */
  function buildDcaMemo(ctx) {
    ctx = ctx || {};
    var rows = ctx.rows || [];
    var plan = ctx.plan;
    if (!plan) return null;
    var market = ctx.market === "US" ? "US" : "A";
    var tier = TIERS.indexOf(ctx.tier) >= 0 ? ctx.tier : "y";
    var sym = MARKET_SYMBOL[market];
    var ccy = MARKET_CCY[market];
    var meta = ctx.meta || {};
    var closeDate = latestCloseDate(rows);
    var lines = [];
    lines.push("# 分批定投备忘（" + MARKET_LABEL[market] + " · " + TIER_LABEL[tier] + "档）");
    lines.push("");
    lines.push("- 模式：分批定投（" + plan.periods + " 期）");
    lines.push("- 总预算：" + sym + plan.inputBudget.toFixed(2) + "（" + ccy + "）· 每期投入：" + sym + plan.perPeriod.toFixed(2));
    if (plan.gap !== 0) lines.push("- 尾差说明：因每期四舍五入到分，N 期累计与输入预算相差 " + sym + plan.gap.toFixed(2));
    lines.push("");
    lines.push("| 标的 | 目标权重 | 每期投入 | 累计投入 | 参考收盘价 | 参考股数/期 |");
    lines.push("| --- | ---: | ---: | ---: | ---: | ---: |");
    rows.forEach(function (r, i) {
      var shares = plan.shares[i];
      lines.push("| " + r.code + " " + r.name + " | " + r.weight + "% | " + sym + plan.amounts[i].toFixed(2) +
        " | " + sym + plan.totals[i].toFixed(2) + " | " + (r.price == null ? "—" : r.price) +
        " | " + (shares == null ? "—" : shares) + " |");
    });
    lines.push("");
    lines.push("> 仅按静态目标权重算术计算，不构成自动交易建议。");
    lines.push("> 研究日期：" + (meta.updated || "—") + "；收盘日：" + closeDate + "（" + ccy + "）。");
    return lines.join("\n");
  }

  /* ============================================================
   * 组合历史回撤压力测试（纯前端算术估算）
   * stressTest(opts)：
   *   opts.weights   各标的权重（百分比口径，目标权重或金额换算后的占比）
   *   opts.drawdowns 各标的历史最大回撤（负数百分比，如 -46；缺失传 null）
   *   opts.total     组合总金额（用于模拟最大浮亏金额；可为 null）
   *   opts.codes/names 用于缺失标的显式提示（可选）
   *   opts.defensiveLimit 抗跌阈值（|回撤|≤该值%，默认 30）
   * 返回：
   *   { weightedDrawdown, maxLoss, defensivePct, defensiveWeight, coveredWeight,
   *     coveredPct, missingWeight, missing[], totalWeight, rows[] }
   *   - weightedDrawdown：覆盖部分的加权历史最大回撤（负数百分比）；无有效数据时为 null
   *   - maxLoss：total × weightedDrawdown / 100（负数金额）；无 total 或无法估算时为 null
   *   - missing：有仓位但缺历史最大回撤的标的（绝不静默当 0、绝不编造）
   * ============================================================ */
  function stressTest(opts) {
    opts = opts || {};
    var weights = opts.weights || [];
    var drawdowns = opts.drawdowns || [];
    var codes = opts.codes || [];
    var names = opts.names || [];
    var total = parseFloat(opts.total);
    var limit = isFiniteNum(opts.defensiveLimit) ? Math.abs(opts.defensiveLimit) : DEFENSIVE_DRAWDOWN_LIMIT;
    var n = Math.max(weights.length, drawdowns.length);
    var coveredW = 0, defensiveW = 0, totalW = 0, wsum = 0, missing = [], rows = [];
    for (var i = 0; i < n; i++) {
      var w = isFiniteNum(weights[i]) && weights[i] > 0 ? weights[i] : 0;
      var dd = isFiniteNum(drawdowns[i]) && drawdowns[i] < 0 ? drawdowns[i] : null;
      var code = codes[i] != null ? codes[i] : ("" + (i + 1));
      var name = names[i] != null ? names[i] : "";
      totalW += w;
      if (w > 0) {
        if (dd == null) {
          missing.push({ code: code, name: name, weight: w });
        } else {
          coveredW += w;
          wsum += w * dd;
          if (Math.abs(dd) <= limit) defensiveW += w;
        }
      }
      rows.push({ code: code, name: name, weight: w, historicalMax: dd });
    }
    var weightedDrawdown = coveredW > 0 ? wsum / coveredW : null;
    var maxLoss = (weightedDrawdown != null && isFiniteNum(total) && total > 0) ? round(total * weightedDrawdown / 100, 2) : null;
    var defensivePct = totalW > 0 ? round((defensiveW / totalW) * 100, 2) : 0;
    var coveredPct = totalW > 0 ? round((coveredW / totalW) * 100, 2) : 0;
    var missingWeight = round(totalW - coveredW, 6);
    return {
      weightedDrawdown: weightedDrawdown,
      maxLoss: maxLoss,
      defensivePct: defensivePct,
      defensiveWeight: defensiveW,
      coveredWeight: coveredW,
      coveredPct: coveredPct,
      missingWeight: missingWeight,
      missing: missing,
      totalWeight: totalW,
      rows: rows
    };
  }

  return {
    TIERS: TIERS,
    TIER_LABEL: TIER_LABEL,
    MARKET_LABEL: MARKET_LABEL,
    MARKET_CCY: MARKET_CCY,
    MARKET_SYMBOL: MARKET_SYMBOL,
    PERIOD_PRESETS: PERIOD_PRESETS,
    DEFENSIVE_DRAWDOWN_LIMIT: DEFENSIVE_DRAWDOWN_LIMIT,
    round: round,
    allocate: allocate,
    estimateShares: estimateShares,
    marketRows: marketRows,
    latestCloseDate: latestCloseDate,
    planDca: planDca,
    buildDcaMemo: buildDcaMemo,
    stressTest: stressTest
  };
});
