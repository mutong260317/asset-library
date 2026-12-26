const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),{spawnSync}=require('node:child_process');
const {loadJS,validateDrawdown}=require('../validate-cli.js');
const root=path.resolve(__dirname,'..');
const base=loadJS(path.join(root,'drawdown.js'),'DRAWDOWN');
// 锚点晚于基线最晚日期，避免写死时间随数据更新而漂移
const _lastStamp=Math.max(Date.parse(base.meta.asOf),...base.indices.map(i=>Date.parse(i.asOf)));
const now=new Date(_lastStamp+86400000);
const check=d=>validateDrawdown(d,{now});
test('baseline formulas are internally consistent',()=>assert.deepEqual(check(base).errors,[]));
const mutations={
  'duplicate symbol':d=>d.indices[1].code=d.indices[0].code,
  'invalid date':d=>d.indices[0].asOf='2026-02-30',
  'future date':d=>d.indices[0].asOf='2027-01-01',
  'zero price':d=>d.indices[0].price=0,
  'incorrect formula':d=>d.indices[0].drawdown=-.8,
  'nonfinite level':d=>d.indices[0].levels[0].dist=NaN,
  'wrong level price':d=>d.indices[0].levels[0].price=1,
  'wrong hit':d=>d.indices[0].levels[0].hit=!d.indices[0].levels[0].hit,
  'missing level':d=>d.indices[0].levels.pop(),
  'bad MA distance':d=>d.indices[0].ma200.dist=10,
  'bad platform':d=>d.indices[0].platforms[0].mid=0,
  'missing index':d=>d.indices.pop()
};
for(const [name,change]of Object.entries(mutations))test(name,()=>{const d=structuredClone(base);change(d);assert.ok(check(d).errors.length);});
test('publish rejects legacy or stale data',()=>assert.ok(validateDrawdown(base,{now,publish:true,expected:{US:'2026-10-30',A:'2026-10-30'}}).errors.length));
for(const content of [null,'window.DRAWDOWN = {};','/* missing required global */','window.DRAWDOWN = {'])test('missing/invalid required drawdown fails: '+content,()=>{
  const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'asset-library-validator-'));
  try{fs.copyFileSync(path.join(root,'data.js'),path.join(tmp,'data.js'));if(content!==null)fs.writeFileSync(path.join(tmp,'drawdown.js'),content);const r=spawnSync(process.execPath,[path.join(root,'validate-cli.js'),'--root',tmp,'--now',now.toISOString()],{encoding:'utf8'});assert.equal(r.status,1);}finally{fs.rmSync(tmp,{recursive:true,force:true});}
});
test('node validate.js actually checks non-100 weights',()=>{
  const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'asset-library-weights-'));
  try{const A=structuredClone(loadJS(path.join(root,'data.js'),'ASSETS'));A.assets[0].decision.w.c+=1;fs.writeFileSync(path.join(tmp,'data.js'),'module.exports='+JSON.stringify(A));fs.copyFileSync(path.join(root,'validate.js'),path.join(tmp,'validate.js'));const r=spawnSync(process.execPath,[path.join(tmp,'validate.js')],{encoding:'utf8'});assert.equal(r.status,1);assert.match(r.stdout,/拒绝发布/);}finally{fs.rmSync(tmp,{recursive:true,force:true});}
});
test('product prices preserve decisions and have actual product provenance',()=>{
  const A=JSON.parse(JSON.stringify(loadJS(path.join(root,'data.js'),'ASSETS')));
  const archived=JSON.parse(fs.readFileSync(path.join(root,'reports/audits/upstream-research.json'),'utf8'));
  assert.equal(A.meta.updated,archived.researchAsOf);
  for(const x of A.assets){const old=archived.assets.find(a=>a.code===x.c);assert.deepEqual(x.decision,old.decision);assert.deepEqual(x.ret,old.ret);assert.equal(x.signal.cyc,old.cyc);assert.equal(x.signal.val,old.val);assert.equal(x.signal.asOf,old.signalAsOf);assert.ok(x.signal.price===null||x.signal.price>0);if(x.signal.priceStatus==='checked'){assert.ok(x.signal.priceSource);assert.ok(x.signal.priceAsOf);}}
});
test('composite security code cannot pass asset validation',()=>{
  const A=structuredClone(loadJS(path.join(root,'data.js'),'ASSETS'));A.assets.find(x=>x.c==='XLK').c='XLK/VGT';
  assert.ok(require('../validate.js').validateAssets(A).errors.some(e=>e.includes('单一可报价证券代码')));
});
test('a missing asset fails validation even when portfolio weights still sum to 100%',()=>{
  const A=structuredClone(loadJS(path.join(root,'data.js'),'ASSETS'));
  const removed=A.assets.shift();
  const sameMarket=A.assets.find(x=>x.m===removed.m);
  for(const tier of ['c','y','a']) sameMarket.decision.w[tier]+=removed.decision.w[tier];
  const result=require('../validate.js').validateAssets(A);
  assert.equal(result.ok,false);
  assert.ok(result.errors.some(error=>error.includes('数量')));
  assert.ok(!result.errors.some(error=>error.includes('档合计')));
});
test('publication rejects stale product closes independently of research date',()=>{
  const A=structuredClone(loadJS(path.join(root,'data.js'),'ASSETS'));
  const check=require('../validate-cli.js').validateProductPrices;
  // 从真实产品数据派生各市场最近收盘交易日，避免写死日期
  const latest=c=>A.assets.filter(x=>x.m===c).map(x=>x.signal.priceAsOf).sort().pop();
  const expected={A:latest('A'),US:latest('US')};
  assert.equal(check(A,expected).length,0);
  A.assets[0].signal.priceAsOf='2026-10-29';assert.equal(check(A,expected).length,1);
});
test('snapshot site release requires disabled analysis and alerts',()=>{
  const check=require('../validate-cli.js').validateSiteRelease;
  const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'asset-library-policy-'));
  try{
    // 真实 index.html 仍保留 releaseNotice / dd-quarantined 标记，复制到临时目录
    fs.copyFileSync(path.join(root,'index.html'),path.join(tmp,'index.html'));
    const snap={schemaVersion:1,mode:'snapshot',releaseId:'test-snapshot',
      drawdownAnalysisEnabled:false,drawdownAlertsEnabled:false,reason:'test'};
    fs.writeFileSync(path.join(tmp,'release-policy.js'),'window.RELEASE_POLICY='+JSON.stringify(snap)+';');
    assert.deepEqual(check(tmp,base),[]);
    // snapshot 模式开启 alerts 必须被拒绝
    snap.drawdownAlertsEnabled=true;
    fs.writeFileSync(path.join(tmp,'release-policy.js'),'window.RELEASE_POLICY='+JSON.stringify(snap)+';');
    assert.ok(check(tmp,base).length);
  }finally{fs.rmSync(tmp,{recursive:true,force:true});}
});
test('publication refuses unavailable product prices',()=>{
  const A=structuredClone(loadJS(path.join(root,'data.js'),'ASSETS'));
  const missing=A.assets[0];
  missing.signal.priceStatus='unavailable';missing.signal.price=null;missing.signal.priceAsOf=null;
  const expected=Object.fromEntries(['A','US'].map(m=>[m,A.assets.find(x=>x.m===m&&x.signal.priceAsOf).signal.priceAsOf]));
  assert.ok(require('../validate-cli.js').validateProductPrices(A,expected).some(e=>e.includes(missing.c)));
});
test('report catalog points to every existing weekly report',()=>{
  const actual=fs.readdirSync(path.join(root,'reports')).filter(f=>/^\d{4}-W\d{2}\.md$/.test(f)).sort().reverse();
  assert.deepEqual(Array.from(loadJS(path.join(root,'reports/catalog.js'),'RESEARCH_REPORTS')),actual);
});

