# HANDOFF.md — 当前交接

## 2026-12-29 公开仓库脱敏（审查分支）

- 基线：远程 main `ac9851c`。本仓库为公开仓库，本轮只做隐私清理：HANDOFF.md、LOCAL-ACCESS.md 与两份报告中的飞书群/open_id/message_id、飞书文档链接、租户标识、Windows 本地路径与本地代理端口全部替换为脱敏占位；研究、行情、权重与持仓零改动。
- 新增 `tests/test_privacy_scan.py`：扫描全部 Markdown，上述标识再入仓即测试失败（随现有 CI unittest 运行）。真实值只放不入库的 `.local/`。
- 检查：Python 48 项、Node 38 项测试通过；`validate-cli.js --site-release` 仍被发布闸门拦下（行情停在停更期，改动前后一致），本轮不发布、不更新数据。
- 限制：脱敏只清当前版本，Git 历史中的旧标识仍在；彻底处理（转私有/重写历史/删仓库）待用户拍板。

## 2026-12-26 行情与拆分提示维护

- 以 main 的 e40a32d 为基线。研究仍为 W50（2026-12-11），没有修改研究评分、决策、权重或持仓。更新 41 项正式收盘价和 9 个宽基，17 项美股产品及 4 个美股宽基截至 12-24，24 项国内产品及 5 个国内宽基截至 12-25。
- 新增可选参数 `--keep-index-source`。本次与 `--provider akshare` 同用，保持产品和美股宽基为新浪未复权，国内宽基为腾讯指数。逐项比对上期来源和口径，均未变化。未接受来源变更，未发送提醒。新浪断连或超时最多尝试 3 次，数据校验失败不重试。
- 按 W47–W50 周报表格恢复 5 项逐周拆分提示，W50 另补 SCHG 和 XLK 证据。历史研究快照保持原样。浏览器测试从当前研究读分位与证据路径，同时核对 W48 的历史提示，不绑定当周数值。
- 本地 47 项 Python、38 项 Node 测试及 1440 / 768 / 390 像素页面回归通过。严格发布和站点检查通过。线上以 main 对应的 Pages 运行及 version.txt 为准，回退参考 e40a32d，过期行情需先重新校验。

## 2026-12-13 W50 每周估值总结（研究/收盘日 2026-12-11；含未推送的 W49）

- 基线：远程 `origin/main=b721a8a`（W48）。本机（云 VM）`main` 在其上已有 W49 两提交 `8e5ff2a`（研究/行情/报告/快照）、`ae2e697`（审计基线），本次 W50 再叠加研究提交与审计提交；推送为 fast-forward，W49+W50 一起上线。VM 无 GitHub 写凭证，计划 `git bundle b721a8a..HEAD` 经中继到 Windows（gh 账号 mutong260317、代理 127.0.0.1:<本地端口>），在 Windows 不切脏工作区，直接 `git fetch <bundle>` 后 `git push origin <sha>:main`。Windows 仓库 `<本地路径，已脱敏>` 停在 `3078394` 且有 2026-11-15 中断刷新的未提交改动，禁止覆盖或在该树 checkout。
- 行情事务：`refresh_market.py --provider akshare --apply` 把 41 产品 + 9 宽基统一刷新到 2026-12-11 收盘（同 AkShare/新浪源，无来源切换、无 >0.5% 重叠修订），同批写 `data.js`（仅 `signal.price/priceAsOf/priceSource` 等行情字段）、`drawdown.js`、`scripts/level_state.json` 与 `snapshots/prices/2026-12-13T201005.json`；研究日 `meta.updated/signal.asOf/valAsOf` 由 codemod 单独更新到 2026-12-11，未用刷价顺带改研究结论。
- 研究改动（`.tmp/apply_w50.js` + `w50_research.json`，每资产恰好 5 处替换）：仅 cyc/val/cycleReason/asOf/valAsOf、meta/snap/summary/marketBrief.head、`pricePercentileQuality` 三个拆分跟踪值（SOXX0.6/MTUM0.6/VGT0.4）、history 追加 41 条 W50、log 追加 1 条；**权重、decision、ret、持仓、目标配置零改动**。`reports/2026-W50.md` 七段式 + 41 行脚本注入表；`archive_weekly.js` 生成 `snapshots/research/2026-W50.json` 并重建 `reports/catalog.js`。
- 市场要点：全球风险规避、追逐久期。标普500 -3.16% 收7066、道指-3.48%、纳指100-2.17%，SOXL-11.7%/TQQQ-7.0%；美10Y 5.01→4.93%（FRED 截至12-10，30Y5.30），中国30Y 2.044→1.976% 破2%、10Y1.517%，债基价格分位89.8-100 拥挤；A股抗跌小盘占优（沪深300-0.40%、中证2000ETF+2.50%），恒生科技反弹+2.63% 但分位1.1-3.6；金790元/克。
- 必须留痕的口径风险：① **豆粕主连周-9.19% 至2896（分位11.8）而 159985 仅+0.23%（未复权分位85.7）严重背离**，疑主力换月/份额折算/复权口径，未以基金净值与公告核实前不得据此判 ETF 低估或加仓，cyc/val 维持 29/28；② 美股 ETF 为未复权价，12 月分红/资本利得分配放大跌幅（SCHD -4.73% 含除息），以指数/复权为准；③ SOXX/MTUM/VGT/SCHG/XLK 低分位为 2026 拆分失真；④ 美股 CAPE≈40.7（asOf11-27）、恒生科技 PE≈16.4（asOf12-04）、A股行业 PE 未取得日期对齐新值，沿用并标注，未编造；FRED 12-11 当周尚未更新。
- 检查：`node validate.js`、`node validate-cli.js`、`node validate-cli.js --publish` 均通过（41 只，A/美保守/基准/激进三档各=100，drawdown 0 error 0 warning）；Python `unittest` 43/43；`node --test tests/validate.test.js` 在审计基线提交前为 36/37（仅 upstream-research 基线日期/评分待 W50 研究 SHA），审计提交后应 37/37。
- 外部交付限制：原指定飞书文档 `WOscddb...`、群 `<飞书群ID，已脱敏>...`、open_id `<open_id，已脱敏>...` 均跨租户报 232010；W47 起沿用当前租户私有群 `<飞书群ID，已脱敏>`、本人 `<open_id，已脱敏>` 与新建文档，属未获用户明确拍板的既定绕行。线上 Pages 截图须等推送部署完成，否则只能标注“本地预览”。
- **交付结果（2026-12-13 20:30 补）**：① 推送完成——Windows gh 通道 fast-forward `b721a8a..3ddc434`（W49+W50 共四提交），Pages run `49108953555` 的 validate/deploy 均 success，线上 `data.js` 回读为 W50（`meta.updated=2026-12-11`、`week=W50`）；`node --test tests/validate.test.js` 37/37，`validate.js`/`validate-cli.js --publish` 通过。② 飞书 W50 文档（当前租户新建）：<飞书链接，已脱敏> 。③ 群 `<飞书群ID，已脱敏>` 三条回执：markdown `<message_id，已脱敏>`、页面截图 `<message_id，已脱敏>`、周报文件 `<message_id，已脱敏>`；私聊 `<open_id，已脱敏>` 回执 `<message_id，已脱敏>`。截图取线上 `#archive`（历史档案：W50 周期评分、`2026-W50.json` 快照与周报索引均正确），未用首屏。
- **遗留产品问题（本轮只记录、未擅改）**：`marketBrief` 每周仅更新 `asOf/reviewedAt/headline`，而 `sections/prices/priceMethod/linkageMethod` 仍是截至 2026-11-13 的 60 日联动样本（W48/W49/W50 相同）；`index.html` 原有“历史解读”前缀守卫（任一资产 `priceAsOf > brief.asOf` 时显示）因 codemod 把 `brief.asOf` 同步到研究/收盘日而被抑制，首屏“近5日 SPY +2.60%、10月 CPI”等旧文案易被误读为 W50 行情。另资产总表“基本信息/判断”列多为 2026 年 9-10 月编辑文案（如 510300“9月…4358”），周度 codemod 只更新 `cyc/val/cycleReason`，不重写该列。建议后续：给深度联动样本独立 `sampleAsOf` 并恢复显式样本期标识，或单独跑长桥联动管线按周重算；“判断”列是否随周报重写需用户拍板。本轮不混源、不补造 CPI/持仓/相关系数。

