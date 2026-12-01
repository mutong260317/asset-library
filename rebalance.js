/* ============================================================
 * 预算分配 / 持仓再平衡计算器 · 纯逻辑层 rebalance.js
 * ------------------------------------------------------------
 * 只做算术，不碰 DOM、不碰 localStorage、不发起网络请求。
 * 所有金额均为「按 data.js 静态目标权重的算术结果」，不构成投资建议。
 * 用法：
 *   浏览器：<script src="./rebalance.js"> → window.REBALANCE
 *   Node：   require("./rebalance.js")
 * ============================================================ */
(function (root, factory) {
  var api = factory();
  if (typeof module !== "undefined" && module.exports) { module.exports = api; }
  if (root) { root.REBALANCE = api; }
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  var TIERS = ["c", "y", "a"];
  var TIER_LABEL = { c: "保守", y: "基准", a: "激进" };
  var MARKET_LABEL = { A: "A股", US: "美股" };
  var MARKET_CCY = { A: "CNY", US: "USD" };
  var MARKET_SYMBOL = { A: "¥", US: "$" };
  // 偏离预警阈值（百分点）：|当前占比 - 目标权重| 达到该值即高亮提醒
  var DEVIATION_WARN_PCT = 5;

  function isFiniteNum(v) { return typeof v === "number" && isFinite(v); }

  /* 四舍五入到 decimals 位（half-up）。仅用于展示类数值，金额分配走 allocateAmounts。 */
  function round(n, decimals) {
    if (!isFiniteNum(n)) return NaN;
    decimals = decimals == null ? 2 : decimals;
    var f = Math.pow(10, decimals);
    return Math.round((n + Number.EPSILON) * f) / f;
  }

  /* 预算按权重分配，金额四舍五入到 decimals 位且总和守恒（最大余数法，整数最小单位结算）。
   * weights：权重数组（任意单位，内部按占比归一）。返回与 weights 等长的金额数组，各元素保留
   * decimals 位小数，且总和与 budget 在浮点容差内一致。 */
  function allocateAmounts(budget, weights, decimals) {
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
    // 余数从大到小补足，并列时按原顺序稳定
    items.sort(function (a, b) { return (b.rem - a.rem) || (a.i - b.i); });
    for (var k = 0; k < remain && k < items.length; k++) items[k].units += 1;
    items.sort(function (a, b) { return a.i - b.i; });

    var result = items.map(function (it) { return it.units; });
    var finalSum = result.reduce(function (s, v) { return s + v; }, 0);
    var diff = totalUnits - finalSum;
    if (diff !== 0 && result.length) result[0] += diff; // 兜底：浮点极端情况仍保证守恒
    return result.map(function (v) { return v / factor; });
  }

  /* 参考股数估算：金额 ÷ 收盘价，向下取整。缺失/非法价格返回 null（不做猜测、不补 0）。 */
  function estimateShares(amount, price) {
    if (!isFiniteNum(price) || price <= 0) return null;
    if (!isFiniteNum(amount) || amount <= 0) return 0;
    return Math.floor(amount / price);
  }

  /* 持仓再平衡偏离计算。
   * holdings：各标的当前金额（与 weights 等长，或更短按 0 处理）
   * weights ：各标的目标权重（百分比口径，如 12 表示 12%）
   * opts.total：持仓合计（缺省由 holdings 求和）；opts.threshold：预警阈值百分点（缺省 5）
   * 返回 { total, rows:[{ holding, weight, currentPct, targetPct, deviation, delta, warn }] }
   *   deviation = 当前占比 - 目标权重（正=超配，负=欠配）
   *   delta     = (目标权重 - 当前占比) × 合计（正=应补，负=应减） */
  function computeDeviations(holdings, weights, opts) {
    holdings = holdings || [];
    weights = weights || [];
    opts = opts || {};
    var threshold = opts.threshold == null ? DEVIATION_WARN_PCT : opts.threshold;
    var total = isFiniteNum(opts.total) ? opts.total : null;
    if (total == null) {
      total = holdings.reduce(function (s, h) { return s + (isFiniteNum(h) && h > 0 ? h : 0); }, 0);
    }
    var n = Math.max(holdings.length, weights.length);
    var rows = [];
    for (var i = 0; i < n; i++) {
      var h = i < holdings.length && isFiniteNum(holdings[i]) && holdings[i] > 0 ? holdings[i] : 0;
      var w = i < weights.length && isFiniteNum(weights[i]) && weights[i] > 0 ? weights[i] : 0;
      var currentPct = total > 0 ? (h / total) * 100 : 0;
      var deviation = currentPct - w;
      var delta = total > 0 ? ((w - currentPct) / 100) * total : 0;
      rows.push({
        holding: h, weight: w, currentPct: currentPct, targetPct: w,
        deviation: deviation, delta: delta, warn: Math.abs(deviation) >= threshold
      });
    }
    return { total: total, rows: rows };
  }

  /* 从 assets 提取某市场某档位的行（含权重/收盘价），按权重降序、代码升序稳定排序。
   * 价格仅在 signal.priceStatus === "checked" 且为正数时取用，否则为 null。 */
  function marketRows(assets, market, tier) {
    return (assets || []).filter(function (x) { return x && x.m === market; })
      .map(function (x) {
        var d = x.decision && x.decision.w ? x.decision.w : {};
        var w = isFiniteNum(d[tier]) && d[tier] > 0 ? d[tier] : 0;
        var s = x.signal || {};
        var price = (s.priceStatus === "checked" && isFiniteNum(s.price) && s.price > 0) ? s.price : null;
        return { code: x.c, name: x.n, cat: x.cat, weight: w, price: price, priceAsOf: s.priceAsOf || null };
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

  /* 生成 Markdown 调仓备忘。ctx: { mode, market, tier, budget, holdings, meta, rows }。
   * 金额/股数仅按静态目标权重算术计算，明确标注研究与收盘日期；输入不足时返回 null。 */
  function buildMemo(ctx) {
    ctx = ctx || {};
    var rows = ctx.rows || [];
    var market = ctx.market === "US" ? "US" : "A";
    var tier = TIERS.indexOf(ctx.tier) >= 0 ? ctx.tier : "y";
    var mode = ctx.mode === "rebalance" ? "rebalance" : "build";
    var sym = MARKET_SYMBOL[market];
    var ccy = MARKET_CCY[market];
    var meta = ctx.meta || {};
    var closeDate = latestCloseDate(rows);
    var lines = [];
    lines.push("# 调仓备忘（" + MARKET_LABEL[market] + " · " + TIER_LABEL[tier] + "档）");
    lines.push("");

    if (mode === "build") {
      var budget = parseFloat(ctx.budget);
      if (!isFiniteNum(budget) || budget <= 0) return null;
      var amounts = allocateAmounts(budget, rows.map(function (r) { return r.weight; }));
      lines.push("- 模式：新资金建仓");
      lines.push("- 预算：" + sym + budget.toFixed(2) + "（" + ccy + "）");
      lines.push("");
      lines.push("| 标的 | 目标权重 | 建议金额 | 参考收盘价 | 参考股数 |");
      lines.push("| --- | ---: | ---: | ---: | ---: |");
      rows.forEach(function (r, i) {
        var amt = amounts[i];
        var shares = estimateShares(amt, r.price);
        lines.push("| " + r.code + " " + r.name + " | " + r.weight + "% | " + sym + amt.toFixed(2) + " | " +
          (r.price == null ? "—" : r.price) + " | " + (shares == null ? "—" : shares) + " |");
      });
    } else {
      var holdings = rows.map(function (r) {
        var v = parseFloat(ctx.holdings && ctx.holdings[r.code]);
        return isFiniteNum(v) && v > 0 ? v : 0;
      });
      var dev = computeDeviations(holdings, rows.map(function (r) { return r.weight; }));
      if (dev.total <= 0) return null;
      lines.push("- 模式：现有持仓再平衡");
      lines.push("- 当前持仓合计：" + sym + dev.total.toFixed(2));
      lines.push("");
      lines.push("| 标的 | 目标权重 | 当前金额 | 当前占比 | 偏离 | 应补/应减 |");
      lines.push("| --- | ---: | ---: | ---: | ---: | ---: |");
      dev.rows.forEach(function (d, i) {
        var r = rows[i];
        var devTxt = (d.deviation > 0 ? "+" : "") + d.deviation.toFixed(1) + "pp";
        var deltaTxt = d.delta > 0 ? "补 " + sym + Math.abs(d.delta).toFixed(2)
          : (d.delta < 0 ? "减 " + sym + Math.abs(d.delta).toFixed(2) : "—");
        lines.push("| " + r.code + " " + r.name + " | " + r.weight + "% | " + sym + d.holding.toFixed(2) +
          " | " + d.currentPct.toFixed(1) + "% | " + devTxt + " | " + deltaTxt + " |");
      });
    }

    lines.push("");
    lines.push("> 仅按静态目标权重算术计算，不构成自动交易建议。");
    lines.push("> 研究日期：" + (meta.updated || "—") + "；收盘日：" + closeDate + "（" + ccy + "）。");
    return lines.join("\n");
  }

  return {
    TIERS: TIERS,
    TIER_LABEL: TIER_LABEL,
    MARKET_LABEL: MARKET_LABEL,
    MARKET_CCY: MARKET_CCY,
    MARKET_SYMBOL: MARKET_SYMBOL,
    DEVIATION_WARN_PCT: DEVIATION_WARN_PCT,
    round: round,
    allocateAmounts: allocateAmounts,
    estimateShares: estimateShares,
    computeDeviations: computeDeviations,
    marketRows: marketRows,
    latestCloseDate: latestCloseDate,
    buildMemo: buildMemo
  };
});