test('timeline uses the latest snapshot revision and preserves archived scores', () => {
  const timeline=loadJS(path.join(root,'reports/catalog.js'),'RESEARCH_TIMELINE');
  assert.equal(new Set(timeline.map(week=>week.week)).size,timeline.length);
  assert.equal(timeline.find(week=>week.week==='2026-W44').file,'2026-W44-r2.json');
  for(const week of timeline) {
    const snapshot=JSON.parse(fs.readFileSync(path.join(root,'snapshots/research',week.file),'utf8'));
    assert.equal(week.asOf,snapshot.researchAsOf);
    assert.equal(Object.keys(week.assets).length,snapshot.assets.length);
    for (const asset of snapshot.assets) {
      assert.deepEqual(Array.from(week.assets[asset.c]),[asset.signal.cyc,asset.signal.val]);
    }
  }
});

test('历史拆分提示只匹配本周明确标注的产品，不跨周复制最新值', () => {
  const timeline=loadJS(path.join(root,'reports/catalog.js'),'RESEARCH_TIMELINE');
  const warnings=week=>Array.from(timeline.find(row=>row.week===week).splitWarnings || []).sort();
  assert.deepEqual(warnings('2026-W44'),[]);
  for (const week of ['2026-W47','2026-W48','2026-W49','2026-W50']) {
    assert.deepEqual(warnings(week),['MTUM','SCHG','SOXX','VGT','XLK']);
  }
});