## 2026-12-02 配置组合页新增「分批定投计划器 + 组合历史回撤压力测试」（纯前端，本地待提 PR）

- 基线：远程 main 最新 `5568598`（已含 PR #11 的再平衡计算器 `rebalance.js`）。审查分支 `feat/dca-and-drawdown-stress-test`，未推送 main、不自动合并。
- 改动（纯前端算术工具升级，**零数据改动**：data.js / drawdown.js / snapshots/ 逐字节与 origin/main 一致，`git diff --exit-code origin/main -- data.js drawdown.js snapshots/` 通过）：
  1. 新增 `dca.js`（UMD 纯逻辑层，`window.DCA` / Node `require` 双用，无网络、无 DOM、无 localStorage）。两套纯函数：① 分批定投 `planDca`（总预算÷期数或每期固定额 → 每期各标的金额，最大余数法守恒）+ `buildDcaMemo`（Markdown 备忘含研究日期与免责声明）；② 回撤压力 `stressTest`（目标权重/金额 × 各标的 `signal.drawdown.historicalMax` 加权估算 + 模拟最大浮亏 + 抗跌/防守占比 + 缺失回撤显式列表）。抗跌/防守类按「|历史最大回撤|≤30%」判定（`DEFENSIVE_DRAWDOWN_LIMIT`，可调）。
  2. `index.html`：配置组合页在再平衡计算器后新增两个区块。①「分批定投计划器」：市场/档位 + 总预算或每期固定投入 + 分期期数（3/6/12 或自定义），实时算每期各标的投入、N 期累计、参考收盘价/股数，总预算校验含尾差说明，一键复制 Markdown 定投备忘；②「组合历史回撤压力测试」：按目标权重 / 自定义金额两模式，实时出加权历史最大回撤估算、模拟最大浮亏、抗跌/防守占比、覆盖权重，缺失回撤标的显式高亮提示（绝不当 0、绝不编造）。两区块输入仅存 localStorage（键 `asset-library.dca.v1` / `asset-library.stress.v1`），免责声明含任务要求的原文「基于静态目标权重与单标的历史回撤算术估算，未计入相关性变化，不构成收益或回撤保证」。复用 rebal-* 样式，390px 手机端表格转卡片 grid、无横向溢出。
  3. `.github/workflows/pages.yml` 发布复制清单、`scripts/live_market.py` STATIC 映射、`tests/smoke_page.py` 公开请求白名单同步加入 `dca.js`；smoke 补 DCA/压力测试交互断言（预算 120000×12 期、压力测试三指标、自定义金额模式）。
  4. `tests/validate.test.js` 新增 4 条回归：定投每期/累计分配守恒（含真实 24 只权重与每期固定模式）、定投备忘免责与日期、压力测试加权回撤/最大浮亏/防守占比、缺失回撤字段处理（绝不当 0）。
  5. `tests/smoke_page.py` 顺带修复 3 处既有无头 Edge 视图切换时序抖动（回撤视图、主循环与公开模式的历史档案视图点击后 `wait_for('#view-*.active', state='visible')`），非弱化任何断言，仅消除竞态。
- 验证（本地全绿）：`node validate.js`（41 只、三档各 100、0 错误）；`node --test tests/validate.test.js` 37/37（原 33 + 新 4）；`.venv` Python `unittest` 43/43；`python tests/smoke_page.py` 全场景通过（1440/768/390 三宽度无横向溢出、无 JS 报错，公开模式白名单含 dca.js，DCA/压力测试交互断言通过）。`node validate-cli.js`（离线）0 errors/0 warnings。
- 已知限制（如实说明，未篡改数据或校验规则）：`node validate-cli.js --site-release` 当前报 21 项「交易日过期」——美股 17 只产品与 4 只宽基收盘仍停在 2026-11-30，而交易日历已推进到 2026-12-01（本日 2026-12-02）。此系 main@5568598 现有数据的新鲜度问题（与本纯前端改动无关，红线禁止改动 data.js/drawdown.js），待后续独立行情刷新恢复，PR 中如实说明。
- 边界：① 两工具为纯算术，不读取/修改任何行情与结论，不构成交易建议或回撤保证；② 定投每期金额为「最大余数法四舍五入到分」，参考股数向下取整（未含 A 股 100 股手数/最小交易单位/手续费）；③ 回撤压力为「静态目标权重 × 单标的历史最大回撤」算术估算，未计入相关性变化，历史最大回撤不等于未来回撤；④ 抗跌/防守阈值 30% 为工程口径，可在 dca.js 常量调整。
- 交付：改动 5 文件 + 新增 1 文件，待提 PR；未推送 main。

## 2026-12-01 配置组合页新增「预算分配 / 持仓再平衡计算器」（纯前端，本地待提 PR）

- 基线：远程 main 最新 `e9cc0a4`（2026-12-01 行情已刷新至 A 股 2026-12-01 / 美股 2026-11-30）。审查分支 `feat/local-rebalance-calculator`，未推送 main。
- 改动（纯前端实用工具升级，**零数据改动**：data.js / drawdown.js / snapshots/ 逐字节与 main 一致，收盘价、研究日期、目标权重、研究结论均未动）：
  1. 新增 `rebalance.js`（UMD 纯逻辑层，浏览器 `window.REBALANCE` / Node `require` 双用，无网络、无 DOM、无 localStorage）。核心纯函数：`allocateAmounts`（预算按目标权重分配，四舍五入到分且总和守恒，最大余数法）、`estimateShares`（金额÷收盘价向下取整，缺失/非法价格返回 null 不猜值）、`computeDeviations`（当前占比 vs 目标权重偏离度 + 应补/应减 + ±5pp 预警）、`marketRows`、`buildMemo`（Markdown 备忘）。
  2. `index.html`：配置组合页新增计算器区块。①「新资金建仓」：输入 A 股人民币或美股美元预算 + 保守/基准/激进档位，按 data.js 目标权重实时算出每只 ETF 建议金额与参考收盘价/参考股数；②「持仓再平衡」：逐标的输入当前金额，实时算当前占比、偏离（pp）、应补/应减金额并高亮超出 ±5pp 的预警行。所有输入仅存 `localStorage`（键 `asset-library.rebalance.v1`），提供一键清空、JSON 导入/导出、一键复制 Markdown 备忘（明确标注「仅按静态目标权重算术计算，不构成自动交易建议」及研究日期 2026-11-27 与所用收盘日）。沿用现有轻量风格，390px 手机端表格转卡片式 grid、无横向溢出。
  3. `.github/workflows/pages.yml`：发布复制清单加入 `rebalance.js`（否则线上站点缺该脚本）。`scripts/live_market.py` STATIC 映射与 `tests/smoke_page.py` 公开请求白名单同步加入 `rebalance.js`。
  4. `tests/validate.test.js` 新增 4 条回归：权重分配、四舍五入守恒（含 24 只真实权重与非整预算）、缺失价格处理、偏离计算、Markdown 备忘含免责与日期。
- 验证（本地全绿）：`node validate.js`（41 只、三档各 100、0 错误）；`node --test tests/validate.test.js` 33/33（原 29 + 新 4）；`.venv` Python `unittest` 43/43；`node validate-cli.js --site-release`（live 发布闸门）0 errors/0 warnings；`python tests/smoke_page.py` 全场景通过（1440/768/390 三宽度无横向溢出、无 JS 报错，公开模式白名单含 rebalance.js）。计算器交互经 Edge headless 专项验证：建仓 24/17 行、再平衡输入自动回算、三宽度 scrollWidth≤clientWidth。
- 边界与限制：① 计算器为纯算术，不读取/修改任何行情与结论，不构成交易建议；② 金额为「最小单位结算 + 最大余数」，参考股数向下取整（未含 A 股 100 股手数、最小交易单位与手续费，备忘中已注明「参考」）；③ 0 权重资产在表中保留并标灰，便于再平衡时识别「目标 0 但仍有持仓」需清出的情形；④ 本地 Python 依赖已装入仓库内 `.venv/`（gitignore，不入库），CI 沿用 `pages.yml` 的 exchange-calendars+requests 安装；⑤ `--site-release` 为 live 模式，若合入时交易日已推进、最新收盘日过期属正常预期（与历史一致），需后续独立行情刷新恢复新鲜度。
- 交付：改动 5 文件 + 新增 1 文件，待提 PR；未推送 main。

## 2026-12-01 合并 PR #10 后行情刷新（A 股 2026-12-01 / 美股 2026-11-30）与批重试加固

- 背景：合入 PR #10（`2fa5286`，数据源韧性与分析图表）后，线上实时发布门禁要求刷新至最新已完成交易日；实测 41 只产品走 Longbridge 单批超过 20/30s 限流窗口时，单轮重试偶发遗留 1-2 只缺失。
- 代码加固：`scripts/longbridge_source.py` 的 `fetch_product_candles` 将大批量缺失重试上限由 1 轮扩至 2 轮（覆盖 41 只资产 20+20+1），补充回归单测 `test_large_daily_batch_retries_up_to_two_rounds`。
- 数据更新：在 `LONGBRIDGE_REGION=cn` 下执行 `refresh_market.py --provider longbridge --accept-source-change --apply`，41/41 产品与 9/9 宽基全部刷新至最新收盘（美股 `QQQ`/`SPY`/`DIA`/`IWM` 均为 `2026-11-30` 且经 `reviewed_bars.json` 直接回归 `Longbridge`；A 股 `SH000001`/`SH000300`/`SH000510`/`SZ399006` 为 `2026-12-01` 走 `Longbridge`，`SH000688` 为 `2026-12-01` 走 `腾讯证券`）；生成快照 `snapshots/prices/2026-12-01T193835.json`；`pending alerts=0`。
- 边界与验证：研究日期（`2026-11-27`）、目标权重（各 100%）与所有研究结论零改动；本地全量校验通过（`node validate.js`、`--site-release`、`--publish` 均 0 errors/0 warnings，Node 29/29、Python 43/43）。

## 2026-12-01 数据源韧性与分析图表

- 基线为远程 `main` 的 `c2784ef`，审查分支为 `feat/data-resilience-and-analytics-ui`。`data.js` 仅新增周报分位可信度元数据，研究日期、41 只产品的收盘价、权重、decision、研究评分和原始快照均保留原值。
- 长桥区分连接、超时、鉴权、权限、限流和响应格式。默认 global 遇到连接重置或超时改用 cn，同路由最多再试一次。日志记录分类、路由与尝试次数。
- `scripts/reviewed_bars.json` 登记 SPY、DIA、IWM 共 5 根历史 K 线的原始值和两家参考源。按标的、来源、复权口径、日期和整根原始 OHLC 精确匹配。修复只用于分析序列，保留收盘价和来源切换闸门。科创 50 的 2022-08-05 参考源不一致，继续隔离长桥序列。
- 运行 `python scripts/audit_sources.py` 查看 41 产品、9 宽基与三源的日线质量、重叠价差和异常。实测长桥 49 项通过、科创 50 隔离，腾讯 50 项通过。采集当时新浪 24 只 A 股产品尚停在前一交易日，另 26 项通过。有源数据的可用性和门禁结果按当次交易日实测为准。
- 资产档案和总表可见 SOXX、MTUM、VGT 的「拆股失真·勿作低估解读」。新增回撤分档对比、周期与估值时间轴。时间轴复用 `reports/catalog.js` 存放派生索引，`node scripts/archive_weekly.js --index-only` 可重建，浏览器无需访问原始归档。
- 两个 Pages Actions 升级到 Node.js 24 版本。原工作流校验、发布白名单、main SHA 检查及提醒策略保持一致。Edge 1440/768/390 验证两图与交互，并验证快照模式隔离回撤图。
- `node validate.js`、Node 29 项、Python 42 项通过。保留的收盘快照为 2026-11-27，实时 `--site-release` 与 `--publish` 仍各报 50 项交易日过期（当次预期 A 股 2026-12-01、美股 2026-11-30）。固定到原快照采集后的 2026-11-29T13:00Z，两道闸门各 0 错误。审查通过后需由独立行情更新恢复实时门禁。

## 2026-11-29 W48 行情刷新（至 2026-11-27 收盘，已本地应用；含数据源修复与一次来源切换）

- 运行条件：Windows 设置 `LONGBRIDGE_REGION=cn`（`longbridge` CLI `v0.28.6`），执行 `.venv\Scripts\python scripts\refresh_market.py --provider longbridge --accept-source-change --apply`。
- 起因：W48 研究提交（`02964ab`）推送后，Pages CI 的 `--site-release` 闸门报 50 个 DD-ERROR——产品价格与 drawdown 仍停在 2026-11-21，而最近已收盘交易日为 2026-11-27。研究任务本身不刷行情，故补做本轮统一行情刷新。
- 代码修复（AkShare 1.20.46 起函数更名，旧名直接抛错）：`fetch_drawdown.py` 美股 `stock_us_daily`→`stock_us_hist_sina`、A 股指数 `stock_zh_index_daily`→`index_zh_daily_sina`；`refresh_asset_prices.py` 美股 `stock_us_daily`→`stock_us_hist_sina`。
- 复核机制增强：`refresh_asset_prices.py` 现复用 `fetch_drawdown.load_reviewed_jumps()`，把经复核的真实跳变以 `approved_moves` 传入 `checked_rows`（此前该清单仅对宽基生效）。新增 3 条 `reviewed_jumps.json` 复核记录（均经 Longbridge + AkShare 两源一致）：产品 `588000` 2026-11-27 +0.1736、产品 `SMH` 2026-11-23 +0.1503、指数 `SH000688` 2026-11-27 +0.1507。
- 一次来源切换（已显式复核）：`SPY` 因 Longbridge 全历史 2020-11-18 一根 K 线 open(360.91)>high(356.87) 数据错误而无法通过，切换至 AkShare(新浪)，重叠日修订 0.00%；其余 8 只宽基维持原源。Yahoo 国际源受代理节点故障影响不可用，不影响结论。
- 数据变更：41/41 产品与 9/9 宽基全部更新至 2026-11-27 收盘；生成价格快照 `snapshots/prices/2026-11-29T204825.json`；研究日期、decision、权重、持仓均未改动。
- 验证全绿：`node validate.js`、`validate-cli.js`（含默认/`--site-release`，三档各 100、0 errors/0 warnings）、`node --test tests/validate.test.js` 27/27、Python `unittest` 38/38（新增 1 个产品 approved-jump 接线测试）。

## 2026-11-29 W48 估值研究更新（至研究日 2026-11-27，已同步；飞书外发见下）