test('split-distorted price percentiles carry dated evidence and leave research scores separate', () => {
  const {validateAssets}=require('../validate.js');
  const A=loadJS(path.join(root,'data.js'),'ASSETS');
  const current=loadJS(path.join(root,'reports/catalog.js'),'RESEARCH_TIMELINE').find(row=>row.asOf===A.meta.updated);
  for (const code of new Set(['SOXX','MTUM','VGT',...(current?.splitWarnings || [])])) {
    const entry=A.pricePercentileQuality[code];
    assert.equal(entry.status,'split_distorted');
    if(current?.splitWarnings?.includes(code)) assert.equal(entry.asOf,current.asOf);
    assert.ok(fs.existsSync(path.join(root,entry.evidence)));
    assert.notEqual(entry.reportedValue,A.assets.find(asset=>asset.c===code).signal.val);
  }
  A.pricePercentileQuality.SOXX.asOf='2026-11-31';
  A.pricePercentileQuality.MTUM.reportedValue=101;
  A.pricePercentileQuality.VGT.evidence='../private.md';
  A.pricePercentileQuality.UNKNOWN=A.pricePercentileQuality.VGT;
  assert.equal(validateAssets(A).errors.filter(error=>error.includes('价格分位可信度证据')).length,4);
});

test('market brief has dated adjusted closes and linkable evidence', () => {
  const brief = loadJS(path.join(root, 'data.js'), 'ASSETS').marketBrief;
  assert.ok(brief.asOf <= brief.reviewedAt);
  for (const day of [brief.asOf, brief.reviewedAt]) {
    assert.match(day, /^\d{4}-\d{2}-\d{2}$/);
    assert.equal(new Date(day).toISOString().slice(0, 10), day);
  }
  assert.equal(brief.sections.length, 3);
  assert.ok(brief.sections.every(section => section.title && section.evidence && section.interpretation && section.watch));
  assert.ok(brief.prices.length > 0);
  assert.equal(new Set(brief.prices.map(price => price.symbol)).size, brief.prices.length);
  for (const price of brief.prices) {
    assert.ok(price.label && price.symbol);
    assert.ok([price.close, price.base5, price.base20].every(value => Number.isFinite(value) && value > 0));
  }
  assert.ok(brief.sources.length > 0);
  assert.ok(brief.sources.every(source => source.label && new URL(source.url).protocol === 'https:'));
});

test('rebalance allocates budget by weight and preserves rounding sum', () => {
  const R = require('../rebalance.js');
  assert.deepEqual(R.allocateAmounts(1000000, [30, 20, 50]), [300000, 200000, 500000]);
  // 四舍五入守恒：三等分 100 元，各保留 2 位小数且总和 = 100
  const thirds = R.allocateAmounts(100, [1, 1, 1]);
  assert.ok(Math.abs(thirds.reduce((a, b) => a + b, 0) - 100) < 1e-9);
  thirds.forEach(v => assert.ok(Number.isFinite(v) && Math.abs(v * 100 - Math.round(v * 100)) < 1e-9));
  // 非整预算 + 真实 A 股保守档权重（24 只，含 0 权重），仍守恒且各保留 2 位小数
  const w = [16, 6, 3, 5, 13, 7, 4, 2, 3, 7, 3, 3, 2, 0, 0, 0, 0, 2, 0, 2, 4, 12, 4, 2];
  const amounts = R.allocateAmounts(12345.67, w);
  assert.ok(Math.abs(amounts.reduce((a, b) => a + b, 0) - 12345.67) < 1e-6);
  amounts.forEach(v => assert.ok(Math.abs(v * 100 - Math.round(v * 100)) < 1e-9));
  // 无效预算返回全 0，不抛错
  assert.deepEqual(R.allocateAmounts(0, [30, 20, 50]), [0, 0, 0]);
  assert.deepEqual(R.allocateAmounts(-1, [30, 20, 50]), [0, 0, 0]);
  assert.deepEqual(R.allocateAmounts(100, []), []);
});