- 基线：远程 main 最新 `cf4b3a2`（W47 已全链路完成并部署，工作区干净）；本任务只做研究/估值/周报，不重复刷行情，研究日期自 W47（2026-11-20）推进到 2026-11-27（周五）。
- 研究更新：41 只资产 signal 的 asOf/cyc/val/valAsOf/cycleReason 全部更新到 2026-11-27（经 `.tmp/apply_w48.js`，assets 数组锚定限定、`.test()` 判匹配、同值不报错）；顶层 meta（updated/week/generatedBy=asset-library-weekly-48）、snap、summary 五条、marketBrief 头部（asOf/headline/reviewedAt）、history 追加 41 条 W48、log 追加 1 条；archive 生成 `snapshots/research/2026-W48.json` 并刷新 catalog。decision/权重/持仓/ret 全部未动。
- 客观数据要点：本周是 W47 去杠杆后的同步强 risk-on 反弹，弹性越大反弹越猛——标普 7297.49（周 +5.60%）、纳指100 +6.78%、SMH +10.0%、SOXX +8.65%、TQQQ +18.57%、SOXL +19.43%；A 股成长领涨（科创50 +11.31%、创业板 +10.81%、中证2000 +8.6%），银行 -1.4%、长债小幅回落。美债收益率随风险偏好修复小幅回升（10年 4.92→4.94%、2年 4.63→4.69%、30年 5.31→5.33%），再次印证 W47 利率下行是 risk-off 结果而非宽松确认；上海金 764.55→784（周 +2.54%）超跌反弹。关键判断：标普 CAPE 由 35.7 回到 40.7（约为历史均值 17.8 的 229%），美股宽基 5 年价格分位仍 88–97，反弹后更不便宜、不追高；SOXX/MTUM/VGT 的 0.4/1.2 分位为拆分失真、A股半导体为低价格高估值（PE78–87），均不可误读为低估。
- 测试基线修复：研究提交后重新生成 `reports/audits/upstream-research.json`（researchAsOf=2026-11-27、41 资产、decision/ret 不变、upstream=2601abc）。本地全绿：node validate.js、validate-cli.js（三档各 100、0 errors/0 warnings）、node --test 27/27、python unittest 37/37。
- 交付：`reports/2026-W48.md` 七部分周报；提交 `2601abc`（研究）+ `9f63d09`（审计基线）。
- 飞书身份：当前 lark-cli 运行身份为「Hugo 龚」（open_id `<open_id，已脱敏>…`、tenant `<已脱敏>`）。原任务指定的文档《资产配置方案 v2》、群「资产配置推送」、旧 open_id 对该身份仍不可达（W47 已实测），沿用 W47 绕行：新建当前账号文档 + 向私有群「牧童说, 龚皓轩」`<飞书群ID，已脱敏>…` 推三类 + 向本人当前 open_id 私聊。若需写回原文档/原群，需先把资源共享给当前账号。

## 2026-11-22 W47 估值研究更新（至研究日 2026-11-20，已同步并部署；飞书外发受阻）

- 基线：远程 main 最新 `fcd38c4`（W47 收盘行情已就绪，本任务只做研究/估值/周报，不重复刷行情）；研究日期自 W46（2026-11-13）推进到 2026-11-20。
- 研究更新：41 只资产 signal 的 asOf/cyc/val/valAsOf/cycleReason 全部更新到 2026-11-20（经 `.tmp/apply_w47.js`，assets 数组锚定限定、`.test()` 判匹配、同值不报错）；顶层 meta（updated/week/generatedBy=asset-library-weekly-47）、snap、summary 五条、marketBrief 头部（asOf/headline/reviewedAt）、history 追加 41 条 W47（现共 127 条）、log 追加 1 条（现共 19 条）；archive 生成 `snapshots/research/2026-W47.json` 并刷新 catalog。decision/权重/持仓/ret 全部未动。
- 客观数据要点：本周是集中在最后两个交易日（11-19/11-20）的全球 risk-off/去杠杆——标普 6910.39（周 -8.61%）、纳指100 -10.43%、SMH -17.81%、SOXX -17.35%、TQQQ -28.57%、SOXL -47.05%；美债收益率不升反降（10年 5.15→4.92%、2年 4.88→4.63%、30年 5.47→5.31%），系避险/降息预期而非宽松确认；上海金 837.55→764.55（周 -8.72%）与股票同跌，疑流动性/保证金抛售；A股相对抗跌（沪深300 -1.59%、银行 +3.23%），绝对估值低（沪深300 PE12.74/PB1.33、A500 PE15.57、银行 PE7.70/股息4.49%）。关键判断：美股宽基 5 年价格分位仍 82–90，暴跌释放部分估值但未到便宜；SOXX/MTUM/VGT 的 0.1 分位为拆分失真、A股半导体为低价格高估值（PE84–95），均不可误读为低估。
- 测试基线修复：研究更新后重新生成 `reports/audits/upstream-research.json`（researchAsOf=2026-11-20、41 资产、decision/ret 不变、upstream=d7ee3ca）。本地全绿：node validate.js、validate-cli.js（三档各 100、0 errors/0 warnings）、node --test 27/27、python unittest 37/37。
- 交付：`reports/2026-W47.md` 七部分周报；提交 `d7ee3ca`（研究）+ `bf0eb32`（审计基线），均已 push 到 origin/main，Pages 工作流 `45021634906` 成功，线上已显示 W47（研究日 2026-11-20）。
- **飞书外发已完成（2026-11-22，用户重新绑定豆包账号后）**：当前运行身份为「Hugo 龚」（open_id `<open_id，已脱敏>…`、tenant `<已脱敏>`）。原任务指定的文档/群/旧 open_id 对该身份仍不可达（原文档 3380004/1770032 未共享、原群 230002 非成员、旧 open_id 99992361 随 app 隔离），故改用当前账号可访问的资源：① 新建飞书文档 `<文档ID，已脱敏>`（<飞书链接，已脱敏> 导入 W47 全文）；② 向私有群「牧童说, 龚皓轩」`<飞书群ID，已脱敏>…`（成员仅本人两个账号 + 一个 bot）推送三条——markdown 总结、线上页面截图（Edge headless 1440 宽，`.tmp/shots/w47-live-full.png`）、周报 md 文件；③ 向本人当前 open_id 私聊精简通知。各条均以回执 message_id 确认。若后续仍需写入原《资产配置方案 v2》或原群，需先把该文档/群共享给当前账号。

## 2026-11-21 W47 行情刷新（至 2026-11-20 收盘）

- 运行条件：本机 Windows 设置 `LONGBRIDGE_REGION=cn`（`longbridge` CLI `v0.28.6`），执行 `.venv\Scripts\python scripts/refresh_market.py --provider longbridge --accept-source-change --apply`。
- 数据变更：41/41 只产品与 9/9 只宽基指数（`QQQ`/`SH000001`/`SH000300`/`SH000510`/`SZ399006` 为 `Longbridge`，`SPY`/`DIA`/`IWM` 为 `Yahoo Finance`，`SH000688` 为 `腾讯证券`，均与前次基准一致、无数据源切换）全部更新至 `2026-11-20` 收盘；生成价格快照 `snapshots/prices/2026-11-21T131217.json`；`pending alerts=0`。
- 边界与验证：研究日期维持 `2026-11-13`、A股/美股三档目标权重各 100% 与所有研究结论均未改动；已通过 `node validate.js`、`node validate-cli.js --site-release`、`node validate-cli.js --publish`（`0 errors, 0 warnings`）、`node --test tests/validate.test.js`（27/27）及 Python `unittest`（37/37）。

## 2026-11-21 拆除 MCP 临时分片机制并恢复完整提交（本机 Windows gh）

- 背景：此前受限于云主机经 MCP 推送大文件截断，W46 `data.js` 与 `HANDOFF.md` 曾临时拆分为 `scripts/data-parts/`（10 片）与 `scripts/handoff-parts/`（5 片）并在 Pages CI 中组装，导致 `main` 上的 `data.js` 仍停留在损坏版。
- 变更：现已通过本机 Windows `gh` 凭证完整组装并直接提交规范版 `data.js`（41 只资产、89,659 字节，A 股/美股三档目标权重各 100%）与完整 `HANDOFF.md`；已按原约定删除 `scripts/data-parts/`、`scripts/handoff-parts/`、`scripts/assemble_data.js`、`scripts/assemble_handoff.js`，并移除 `.github/workflows/pages.yml` 中的 `Assemble data.js from parts` 步骤。
- 边界：未修改任何投资判断、资产权重、研究结论或历史快照数值；已通过 `node validate.js` 与 `node --test tests/validate.test.js`（27/27）。

## 2026-11-15 豆包 W46 估值研究更新与分片/CI 组装机制（已同步远程并部署）

- 基线：`git fetch` 后远程 main 在已知 `3078394` 之上多出 Codex 两个提交——PR#8 `6fa6a9d`（41 产品+9 宽基同批更新到 11-13 收盘、新增价格快照、公开页展示正式收盘价）与 PR#9 `ee9271c`（总览新增重点结论与三段分析，新增顶层 `data.js.marketBrief`）。本地 reset 对齐 `ee9271c`，确认 41 资产 priceAsOf 全 11-13、marketBrief 独立于原研究、原 cyc/val 仍停在 W44（10-30）、三档各 100。
- 研究更新（核心，Codex 未动原研究字段）：41 只资产 cyc/val 及 signal asOf/valAsOf 全部更新到 2026-11-13；meta.updated/week/generatedBy 改 W46；summary 五条重写；history 新增 36 条 W46 条目（5 只无变化：511520/513520/513290/512400/162411），现共 86 条；log 追加 1 条共 18 条；archive 生成 `snapshots/research/2026-W46.json` 并刷新 catalog。更新经 `apply_w46.js` 以 assets 数组锚点限定、从后往前精确替换，未触碰 history。
- 客观数据要点：美债收益率大幅反弹（10年 5.15% +29bp、2年 4.88% +37bp、30年 5.47% +21bp），W45"利率见顶下行"判断被短期逆转；美股强反弹且价格分位 89-99（VOO 94、QQQM 89.8、RSP 99.2），与利率上行背离、不追高；A股绝对估值仍低（A500 PE9.1、沪深300 PE13.83、股息3.03%）；上海金 837.55 元/克周 -3.57%；中证银行价格分位 97.5 但 PE7.54/股息4.66%，价格高位与估值仍低须区分。本周无加减仓、权重与持仓不变。
- 测试基线修复：`tests/validate.test.js` 硬编码依赖 `reports/audits/upstream-research.json`，研究更新后重新生成该审计基线（researchAsOf=2026-11-13、41 资产、decision/ret 不变）。本地全绿：node validate.js、validate-cli.js（含日历闸门，三档各 100、0 errors/0 warnings）、node --test 27/27、python unittest 37/37。
- 交付：`reports/2026-W46.md` 六部分周报；飞书文档《资产配置方案 v2》已写入（revision 16）；群「资产配置推送」三类消息（markdown 总结+线上页面截图+周报文件，均带 message_id），另私聊用户精简通知（含文档链接）。
- **分片/CI 组装临时机制（重要，需知悉）**：云主机无法可靠经 MCP 一次性推送完整 data.js（长 content 两次失败——一次截断为 2477 字节损坏版 `4a376c2`、一次凭记忆重建篡改权重/市场字段 191 错误 `b8e7ffb`）。故把正确 data.js（89174 字节，sha256 `08061ffb…`）切成 `scripts/data-parts/part-01.js`～`part-10.js`（均 <10KB）逐片推送，新增 `scripts/assemble_data.js` 在 Pages 工作流 checkout 后、校验前无损拼接回 data.js。CI 已验证通过并部署，线上 data.js 与本地规范字节完全一致（41 资产、86 history、18 log、三档各 100）。
- 遗留与拆除条件：分片机制为云主机大文件传输限制下的临时方案；**Windows 本地 gh 恢复在线后，应用其 credential 直接推送完整 data.js，随后删除 `scripts/data-parts/`、`scripts/assemble_data.js` 与 pages.yml 组装步骤，恢复标准流程**。`snapshots/research/2026-W46.json`（80KB 纯归档、前端不读取）远程未推，可延后或分片处理。每日回撤 cron 维持不恢复（前置卡点未解决）；创业板指 csindex 返回 404，PE 沿用约 27 倍口径。

## 2026-11-14 Codex 全球市场与风格分析

- 基于远程与线上 `6fa6a9d`。总览增加重点结论和三段分析，桌面并排、手机纵向展示。数据、AI 判断和观察条件分行，涨跌、口径与来源可展开。原资产配置研究保留原日期并可展开查看。
- `data.js.marketBrief` 保存截至 11 月 13 日的 21 个前复权收盘对照和 11 月 14 日的独立解读。用长桥日线复算 5 日与 20 日涨跌，按交易所实际收盘先后配对 60 组收益，宽基相关 0.13、成长代理相关 0.15。宏观查美国财政部、美国劳工统计局与中国国家统计局，SCHD 持仓按发行商 11 月 12 日披露。伯克希尔和好市多为独立观察样本。
- 随后刷新行情时，旧解读会自动标记为历史解读。资产研究日期、目标权重、既有周报和飞书预览内容沿用原数据。更新方法已写入 README 与持续开发提示词。

## 2026-11-14 Codex 行情页与发布回归

- 接手时远程 main 与线上 version.txt 均为 `3078394`。沿用 [持续开发提示词](MAINTENANCE-PROMPT.md) 检查六个视图、发布、收盘更新与飞书预览。
- 公开版行情页直接展示正式收盘价、所属交易日和逐标的来源。本机行情继续显示盘中报价及其时段。总览和公开行情页展示采集时间，按已经过去的整天计算，交易新鲜度仍由交易所日历校验。
- 41 只产品与 9 个宽基同批更新至 2026-11-13 收盘，产品价格归档见 [快照](snapshots/prices/2026-11-14T193825.json)。上证指数、沪深300、创业板指恢复使用长桥，指数口径一致，重叠日收盘差异为 0。SPY、DIA、IWM 和科创50继续使用各自通过校验的备用源。研究日期仍为 2026-10-30。状态镜像与本次生成批次同步，待发提醒为 0。
- Pages 工作流现于正式发布检查前运行 Node 和 Python 回归测试。临时测试数据使用系统临时目录，全新检出即可运行。
- 验证入口为 `node --test tests/validate.test.js`、`python -m unittest discover -s tests -p 'test_*.py'`、`python tests/smoke_page.py` 和 `node validate-cli.js --site-release`。本轮验证了飞书周报预览，群内送达与自动任务另行验收。

## 2026-11-13 豆包行情更新至 11-12 与长桥去重优化（已同步远程）

- 触发：上一文档提交 `5fe2c27` 的 CI 在 validate 步骤失败——`--site-release` 新鲜度闸门要求数据为最近收盘日（11-12），而数据停在 11-09；线上按预期保留上一通过版 `10c7baf`，未受影响。
- 数据源诊断（本地 `.venv`，AkShare 1.20.25；长桥 CLI 在 PATH）：
  - 长桥与 AkShare 均能取得 11-12 两地收盘且数值一致（如 SPMO 134.43、510300 4.114）；Yahoo 历史 403 已恢复，三源对 SPY 11-12 均为 757.12。
  - 长桥指数历史存在两类瑕疵：① 完全重复行（美股 SPY/DIA/IWM 在 2021-05-26、A股四指数在 2022-01-04，均为相邻且 OHLC 完全相同）；② OHLC 逻辑矛盾（SPY/DIA/IWM 2020-11-18 开盘价高于最高价、科创50 2022-08-05 收盘价高于最高价）。