test('rebalance handles missing or invalid prices without guessing', () => {
  const R = require('../rebalance.js');
  assert.equal(R.estimateShares(10000, null), null);
  assert.equal(R.estimateShares(10000, 0), null);
  assert.equal(R.estimateShares(10000, -5), null);
  assert.equal(R.estimateShares(10000, NaN), null);
  assert.equal(R.estimateShares(10000, 119.311), 83);
  assert.equal(R.estimateShares(0, 119.311), 0);
  const assets = [
    { c: 'X1', n: 'A', m: 'A', decision: { w: { c: 50, y: 0, a: 0 } }, signal: { price: 10, priceAsOf: '2026-01-01', priceStatus: 'checked' } },
    { c: 'X2', n: 'B', m: 'A', decision: { w: { c: 50, y: 0, a: 0 } }, signal: { price: null, priceAsOf: null, priceStatus: 'unavailable' } }
  ];
  const rows = R.marketRows(assets, 'A', 'c');
  assert.equal(rows[0].price, 10);
  assert.equal(rows[1].price, null);
});

test('rebalance deviation computes over/under weight and buy/sell delta', () => {
  const R = require('../rebalance.js');
  const dev = R.computeDeviations([6000, 2000], [50, 50]);
  assert.equal(dev.total, 8000);
  const a = dev.rows[0], b = dev.rows[1];
  assert.ok(Math.abs(a.currentPct - 75) < 1e-9);
  assert.ok(Math.abs(a.deviation - 25) < 1e-9);
  assert.ok(Math.abs(a.delta + 2000) < 1e-9);
  assert.equal(a.warn, true);
  assert.ok(Math.abs(b.currentPct - 25) < 1e-9);
  assert.ok(Math.abs(b.deviation + 25) < 1e-9);
  assert.ok(Math.abs(b.delta - 2000) < 1e-9);
  assert.equal(b.warn, true);
  const balanced = R.computeDeviations([5100, 4900], [50, 50]).rows;
  assert.ok(balanced.every(r => r.warn === false));
});

test('rebalance markdown memo carries disclaimer and dated source', () => {
  const R = require('../rebalance.js');
  const rows = [
    { code: '510300', name: '沪深300ETF', weight: 50, price: 4.159, priceAsOf: '2026-12-01' },
    { code: '511520', name: '政金债ETF', weight: 50, price: 119.311, priceAsOf: '2026-12-01' }
  ];
  const memo = R.buildMemo({ mode: 'build', market: 'A', tier: 'c', budget: '10000', meta: { updated: '2026-11-27', week: 'W48' }, rows });
  assert.ok(memo.includes('不构成自动交易建议'));
  assert.ok(memo.includes('研究日期：2026-11-27'));
  assert.ok(memo.includes('收盘日：2026-12-01'));
  assert.equal(R.buildMemo({ mode: 'build', market: 'A', tier: 'c', budget: '', meta: {}, rows }), null);
  assert.equal(R.buildMemo({ mode: 'rebalance', market: 'A', tier: 'c', holdings: {}, meta: {}, rows }), null);
});