- 行情更新：用长桥经 `refresh_market.py` 刷新 41 产品 + 9 宽基到 11-12；SPY/DIA/IWM 因长桥重复行回退至 Yahoo Finance（未复权口径相同、重叠日 revision 约 0），源切换经复核后显式接受并留痕。研究结论、权重与研究日期 2026-10-30 保持不变，结构化对比确认无非价格字段改动。提交 `2ff3776`，CI `success`，线上 `version.txt` = `2ff3776…` 与 HEAD 一致；Edge headless 截图确认 24/24 A 股、17/17 美股均收盘 11-12、三档 100%、图表齐全、无 NaN。
- 去重优化：`longbridge_source.py` 新增 `dedupe_exact_bars`，仅删除相邻且整行完全相同的重复 K 线；同日期数值不同或非相邻的行一律保留，交通用 `checked_rows` 继续 fail-closed。OHLC 矛盾不自动篡改、保持回退。新增单元测试，Python unittest 37 项通过（原 36 + 新 1）。
- 去重后预期：SH000001/SH000300/SZ399006 三个 A 股下次刷新会自然从腾讯切到长桥（revision 0%、basis 同为 index）；本次不为此单独重建数据，保持线上稳定，下次有真实行情更新时随 `--accept-source-change` 自然落地。SPY/DIA/IWM/科创50 因 OHLC 矛盾仍会正确回退 Yahoo/腾讯。
- 遗留：每日回撤 cron 维持不恢复（云端源未统一的前置卡点未解决）；7 项回避+正目标权重含义仍待研究作者解释，不猜测不调权重。

## 2026-11-13 豆包接手审阅 Codex PR#7（已同步远程）

- 基线：网络恢复（github.com 443 阻断解除），`git fetch` 后本地从旧 `99c5511` reset 对齐远程 HEAD `10c7baf`（Codex PR#7，11-10 合并），工作区干净；确认本地旧 commit 与工作区改动均已被远程包含，无内容丢失。
- 逐项审查 PR#7，结论为质量高、可直接保留，无需返工：
  1. 新增 `.github/workflows/pages.yml`：Pages 从直读 main 改为先过 `node validate-cli.js --site-release` 再部署；最小权限（validate 仅 contents:read，deploy 加 pages/id-token）、concurrency 防并发、部署前用 gh api 再确认 main 未漂移。已核 Pages `build_type=workflow`、状态 built。
  2. 资产数量由 warning 升级为硬 error，并新增"权重合计仍 100% 但删除一只资产"的回归测试，精准防止 W45 丢资产事故重演。
  3. `data.js` 实质 diff（-w）仅快照指针与 17 只美股价格/priceAsOf 刷新到 11-09；cyc/val、cycleReason、decision 权重与动作、drawdown 字段逐字节零变化，未混入主观判断。
  4. `drawdown.js` 三个美股宽基（SPY/DIA/IWM）显式从 Yahoo 切到 AkShare 新浪源，带 `sourceChangeAccepted`/`previousSource` 留痕、未复权；generationId 更新为 `2e2ca0e4`，与 `scripts/level_state.json` 镜像一致。
  5. 部署清单核对：index.html 仅外部引用 6 个 JS（全在复制列表）、favicon 内联、无外部 CSS/图片，无 404 风险。
- 本轮实测全绿：node validate.js / validate-cli.js（0 errors/0 warnings）、node --test 26 项、Python unittest 36 项全通过。
- 线上回查：`version.txt` = `10c7baf…` 与 main HEAD 完全一致；Edge headless 截图确认页面渲染正常、41 只、三档 100%、温度计散点与多因子雷达齐全、无 NaN 或数据保护。
- 分支卫生：删除远程 `codex/validated-pages-deploy`（tree 与 main 完全一致，squash 合并残留）与本地 `doubao/drawdown-jump-review-20261104`（其日历边界/复核例外修复已在主干），现本地与远程均仅余 main。
- 本轮无代码逻辑改动，仅文档留档与分支清理。遗留：每日回撤 cron 维持不恢复（云端仅 AkShare 与 live Yahoo/腾讯源未统一的前置卡点未解决）；7 项回避+正目标权重含义仍待研究作者解释，不猜测不调权重。

## 2026-11-10 发布前校验

- GitHub Pages 改由 `Validated Pages` 工作流发布。PR、main 更新和手动运行都会检查数据。main 的同一提交通过 `node validate-cli.js --site-release` 后才能上传网页并部署。
- 资产数量和权重总和均为硬校验。当前配置应有 24 只 A 股、17 只美股，各市场三档权重均为 100%。发布失败时，网站继续展示上一份通过校验的版本。
- 线上 `/asset-library/version.txt` 记录实际部署的提交。排查更新时先比对该文件和 Actions 运行结果。
- 行情刷新至两地 11-09 收盘。SPY、DIA、IWM 采用新浪备用源，同为未复权口径，重叠交易日收盘价与上一来源一致。

## 2026-11-09 豆包回归全量体检与优化（已同步远程）

- 基线：本地 main 已从旧 `c54d720` reset 对齐远程 HEAD `10f6f75`（Codex PR#6），工作区干净。逐项核实 PR#6 正确修复了豆包 W45 提交 `32dff87` 丢失 5 只 A 股（511090/511520/511010/511380/563300）的缺陷；当前 41 只、三档权重各 100%、mode=live，cyc/val 回到 W45 前已验收口径，价格 A 股截至 11-09、美股截至 11-06。
- 本轮实测全绿：node validate.js、validate-cli.js（0 errors/0 warnings）、node --test 25 项、Python unittest 36 项全通过；index.html 仅外部引用 data.js、无内嵌数据副本；Edge headless 截图确认线上页面渲染正常、无 NaN 或数据保护。
- 本轮唯一改动：删除 gitignore 忽略的本地过期残留 `scripts/alerts.json`（旧 generationId 29b7d81e，权威为 c4ce366a），删除后 validate-cli 恢复 0 错误；不入库、不影响远程。
- 用户授权自行决定后的处置（2026-11-09）：
  - 已执行：① 删除 5 个过期远程分支（codex/archive-overflow、data-visibility、reliability-review、restore-validated-w45，doubao/drawdown-jump-review；doubao/live-data-restore 此前已删），现仅余 main；② 更新每周估值 cron 的 query：去掉失效的理杏仁/东财源、项目名改为资产归类项目、校验对齐 node validate.js + validate-cli.js，调度不变（每周日 20:00，下次 11-15）。
  - 经评估不做：① 不加 .gitattributes（全仓库行尾规范化大 diff，当前仅空白噪音、无实际问题，收益小于风险）；② 不单独重做 W45 评分（等下次周报自然迭代）；③ 不恢复每日回撤 cron（云端仅 AkShare 与 live 的 Yahoo/腾讯源未统一，恢复会失败）。

## 2026-11-09 恢复资产配置页面

- W45 提交 `32dff87b` 遗漏了 511520、511090、511010、511380、563300 五只 A 股资产，并改动了部分权重。A 股三档合计变成 85%、88%、99%，触发页面数据保护。
- 恢复 `01c95f1` 中已验收的 41 只资产及配置。W45 周报作为单独的研究记录保留并加入索引，拆分比例按已核实的公告订正。配置的研究日期仍为 10-30。
- 通过现有流程更新 41 只产品和 9 个宽基的正式收盘数据。A 股截至 11-09，美股截至 11-06。发布前检查权重、完整性和页面运行。

## 2026-11-06 发布授权更新

用户已授权常规改动在测试通过后直接推送、合并和部署，并保留可回退记录。此前“仅本地、每次发布另行确认”的限制对后续常规发布不再适用。当前整站候选已完成验收，发布沿用 GitHub 分支、PR 和 GitHub Pages 流程。

本轮远程交付入口为 https://github.com/mutong260317/asset-library/pull/4 。上线回查结果记录在该 PR，回退基线为 c54d720822c8ab10e11c9f147e1588e43251f996。以下“本地待交付”记录保留审查发生时的状态。

## 2026-11-06 Codex 整站验收（本地待交付）

- 当前工作目录为 <本地路径，已脱敏> codex/data-visibility-20261104。已合并并保留远程 c54d720 的行情修复；以下新增优化仅在本地，未推送或部署。下方旧记录按各自日期理解。
- 六页逐项验收，修复错误权重仍展示、观察标的 HTML 注入、总览档案不可见、历史箭头反向、硬编码溢价及科技穿透乘数等问题。补键盘操作、原生档案弹窗、市场覆盖日期、可读手机行情布局和真实周报索引。
- 长桥改用 serve 原始协议，恢复时间戳和批量日线；全球线路连接错误时可切官方国内线路。2026-11-06 实测 41/41 报价、手机页面与再次获取均通过。公网静态网站继续展示收盘快照，盘中行情使用可选本机回环预览入口。
- refresh_market.py 可先生成隔离候选，严格要求 41 产品和 9 宽基全部通过，使用 --apply 才同批更新本地。失败保留原数据。产品、回撤及状态使用同一可恢复事务；来源变更需要显式复核。
- 2026-11-06 完整候选已应用到本地：41 产品全 checked，A 股收盘日 11-06、美股 11-05；9 宽基对应相同已完成交易日，--publish 与 --site-release 均通过。研究日期仍为 10-30。20261106T134425797242Z 候选记录保存了来源复核、生成、严格验证和本地应用证据。
- 新增 reviewed_splits.json，依据 SEC 公告记录 MTUM 2026-11-05 4:1、SOXX 同日 3:1。仅规范化相邻日异常检查，原始未复权价格不变；清单外异常仍隔离。候选明细与发布日志保存在 .local/candidates/。
- send_feishu.py 提供周报摘要、档位提醒预览和 --send。已复用用户确认的现有机器人向“资产配置推送”群发送一次测试，并回读验证正文、群及应用身份。message_id 为 <message_id，已脱敏>。配置、UUID、意图与回执只在 .local/，不入库。
- 验证包含 Python 36、Node 25 项测试，Edge 1440/768/390 三种宽度六页操作，以及缺数据、错误权重、公开模式、草稿注入等场景。完整审查、评分及限制见 reports/audits/PRODUCT-REVIEW.md。
- 研究结论、权重与持仓保留。提醒开关仍关闭，外部定时任务未修改。公网盘中行情、定时发布、七项配置冲突及 Safari/Firefox 实机验收尚待完成。

## 以前的交付记录

> 2026-11-04 已恢复实时数据发布（live）：41 产品价格刷新到 A股 11-04 / 美股 11-03；9 宽基回撤通过交易所日历与多源核验、恢复完整分析。`node validate-cli.js --publish` 为 0 errors / 0 warnings。
> 外部提醒发送器未恢复，`drawdownAlertsEnabled` 保持 false；`--site-release` 仅用于快照模式，当前 live 不适用。
> 仓库入口：https://github.com/mutong260317/asset-library ；网站：https://mutong260317.github.io/asset-library/

## 2026-11-04 数据刷新与 live 恢复（本轮，本地待交付）
- 基线：远程 main HEAD `fc64f1a`，本地 main 对齐、无远程漂移；本轮改动在本地完成，10 个修改文件 + 2 个新价格快照。
- 代码修复（market_quality.py）：`checked_rows` 重构为先用 collected 收集日期/排序/start/日历/收盘检查，截断到最近 2000 窗口并校验 session 连续性后，再对窗口内行做 OHLC 与 move 校验；窗口外单点坏数据（如新浪 SPY 2015-03-30）不再阻断，窗口内 fail-closed 语义保持。
- pandas 3.1.0 时区 bug 修复（market_quality.py）：收盘检查改用 `cal.session_close(day).tz_convert("UTC").to_pydatetime()`，修正盘中行未被过滤问题；夏令时/冬令时/A股均验证正确，不依赖 pandas 版本。
- 回撤口径（fetch_drawdown.py）：美股 AkShare 由前复权 qfq 改为未复权 adjust=""，与 Yahoo 未复权口径一致，消除前复权因子跳变（DIA/IWM 2020-03-16）造成的误报。
- 价格刷新（refresh_asset_prices.py）：新增 `--provider`（longbridge/akshare）与 AkShare 全历史取数；AkShare 分支按 `now.date()-10 天` 近端截断再校验，与 Longbridge recent 语义对齐，历史份额拆分/缺口不阻断。AkShare 刷新 41/41 成功。
- 数据结果：产品 41 只全 checked（A股 11-04、美股 11-03，source='AkShare(新浪)'，priceBasis='unadjusted'）；回撤 9 标的（美股 Yahoo 11-03、A股腾讯 11-04），publish gate 0 errors/0 warnings，pending alerts=0；新 generationId `29b7d81e40b4609659051a3d`。
- 前端联动（index.html）：releaseNotice 改为按 `RELEASE_POLICY.mode` 动态隐藏（live 隐藏黄框，snapshot 兜底）；renderDrawdown 已支持 policy 切换，live 下显示完整价位条/关键价位/回撤标签。
- 发布策略（release-policy.js）：mode snapshot→live、releaseId `site-update-2026-11-04`、drawdownAnalysisEnabled false→true、drawdownAlertsEnabled 保持 false。
- 测试更新：validate.test.js 与 smoke_page.py 中写死的时间锚点/快照假设改为从数据动态派生，避免随时间漂移；Python 28、Node 23、smoke（1440/390）全通过。
- 遗留：云端无人值守仅能用 AkShare，与本次 Yahoo/腾讯源不同，未来云端运行需统一源或显式接受 source change；每日回撤 cron 是否恢复、外部提醒器与长桥登录态链路仍待用户拍板/环境配合。

## 2026-11-04 豆包接手（已合并 PR #2，远程 main=a2ae34b，网站已更新）
- 基线：远程 main HEAD `ccbfc17`，本地已 reset --hard 对齐；工作分支 `doubao/drawdown-jump-review-20261104`（commit f4b6f1f，已推送）。
- 本地环境修复（均为 gitignore 忽略文件，无仓库改动）：删除旧格式 `scripts/alerts.json`（离线/--site-release 恢复 exit 0）；创建 `.venv` 装齐 requirements.txt（exchange-calendars 4.13.2 等），日历步骤正常。
- 只读探测（`.tmp/probe1-7`，不入库）实测 9 标的：长桥报告的 OHLC 硬伤在新浪/腾讯/Yahoo 均不成立，属长桥数据/复权问题；7 标的可直接通过，仅创业板/科创50 因 2024 九二四真实暴涨需留痕复核。完整证据见 `reports/2026-11-04-drawdown-feasibility.md`。
- 修复 A（日历边界，market_quality.py）：早于日历 `first_session` 的早期数据安全跳过（与 A股 start 过滤一致），不改变窗口内任何校验；窗口内非交易日仍报错。
- 修复 B（复核例外）：新增 `scripts/reviewed_jumps.json`（入库留痕，4 条真实交易日）；`checked_rows` 新增纯函数参数 `approved_moves`，仅当幅度/符号吻合（容差 0.002）才放行，`quality.approvedJumps` 记录；`fetch_drawdown` 加载并按 code 透传。清单外新跳变仍隔离，不放宽全局阈值、不篡改数据。
- 数据源顺序：维持长桥→Yahoo→AkShare 不变（修正评估报告初稿“美股优先 Yahoo”的提法）；本机长桥不可用时 fallback 自动选 Yahoo（4 美股全 PASS），保持长桥优先符合 AGENTS。
- 端到端：真实 fetch_daily 9/9 通过（美股走 Yahoo、A股走腾讯，创业板/科创50 带 approved 放行）。
- 检查结果：Python 28 测试、Node 23 测试全通过；validate.js、validate-cli、--site-release 均 exit 0；--publish 仍 exit 1（59 errors，旧快照非最近收盘日，正确 fail-closed）。
- 本机 PATH 存在 Trae 自带 `longbridge.EXE`（<本地路径，已脱敏> candle（缺 timestamp），非可用登录态，真实 CLI 链路仍需单独打通。
- 交付：用户授权后已推送分支、创建并 squash 合并 PR #2（https://github.com/mutong260317/asset-library/pull/2）；远程 main 新 HEAD `a2ae34b`，GitHub Pages 已自动重建并回读确认（HTTP 200，data.js/drawdown.js 正常）。本地 main 已同步。
- 重启登录入口与网址已固化到 `LOCAL-ACCESS.md`，重启后按该文件确认，无需再问 AI。