test('dca plan allocates per-period amounts and conserves totals', () => {
  const D = require('../dca.js');
  // 真实 A 股保守档权重（24 只，含 0 权重）
  const w = [16, 6, 3, 5, 13, 7, 4, 2, 3, 7, 3, 3, 2, 0, 0, 0, 0, 2, 0, 2, 4, 12, 4, 2];
  const plan = D.planDca({ budget: 120000, periods: 12, weights: w, prices: [] });
  assert.ok(plan);
  assert.equal(plan.mode, 'budget');
  assert.equal(plan.periods, 12);
  assert.ok(Math.abs(plan.perPeriod - 10000) < 1e-9);
  // 每期分配守恒（各期金额之和 = 每期总额）
  assert.ok(Math.abs(plan.amounts.reduce((a, b) => a + b, 0) - plan.perPeriod) < 1e-9);
  // 各标的累计 = 每期 × 期数（四舍五入到分）
  plan.totals.forEach((t, i) => assert.ok(Math.abs(t - plan.amounts[i] * 12) < 0.005));
  // 累计合计与总预算守恒
  assert.ok(Math.abs(plan.totals.reduce((a, b) => a + b, 0) - plan.effectiveTotal) < 1e-9);
  assert.ok(Math.abs(plan.effectiveTotal - 120000) < 0.01);
  // 每期固定投入模式
  const plan2 = D.planDca({ perPeriod: 10000, periods: 12, weights: w, prices: [] });
  assert.equal(plan2.mode, 'per-period');
  assert.ok(Math.abs(plan2.inputBudget - 120000) < 1e-9);
  // 无效输入返回 null，不抛错
  assert.equal(D.planDca({ budget: 0, periods: 12, weights: w }), null);
  assert.equal(D.planDca({ budget: 100, periods: 0, weights: w }), null);
  assert.equal(D.planDca({ budget: 100, periods: -3, weights: w }), null);
  assert.equal(D.planDca({}), null);
});

test('dca markdown memo carries disclaimer and dated source', () => {
  const D = require('../dca.js');
  const rows = [
    { code: '510300', name: '沪深300ETF', weight: 50, price: 4.159, priceAsOf: '2026-12-01', historicalMax: -46 },
    { code: '511520', name: '政金债ETF', weight: 50, price: 119.311, priceAsOf: '2026-12-01', historicalMax: -5 }
  ];
  const plan = D.planDca({ budget: 120000, periods: 12, weights: [50, 50], prices: [4.159, 119.311] });
  const memo = D.buildDcaMemo({ market: 'A', tier: 'c', plan, meta: { updated: '2026-11-27', week: 'W48' }, rows });
  assert.ok(memo.includes('不构成自动交易建议'));
  assert.ok(memo.includes('研究日期：2026-11-27'));
  assert.ok(memo.includes('收盘日：2026-12-01'));
  assert.ok(memo.includes('12 期'));
  assert.equal(D.buildDcaMemo({ market: 'A', tier: 'c', plan: null, meta: {}, rows }), null);
});

test('stress test computes weighted drawdown, max loss and defensive share', () => {
  const D = require('../dca.js');
  const s = D.stressTest({ weights: [50, 50], drawdowns: [-46, -10], total: 100000, codes: ['A', 'B'], names: ['Aa', 'Bb'] });
  assert.ok(Math.abs(s.weightedDrawdown + 28) < 1e-9);
  assert.ok(Math.abs(s.maxLoss + 28000) < 1e-9);
  assert.ok(Math.abs(s.defensivePct - 50) < 1e-9);
  assert.ok(Math.abs(s.coveredPct - 100) < 1e-9);
  assert.equal(s.missing.length, 0);
});

test('stress test flags missing drawdown without treating it as zero', () => {
  const D = require('../dca.js');
  const s = D.stressTest({ weights: [40, 30, 30], drawdowns: [-46, null, -10], codes: ['A', 'B', 'C'], names: ['Aa', 'Bb', 'Cc'] });
  assert.equal(s.missing.length, 1);
  assert.equal(s.missing[0].code, 'B');
  assert.equal(s.missing[0].weight, 30);
  assert.ok(Math.abs(s.coveredPct - 70) < 1e-9);
  assert.ok(Math.abs(s.missingWeight - 30) < 1e-9);
  // 加权回撤按覆盖部分归一：当 0 会得到 -21.4，正确为 -2140/70 ≈ -30.57
  assert.ok(Math.abs(s.weightedDrawdown - (-2140 / 70)) < 1e-9);
  assert.ok(Math.abs(s.defensivePct - 30) < 1e-9);
  // 全部缺失 → 无法估算，不编造
  const s2 = D.stressTest({ weights: [50, 50], drawdowns: [null, null], total: 100000 });
  assert.equal(s2.weightedDrawdown, null);
  assert.equal(s2.maxLoss, null);
  assert.equal(s2.missing.length, 2);
});