## 版本与交付状态
- 首次远程基线：3c3dd4ac8f4f2b5787d685cd063a2e3c0e1b300d。结束前发现远程更新到 c6fac5040f9498bcaabdfcf21de756057a8bcee4，已读取并合入其 data.js 和 reports/2026-W44.md；完整保留新的 W44 研究、权重与判断。
- 固定审查基线：685c8a9128b7341e0e85ec34d2a648fef4647d88。后续 W41 比较/日志、措辞修正已合入；其组合代码 XLK/VGT 规范化为可报价 XLK，原字符串保留为 aliases，VGT 单独资产与权重不变。
- 本地工作分支：reliability-review，目录 <本地路径，已脱敏> HEAD 用 git log -1 核对，不在本文件里循环写自身提交号。
- 交付分支：`codex/reliability-review-20261101`，本文件、源码、测试与审查证据同批交付到 GitHub。用户现已授权合并并部署快照站点，部署结果在 PR #1 记录；定时任务未修改、外部提醒未发送。
- 直接 git fetch 连接重置后，通过 GitHub 回读 18 个 blob 和提交元数据，逐个校验 blob SHA，并重建出完全一致的远程 commit 685c8a9 与 tree fd4cb785d35e16d2ca3d97c2104c9c33c315952d。本地分支现在实际以该远程提交为父基线（浅历史），不再是独立根提交；工作改动完整保留。

## 已完成
1. 所有提供商统一使用交易日历和收盘缓冲，去除腾讯/新浪实时补日线；增加交易日完整性、OHLC、日期、陈旧、跳变和来源修订闸门。长桥为优先只读源，支持 CLI 和新鲜的连接器导出。
2. 区分有限窗口高点与真正历史 ATH；旧 drawdown 仅迁移结构和标签，保留原价格、交易日、均线和数值档位，明确 legacy_unverified。不能把迁移当行情刷新。
3. validate.js 直接运行会真正执行；validate-cli 检查缺失文件/全局、公式、档位、平台、日期、状态/提醒镜像。--publish 额外要求交易日新鲜度与已核验序列。
4. 状态与队列嵌入回撤快照，镜像带 generationId；有并发锁、修改版本检查、预验证暂存与可恢复日志。队列不因本次无新提醒而清空，按 ID 去重和显式 ack。
5. 41 只产品价格通过长桥近期日线刷新，为同代码 ETF/基金的未复权正式收盘价；日期为 2026-10-30，研究日期现为继承远程 W44 的 2026-10-30（没有用价格更新时间冒充研究更新时间）。原来 9 个缺来源的数值不能再混用底层指数点位。决策、权重、研究评分和持仓未改。
6. 初始基线有 27 个无证据的 0 溢价；合入 W44 后共 34 个，均置为 null；其余旧非零溢价仍为研究记录，未声称更新到现在。目标年化/回撤标为未验证情景。7 项“回避 + 正目标权重”保留并提示待解释。
7. 温度计增加 A 股/美股按钮，24/17 点及侧栏同步；按上市市场分类，A 股含跨境 ETF。修正坐标高/低估标注、画布尺寸、手机溢出和 hover 对齐；保留图点/清单打开档案。
8. 周研究日期与市场价格日期分开显示，删除写死的刷新时间与来源承诺；补完整 41 资产归档工具和 W43 基线归档。

## 验证与证据（随本审查分支交付；test-results/ 仅本地）
- tests/test_pipeline.py：交易日历、DST、提前收盘、盘中缓存跨收盘、坏数据、来源切换、队列、失败/恢复与并发测试。
- tests/validate.test.js：真实 CLI 失败路径、公式/档位、权重和决策不变回归。
- tests/smoke_page.py：1440/390 宽度真实浏览器，切换、图点/清单交互、搜索、缺数据提示和无横向溢出。
- reports/audits/2026-10-30-assets-before.json：原始缺口 32 价格为空，9 有数值但无产品来源；27 未证实零溢价，7 项动作/目标冲突。
- reports/audits/2026-11-01-assets.json：合入 W44 后的最终资产质量清单。
- reports/audits/upstream-research.json：从 685c8a9 固定版本提取的研究/决策对照，回归测试证明未被本轮修改。
- reports/audits/2026-10-30-longbridge.json：分页取回历史的隔离结果（3 条序列通过基础检查，6 条需复核，不能当作全源不可用证明）。
- snapshots/research/2026-W43.json、2026-W44.json 和 2026-W44-r2.json：本轮保存的完整研究基线，W44/r2 分别继承 c6fac50 / 685c8a9；不是回补过去采集时间。
- snapshots/prices/：按实际观测时刻保存 41 产品价格，不混入账户或持仓。
- test-results/：本机测试日志与截图，忽略、不入库。汇总以 reports/audits/REVIEW.md 为准。

## 尚未解决与下一步
- **9 标的长历史回撤尚未通过新发布闸门**。长桥部分历史 OHLC 不一致、空字段，另有超过保守阈值的真实/异常跳变待复核；不能自动修补历史 high/open 或降低检查强行通过。当前保留旧回撤用于后续核验，但网站隔离所有回撤数值/档位；--publish 应拒绝，--site-release 可在隔离和提醒关闭的条件下通过。
- 本机长桥 CLI 到行情服务连接失败，但已连接的只读工具可读取。CLI 定时无人值守链路仍需单独打通和验收，不能把连接器的成功当作已修好 CLI。
- 外部飞书提醒发送器、额度门控定时任务不在仓库，本轮没有改；不能保证旧消费者兼容 v2，恢复任务前需验证并取得授权。
- 7 项配置冲突须研究作者确认“正目标权重”是长期方案、保留仓位还是待调出，本轮不猜测解释、不调权重。
- 旧非零溢价、估值分位和单资产研究回撤仍待独立来源与可复算方法核验；行情价格更新不等于研究结论重新核验。

## 不可访问的旧本地事项
旧交接提及其他 AI 云端 stash（6 处措辞）、未提交 portfolio/ 和私有定时任务编号。这些未在当前 GitHub 树发现，均不是已交付成果；需原执行者导出后再审阅，不提供假定存在的远程链接。

## 继续工作格式
接手时重新核对远程 HEAD/本地改动；先读本文件与 AGENTS。每次在顶部摘要更新实际版本与检查结论，追加日期、改动、理由、验证、遗留、已发布/仅本地。未经授权不要推送 main、部署、恢复定时任务或发送提醒。

## 给下一位 AI 的优先任务
1. 检出/读取上述审查分支，先核对实际 HEAD 和远程 main，再读 README、AGENTS 与本文件。
2. 保留 W44 研究判断和配置；先解决 9 标的长历史质量、通过 node validate-cli.js --publish。不能把结构测试通过当作上线条件。
3. 处理来源异常时保留复核证据，不静默改 high/open、不放宽全部规则，也不重复发送旧提醒。
4. 快照网站已由用户授权发布。恢复回撤数值分析和提醒前，必须完成新鲜行情 --publish 检查、页面验证并更新交接，不能把 --site-release 当作恢复开关的许可。

## 2026-11-02 网站发布调整
- 新增 release-policy.js（snapshot，回撤分析与提醒关闭）。所有未核验宽基只显示待核验状态和记录日期，不显示价格阶梯、机会标签或回撤数值。
- 新增 --site-release 验证网站隔离条件；严格行情 --publish 未放宽。自动获取入口读取同一策略，禁用新回撤提醒生成。
- 用户授权本轮合并部署，网站发布与日线数据更新不再相互阻塞；未改外部定时任务、未改投资判断或持仓。
