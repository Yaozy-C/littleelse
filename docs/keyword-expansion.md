# 关键词扩展库 v1 — Little Else（午餐包）

> 上层结构（五层分类 / 一个意图一个 owner / title1 / title2 / 逐页 Copy Deck）见 `docs/seo-content-structure.md`；完整词表见 `docs/keywords-v3.csv`（401 条；v2 基线 284 条保留在 `docs/keywords-v2.csv`）。

> 范围：`littleelse.club` 的午餐包品类（15L / 25L × Black / Grey / Navy），市场为美国英语。
> 词表来源：以 Google 自动补全（`hl=en&gl=us`）实抓的 168 组查询、去重后 1,237 条真实查询为底表，再补品牌词、拼写变体和组合词，按站内商品事实逐条筛过；**搜索量和 KD 未接 Semrush，CSV 里留了两列空白给你回填**。
> 事实边界沿用 `docs/seo-keywords.md`：PEVA 防漏内衬、Oxford 布、可拆肩带、前袋 + 侧网袋、15L / 25L、三色、$13.37 起。

## 0. 先说结论

1. **你不是“词少”，是词的结构只有两根柱子。** 现在站内是「品类词 + 四个卖点词（保温 / 容量 / 耐用 / 易清洗）」，缺第三根：**场景 / 职业 / 时刻**。截图里那类站点的非品牌流量，大半来自这根柱子。
2. **别拿 24.8K 当目标。** 从词表看截图里的站点是 Baggu；24.8K 词对应的是多品类、多年 PR 和 TikTok 带来的品牌需求；你只有 6 个 SKU（2 容量 × 3 色），**300 个精准词是正常体量**，词数不是 KPI。
3. **Baggu 的流量 95% 是品牌词**（528.9K / 556.3K）。那是需求，不是 SEO 技巧。你能学的不是它的词表，是它让「产品名」变成搜索词这件事。
4. **这次最便宜的一个杠杆：给包起名。** 你的商品现在叫 `The Lunch Bag`，通用到没人会搜；Baggu 的 `crescent bag`、`bowler bag` 各约 9.9K 搜索。建议 15L 叫 **The Everyday Lunch Bag**、25L 叫 **The Long Day Lunch Bag**（正好接住现有副标题 The everyday size. / For the long day.），名字进 title、H1、商品名和 TikTok listing。
5. **场景词要落到页面上，不是堆在表格里。** 本轮的落点是：1 个新 hub `/lunch-bag-for-work` + 6 篇 Journal + 7 处现有页面改造，90 天做完；不建 10 个薄落地页。

## 1. 先把这张图读对

| 指标 | 截图数值 | 说明 |
| --- | --- | --- |
| 自然关键词 | 24.8K | 覆盖的是整个品牌（包袋为主），不是午餐包品类 |
| 自然流量 | 556.3K / 月 | Semrush 月估算，全时间视图 |
| 品牌流量 | 528.9K（95.1%） | `baggu` 301K、`baggus` 49.5K…… |
| 非品牌流量 | 27.5K（4.9%） | 这才是“可抢的池子” |
| 流量成本 | US$114.3K | 广告等价，不是收入 |
| 意图结构 | 交易 39.6% / 信息 36.6% / 导航 13.5% / 商业 10.4% | 信息和交易各占四成 |

**三个判断：**

- **24.8K 是结果，不是方法。** Baggu 的 `baggu` 单词就 301K 搜索量，这是品牌需求；独立站 SEO 复制不了，也不该复制。
- **它的产品名本身被搜。** `baggu crescent bag` 9.9K、`baggu bowler bag` 9.9K、`baggu everyday cloud bag` 8.1K——产品名 + 品牌 = 免费长尾。Little Else 的商品名太通用，等于放弃这一层。
- **非品牌 27.5K 的结构 = 品类 × 场景 × 人群 × 容器。** 你的 284 词里 74 条是场景/职业，正是补这一块。

> 注意：截图是 Baggu 全站数据，拿它和“只卖午餐包”的 Little Else 对比会失真；可比的只有「非品牌词的结构」，不是绝对值。

## 2. 你现在的场景覆盖（盘点）

站内文案（`src/content.ts`、`shared/catalog.ts`、`shared/seo.ts`）实际出现的场景词只有 6 个：

| 已有场景 | 出现位置 | 覆盖强度 |
| --- | --- | --- |
| office / desk | 15L 文案、`/lunch-bag` | 中 |
| commute / commuter | 15L、25L、`/lunch-bag` | 中 |
| school run | 15L `bestFor` | 弱 |
| picnic | 25L `bestFor`、`/lunch-bag` | 弱 |
| double shifts | 25L `bestFor` | 弱 |
| gym / travel / college / nurse / teacher / construction / 12-hour shift | **无** | 0 |

缺的不是同义词，是**别人真实在搜、你一个字都没写的场景**：`12 hour shift`、`nurse`、`teacher`、`construction`、`night shift`、`gym`、`beach`、`college`、`travel`、`bento box`、`meal prep`。

## 3. 场景词怎么继续扩（矩阵，不靠灵感）

一个场景词 = **时刻 × 地点 × 人物 × 物品 × 痛点**，五选二到三拼起来，再用自动补全验证。

| 维度 | 可替换项 |
| --- | --- |
| 时刻 | morning commute / desk lunch / 3pm snack / 12-hour shift / night shift / double shift / post-gym / weekend picnic / road trip / back to school / meal prep Sunday |
| 地点 | train / bus / office desk / break room / locker room / job site / truck cab / trailhead / beach / campus / hotel room |
| 人物 | nurse / teacher / construction worker / trucker / warehouse worker / flight attendant / student / commuter / hiker / gym-goer |
| 物品 | lunchbox / bento box / meal prep containers / 1L bottle / ice pack / utensils / glass containers |
| 痛点 | no fridge / no microwave / leaks in bag / smell / condensation / too small / too big / strap digs in |

**四种可复用的句式：**

1. `{品类} for {人物/场景}` → `lunch bag for nurses`、`lunch bag for 12 hour shift`
2. `{品类} with {功能}` → `lunch bag with bottle pocket`、`lunch bag with ice pack`
3. `{品类} that {结果}` → `lunch bag that keeps food cold`、`lunch bag that looks like a purse`
4. `{容量} {品类} for {场景}` → `25l lunch bag for 12 hour shifts`

**三条筛词规则（防止越扩越水）：**

- 优先用自动补全里出现过的词；自己拼出来的组合（尤其 `{容量} + for + {场景}`），先用 Semrush 验证搜索量，再决定要不要建页。
- 一个页面的主词，必须能对应到商品的真实事实（容量、材质、结构、清洁方式），否则只做 Journal，不做落地页。
- 同一个意图只留一个页面。`lunch bag for work` 和 `work lunch bag` 不要各建一页，这是自噬。

## 4. 关键词库（284 条）

按簇划分；`P0` = 现在就能落到已有页面，`P1` = 需要新页面/新内容，`P2` = 观察或储备，`慎` = 有商标或事实风险。

| 簇 | 词数 | P0 | P1 | P2 | 慎 | 主落点 |
| --- | --- | --- | --- | --- | --- | --- |
| A 品牌/实体 | 12 | 5 | 3 | 4 | 0 | /little-else |
| B 品类 | 21 | 4 | 10 | 7 | 0 | /lunch-bag |
| C 容量/尺寸 | 21 | 8 | 11 | 2 | 0 | /sizes + 两个 SKU 页 |
| D 材质/结构 | 32 | 10 | 16 | 4 | 2 | /lunch-bag |
| E1 工作/通勤 | 16 | 8 | 1 | 7 | 0 | /lunch-bag-for-work |
| E2 轮班/职业 | 19 | 10 | 6 | 3 | 0 | /lunch-bag-for-work |
| E3 户外/休闲 | 17 | 2 | 11 | 4 | 0 | /lunch-bag |
| E4 健身 | 7 | 0 | 3 | 4 | 0 | Journal |
| E5 校园 | 8 | 0 | 3 | 5 | 0 | /lunch-bag |
| E6 日常带饭 | 7 | 0 | 1 | 6 | 0 | /lunch-bag |
| F 人群 | 12 | 5 | 6 | 1 | 0 | /lunch-bag |
| G 痛点/问题 | 19 | 2 | 9 | 8 | 0 | /help |
| H 容器适配 | 13 | 0 | 3 | 5 | 5 | /sizes |
| I 审美/风格 | 13 | 0 | 8 | 4 | 1 | /lunch-bag |
| J 礼物/季节 | 14 | 0 | 8 | 6 | 0 | /shop |
| K 对比/替代 | 10 | 0 | 3 | 6 | 1 | Journal |
| L 信息型内容 | 18 | 0 | 10 | 8 | 0 | Journal |
| M 平台词 | 6 | 0 | 1 | 3 | 2 | /tiktok-shop |
| N 榜单/评测词 | 10 | 0 | 6 | 4 | 0 | Journal |
| O 下一品类 | 9 | 0 | 0 | 9 | 0 | 下一品类页 |
| **合计** | **284** | **54** | **119** | **100** | **11** | |

### 4.1 A 品牌/实体（12）

品牌词量小，但决定从 TikTok 过来的人搜 `little else` 时看到什么。只占位，不堆。

| 关键词 | 意图 | 优先级 | 落点 | 备注 |
| --- | --- | --- | --- | --- |
| `little else` | 导航 | P0 | `/little-else` | title、Organization.name |
| `little else insulated lunch bag` | 交易 | P0 | `/lunch-bag` | 首段、FAQ |
| `little else lunch bag` | 导航 | P0 | `/little-else` | H1、内链锚文本 |
| `little else official` | 导航 | P0 | `/little-else` | 正文 1 次 |
| `little else tiktok shop` | 导航 | P0 | `/tiktok-shop` | 落地页主词 |
| `little else 15l lunch bag` | 交易 | P1 | `/shop/lunch-bag-15l` | SKU 词 |
| `little else 25l lunch bag` | 交易 | P1 | `/shop/lunch-bag-25l` | SKU 词 |
| `little else bag` | 导航 | P1 | `/little-else` | — |
| `little else club` | 导航 | P2 | `/` | 域名 littleelse.club，观察 |
| `little else lunch bag review` | 信息 | P2 | `/journal/` | 有真实评价后再做 |
| `little else review` | 信息 | P2 | `/little-else` | 有真实评价后再做 |
| `littleelse` | 导航 | P2 | `/little-else` | 拼写变体，canonical 归并 |

### 4.2 B 品类（21）

**品类骨架**。主词 `insulated lunch bag` 打不动就靠长尾和场景页承接，不要把所有词塞进 `/lunch-bag` 一个页面。

| 关键词 | 意图 | 优先级 | 落点 | 备注 |
| --- | --- | --- | --- | --- |
| `adult lunch bag` | 交易 | P0 | `/lunch-bag` | — |
| `insulated lunch bag` | 交易 | P0 | `/lunch-bag` | 主词 |
| `large lunch bag` | 交易 | P0 | `/shop/lunch-bag-25l` | — |
| `lunch bag for adults` | 交易 | P0 | `/lunch-bag` | — |
| `cooler bag` | 交易 | P1 | `/lunch-bag` | — |
| `everyday lunch bag` | 交易 | P1 | `/lunch-bag` | 可作产品名 |
| `lunch bag` | 交易 | P1 | `/lunch-bag` | 大词，靠内页承接 |
| `lunch cooler bag` | 交易 | P1 | `/lunch-bag` | — |
| `lunch tote` | 交易 | P1 | `/lunch-bag` | — |
| `lunch tote bag` | 交易 | P1 | `/lunch-bag` | — |
| `meal prep lunch bag` | 交易 | P1 | `/lunch-bag` | — |
| `reusable lunch bag` | 交易 | P1 | `/lunch-bag` | — |
| `small lunch bag` | 交易 | P1 | `/shop/lunch-bag-15l` | — |
| `thermal lunch bag` | 交易 | P1 | `/lunch-bag` | — |
| `compact lunch bag` | 交易 | P2 | `/shop/lunch-bag-15l` | — |
| `insulated food bag` | 交易 | P2 | `/lunch-bag` | — |
| `insulated lunch box` | 交易 | P2 | `/lunch-bag` | 软包可承接，不另做页 |
| `insulated tote bag` | 交易 | P2 | `/lunch-bag` | — |
| `lunch box` | 交易 | P2 | `/lunch-bag` | 硬盒词，转化意图偏硬盒 |
| `portable lunch bag` | 交易 | P2 | `/lunch-bag` | — |
| `soft cooler bag` | 交易 | P2 | `/lunch-bag` | — |

### 4.3 C 容量/尺寸（21）

**最高转化的一簇**：直接对应 SKU。15L / 25L 要各自有独立页和 title，比较词落在 `/sizes`。

| 关键词 | 意图 | 优先级 | 落点 | 备注 |
| --- | --- | --- | --- | --- |
| `15 litre lunch bag` | 交易 | P0 | `/shop/lunch-bag-15l` | 英式写法 |
| `15l insulated lunch bag` | 交易 | P0 | `/shop/lunch-bag-15l` | — |
| `15l lunch bag` | 交易 | P0 | `/shop/lunch-bag-15l` | SKU 主词 |
| `15l vs 25l lunch bag` | 比较 | P0 | `/sizes` | 已有页，改 title |
| `25 litre lunch bag` | 交易 | P0 | `/shop/lunch-bag-25l` | — |
| `25l insulated lunch bag` | 交易 | P0 | `/shop/lunch-bag-25l` | — |
| `25l lunch bag` | 交易 | P0 | `/shop/lunch-bag-25l` | SKU 主词 |
| `large insulated lunch bag` | 交易 | P0 | `/shop/lunch-bag-25l` | — |
| `15l lunch box` | 交易 | P1 | `/shop/lunch-bag-15l` | — |
| `25l lunch box` | 交易 | P1 | `/shop/lunch-bag-25l` | — |
| `big lunch bag` | 交易 | P1 | `/shop/lunch-bag-25l` | — |
| `extra large lunch bag` | 交易 | P1 | `/shop/lunch-bag-25l` | — |
| `how many litres lunch bag` | 信息 | P1 | `/sizes` | — |
| `insulated lunch bag under 20` | 交易 | P1 | `/shop` | 价格词，$13.37 起 |
| `lunch bag dimensions` | 信息 | P1 | `/sizes` | — |
| `lunch bag for two people` | 交易 | P1 | `/shop/lunch-bag-25l` | 装两人份 |
| `lunch bag size guide` | 信息 | P1 | `/sizes` | — |
| `small insulated lunch bag` | 交易 | P1 | `/shop/lunch-bag-15l` | — |
| `what size lunch bag do i need` | 信息 | P1 | `/sizes` | — |
| `affordable insulated lunch bag` | 交易 | P2 | `/shop` | — |
| `jumbo lunch bag` | 交易 | P2 | `/shop/lunch-bag-25l` | — |

### 4.4 D 材质/结构（32）

**差异化词**：PEVA、leak-proof、wipe-clean、可拆肩带、前袋。竞品都在写，但你有商品事实，可以写得比它们具体。

| 关键词 | 意图 | 优先级 | 落点 | 备注 |
| --- | --- | --- | --- | --- |
| `insulated lunch bag with ice pack` | 交易 | P0 | `/lunch-bag` | — |
| `insulated lunch bag with peva lining` | 交易 | P0 | `/lunch-bag` | 差异化主词 |
| `insulated lunch bag with shoulder strap` | 交易 | P0 | `/lunch-bag` | — |
| `leak proof insulated lunch bag` | 交易 | P0 | `/lunch-bag` | — |
| `leak proof lunch bag` | 交易 | P0 | `/lunch-bag` | 商品页已写 leak-proof |
| `leakproof lunch bag` | 交易 | P0 | `/lunch-bag` | 连写变体 |
| `lunch bag with ice pack` | 交易 | P0 | `/lunch-bag` | — |
| `lunch bag with shoulder strap` | 交易 | P0 | `/lunch-bag` | — |
| `lunch bag with strap` | 交易 | P0 | `/lunch-bag` | — |
| `wipe clean lunch bag` | 交易 | P0 | `/lunch-bag` | — |
| `durable lunch bag` | 交易 | P1 | `/lunch-bag` | — |
| `easy to clean lunch bag` | 交易 | P1 | `/lunch-bag` | — |
| `hot food lunch bag` | 交易 | P1 | `/lunch-bag` | — |
| `insulated lunch bag for hot food` | 交易 | P1 | `/lunch-bag` | — |
| `lunch bag that keeps food cold` | 信息 | P1 | `/lunch-bag` | 不写固定小时数 |
| `lunch bag with bottle pocket` | 交易 | P1 | `/lunch-bag` | — |
| `lunch bag with compartments` | 交易 | P1 | `/lunch-bag` | 25L 内有餐具带 |
| `lunch bag with front pocket` | 交易 | P1 | `/lunch-bag` | — |
| `lunch bag with pockets` | 交易 | P1 | `/lunch-bag` | — |
| `lunch bag with side pocket` | 交易 | P1 | `/lunch-bag` | — |
| `peva lined lunch bag` | 交易 | P1 | `/lunch-bag` | — |
| `peva lunch bag` | 交易 | P1 | `/lunch-bag` | — |
| `removable strap lunch bag` | 交易 | P1 | `/lunch-bag` | — |
| `warm lunch bag` | 交易 | P1 | `/lunch-bag` | — |
| `waterproof lunch bag` | 交易 | P1 | `/lunch-bag` | spec 写 Waterproof |
| `wipeable lunch bag` | 交易 | P1 | `/lunch-bag` | — |
| `lunch bag with mesh pocket` | 交易 | P2 | `/lunch-bag` | — |
| `oxford lunch bag` | 交易 | P2 | `/lunch-bag` | — |
| `structured lunch bag` | 交易 | P2 | `/lunch-bag` | — |
| `water resistant lunch bag` | 交易 | P2 | `/lunch-bag` | — |
| `bpa free lunch bag` | 交易 | 慎 | `/lunch-bag` | 无检测依据，暂不写 |
| `food safe lunch bag` | 交易 | 慎 | `/lunch-bag` | 无认证依据，暂不写 |

### 4.5 E1 工作/通勤（16）

**最大的一簇**，也是新 hub 的主场。通勤 / 办公桌 / 办公室三个子场景不要拆成三页。

| 关键词 | 意图 | 优先级 | 落点 | 备注 |
| --- | --- | --- | --- | --- |
| `commuter lunch bag` | 交易 | P0 | `/lunch-bag-for-work` | — |
| `lunch bag for commuting` | 交易 | P0 | `/lunch-bag-for-work` | — |
| `lunch bag for office` | 交易 | P0 | `/lunch-bag-for-work` | — |
| `lunch bag for work` | 交易 | P0 | `/lunch-bag-for-work` | 新 hub 主词 |
| `lunch bag for work men` | 交易 | P0 | `/lunch-bag-for-work` | — |
| `lunch bag for work women` | 交易 | P0 | `/lunch-bag-for-work` | — |
| `office lunch bag` | 交易 | P0 | `/lunch-bag-for-work` | — |
| `work lunch bag` | 交易 | P0 | `/lunch-bag-for-work` | — |
| `lunch bag for the office` | 交易 | P1 | `/lunch-bag-for-work` | — |
| `business lunch bag` | 交易 | P2 | `/lunch-bag-for-work` | — |
| `desk lunch` | 信息 | P2 | `/journal/` | 内容词 |
| `hybrid work lunch bag` | 信息 | P2 | `/lunch-bag-for-work` | — |
| `lunch bag for 9 to 5` | 信息 | P2 | `/lunch-bag-for-work` | — |
| `lunch bag for desk lunch` | 信息 | P2 | `/lunch-bag-for-work` | — |
| `lunch bag for the train` | 信息 | P2 | `/lunch-bag-for-work` | — |
| `lunch bag that fits in a work tote` | 信息 | P2 | `/lunch-bag-for-work` | — |

### 4.6 E2 轮班/职业（19）

**最被低估的一簇**：护士、12 小时班、夜班、教师、工地、卡车司机、仓库、空乘。搜索意图极强，竞品内容很薄。用一个 hub 的分节 + 一篇 Journal 承接，不要一个职业一页。

| 关键词 | 意图 | 优先级 | 落点 | 备注 |
| --- | --- | --- | --- | --- |
| `12 hour shift lunch bag` | 交易 | P0 | `/lunch-bag-for-work` | — |
| `insulated lunch bag for nurses` | 交易 | P0 | `/lunch-bag-for-work` | — |
| `lunch bag for 12 hour shift` | 交易 | P0 | `/lunch-bag-for-work` | 25L 主推 |
| `lunch bag for 12 hour shifts` | 交易 | P0 | `/lunch-bag-for-work` | — |
| `lunch bag for night shift` | 交易 | P0 | `/lunch-bag-for-work` | — |
| `lunch bag for nurses` | 交易 | P0 | `/lunch-bag-for-work` | hub 分节 + Journal |
| `lunch bag for teachers` | 交易 | P0 | `/lunch-bag-for-work` | — |
| `night shift lunch bag` | 交易 | P0 | `/lunch-bag-for-work` | — |
| `nurse lunch bag` | 交易 | P0 | `/lunch-bag-for-work` | — |
| `teacher lunch bag` | 交易 | P0 | `/lunch-bag-for-work` | — |
| `construction lunch bag` | 交易 | P1 | `/lunch-bag-for-work` | — |
| `lunch bag for construction workers` | 交易 | P1 | `/lunch-bag-for-work` | — |
| `lunch bag for healthcare workers` | 交易 | P1 | `/lunch-bag-for-work` | — |
| `lunch bag for long shifts` | 交易 | P1 | `/lunch-bag-for-work` | — |
| `lunch bag for truck drivers` | 交易 | P1 | `/lunch-bag-for-work` | — |
| `truck driver lunch bag` | 交易 | P1 | `/lunch-bag-for-work` | — |
| `lunch bag for flight attendants` | 交易 | P2 | `/lunch-bag-for-work` | — |
| `lunch bag for medical students` | 交易 | P2 | `/lunch-bag-for-work` | — |
| `lunch bag for warehouse workers` | 交易 | P2 | `/lunch-bag-for-work` | — |

### 4.7 E3 户外/休闲（17）

野餐 / 海滩 / 徒步 / 露营 / 公路旅行 / 旅行。季节性明显，5–8 月加重，其余时间做常青内链。

| 关键词 | 意图 | 优先级 | 落点 | 备注 |
| --- | --- | --- | --- | --- |
| `lunch bag for travel` | 交易 | P0 | `/lunch-bag` | — |
| `travel lunch bag` | 交易 | P0 | `/lunch-bag` | — |
| `beach lunch bag` | 交易 | P1 | `/lunch-bag` | — |
| `camping lunch bag` | 交易 | P1 | `/lunch-bag` | — |
| `hiking lunch bag` | 交易 | P1 | `/lunch-bag` | — |
| `insulated picnic bag` | 交易 | P1 | `/lunch-bag` | — |
| `lunch bag for beach` | 交易 | P1 | `/lunch-bag` | 夏季 |
| `lunch bag for camping` | 交易 | P1 | `/lunch-bag` | — |
| `lunch bag for hiking` | 交易 | P1 | `/lunch-bag` | — |
| `lunch bag for picnic` | 交易 | P1 | `/lunch-bag` | — |
| `lunch bag for road trip` | 交易 | P1 | `/lunch-bag` | — |
| `picnic lunch bag` | 交易 | P1 | `/lunch-bag` | — |
| `road trip lunch bag` | 交易 | P1 | `/lunch-bag` | — |
| `lunch bag for day trips` | 交易 | P2 | `/lunch-bag` | — |
| `lunch bag for festival` | 交易 | P2 | `/lunch-bag` | — |
| `lunch bag for park` | 交易 | P2 | `/lunch-bag` | — |
| `lunch bag for pool` | 交易 | P2 | `/lunch-bag` | — |

### 4.8 E4 健身（7）

`gym to office` 是很好的组合场景：一个包从器械区到工位。适合 Journal，不适合单独落地页。

| 关键词 | 意图 | 优先级 | 落点 | 备注 |
| --- | --- | --- | --- | --- |
| `gym lunch bag` | 交易 | P1 | `/journal/lunch-bag-for-the-gym-and-office` | — |
| `lunch bag for gym` | 交易 | P1 | `/journal/lunch-bag-for-the-gym-and-office` | — |
| `lunch bag for the gym and office` | 交易 | P1 | `/journal/lunch-bag-for-the-gym-and-office` | 组合场景 |
| `gym bag with lunch compartment` | 交易 | P2 | `/journal/lunch-bag-for-the-gym-and-office` | 不是本产品结构，内容对比 |
| `lunch bag for pilates` | 交易 | P2 | `/journal/lunch-bag-for-the-gym-and-office` | — |
| `lunch bag for yoga` | 交易 | P2 | `/journal/lunch-bag-for-the-gym-and-office` | — |
| `post workout lunch bag` | 交易 | P2 | `/journal/lunch-bag-for-the-gym-and-office` | — |

### 4.9 E5 校园（8）

大学 / 宿舍 / 校园。**注意**：`lunch bag for school` 大量是儿童意图，你的产品不是儿童包，别硬接。

| 关键词 | 意图 | 优先级 | 落点 | 备注 |
| --- | --- | --- | --- | --- |
| `college lunch bag` | 交易 | P1 | `/lunch-bag` | — |
| `lunch bag for college` | 交易 | P1 | `/lunch-bag` | — |
| `lunch bag for college students` | 交易 | P1 | `/lunch-bag` | — |
| `dorm lunch bag` | 交易 | P2 | `/lunch-bag` | — |
| `lunch bag for campus` | 交易 | P2 | `/lunch-bag` | — |
| `lunch bag for high school` | 交易 | P2 | `/lunch-bag` | — |
| `lunch bag for school` | 交易 | P2 | `/lunch-bag` | 多为儿童意图，谨慎 |
| `lunch bag for teens` | 交易 | P2 | `/lunch-bag` | 需确认青少年适用 |

### 4.10 E6 日常带饭（7）

带饭 / 剩菜 / 便当。信息意图为主，用来给 Journal 和内链供词。

| 关键词 | 意图 | 优先级 | 落点 | 备注 |
| --- | --- | --- | --- | --- |
| `lunch bag for meal prep` | 交易 | P1 | `/lunch-bag` | — |
| `lunch bag for a long day` | 信息 | P2 | `/lunch-bag` | — |
| `lunch bag for errands` | 信息 | P2 | `/lunch-bag` | — |
| `lunch bag for leftovers` | 信息 | P2 | `/lunch-bag` | — |
| `lunch bag for the school run` | 信息 | P2 | `/lunch-bag` | 已有文案 |
| `lunch bag for work lunch` | 信息 | P2 | `/lunch-bag-for-work` | — |
| `packed lunch bag` | 信息 | P2 | `/lunch-bag` | — |

### 4.11 F 人群（12）

性别和体型词转化好，但标题只能有一个主词；`women` / `men` 放 H2、FAQ、图片 alt，不要进 title 抢主词。

| 关键词 | 意图 | 优先级 | 落点 | 备注 |
| --- | --- | --- | --- | --- |
| `insulated lunch bag for women` | 交易 | P0 | `/lunch-bag` | — |
| `lunch bag for men` | 交易 | P0 | `/lunch-bag` | — |
| `lunch bag for women` | 交易 | P0 | `/lunch-bag` | — |
| `mens lunch bag` | 交易 | P0 | `/lunch-bag` | — |
| `womens lunch bag` | 交易 | P0 | `/lunch-bag` | — |
| `cute lunch bag for women` | 交易 | P1 | `/lunch-bag` | — |
| `insulated lunch bag for men` | 交易 | P1 | `/lunch-bag` | — |
| `large lunch bag for men` | 交易 | P1 | `/shop/lunch-bag-25l` | — |
| `lunch bag for commuters` | 交易 | P1 | `/lunch-bag-for-work` | — |
| `minimalist lunch bag for men` | 交易 | P1 | `/lunch-bag` | — |
| `stylish lunch bag for women` | 交易 | P1 | `/lunch-bag` | — |
| `lunch bag for students` | 交易 | P2 | `/lunch-bag` | — |

### 4.12 G 痛点/问题（19）

**信任层**：漏、臭、霉、冷凝、能不能洗、能保冷多久。回答必须保守（见第 8 节），这簇的价值是转化不是流量。

| 关键词 | 意图 | 优先级 | 落点 | 备注 |
| --- | --- | --- | --- | --- |
| `how to clean insulated lunch bag` | 信息 | P0 | `/help` | — |
| `how to clean lunch bag` | 信息 | P0 | `/help` | — |
| `can you machine wash a lunch bag` | 信息 | P1 | `/help` | 答案：不可机洗 |
| `can you wash a lunch bag` | 信息 | P1 | `/help` | — |
| `how long does food stay cold in a lunch bag` | 信息 | P1 | `/help` | 不写固定小时数 |
| `how to clean peva lining` | 信息 | P1 | `/help` | — |
| `how to get smell out of lunch bag` | 信息 | P1 | `/help` | — |
| `how to keep lunch cold at work` | 信息 | P1 | `/journal/how-to-keep-lunch-cold-without-an-ice-pack` | — |
| `how to keep lunch cold without ice pack` | 信息 | P1 | `/journal/how-to-keep-lunch-cold-without-an-ice-pack` | — |
| `lunch bag leaking` | 信息 | P1 | `/help` | — |
| `lunch bag smell` | 信息 | P1 | `/help` | — |
| `best ice pack for lunch bag` | 信息 | P2 | `/help` | — |
| `can you put a lunch bag in the freezer` | 信息 | P2 | `/help` | 答案：不推荐 |
| `how to remove stains from lunch bag` | 信息 | P2 | `/help` | — |
| `lunch bag condensation` | 信息 | P2 | `/help` | — |
| `lunch bag too small` | 信息 | P2 | `/sizes` | — |
| `mold in lunch bag` | 信息 | P2 | `/help` | — |
| `soggy lunch` | 信息 | P2 | `/journal/` | 内容词，慎用 |
| `why is my lunch bag leaking` | 信息 | P2 | `/help` | — |

### 4.13 H 容器适配（13）

`bento box`、`meal prep containers` 是真实搜索；Stanley / Owala / Yeti 这类**必须实测再写**，没测过的先放 `慎`。

| 关键词 | 意图 | 优先级 | 落点 | 备注 |
| --- | --- | --- | --- | --- |
| `lunch bag for bento box` | 交易 | P1 | `/sizes` | — |
| `lunch bag for meal prep containers` | 交易 | P1 | `/sizes` | — |
| `lunch bag with bottle holder` | 交易 | P1 | `/lunch-bag` | — |
| `lunch bag for 1 litre bottle` | 交易 | P2 | `/shop/lunch-bag-25l` | 25L 侧袋 1L |
| `lunch bag for 2 lunch boxes` | 交易 | P2 | `/shop/lunch-bag-25l` | — |
| `lunch bag for glass containers` | 交易 | P2 | `/sizes` | — |
| `lunch bag for large bento box` | 交易 | P2 | `/sizes` | — |
| `lunch bag for tupperware` | 交易 | P2 | `/sizes` | — |
| `lunch bag for hydro flask` | 交易 | 慎 | `/sizes` | 需实测，未确认 |
| `lunch bag for owala` | 交易 | 慎 | `/sizes` | 需实测，未确认 |
| `lunch bag for yeti` | 交易 | 慎 | `/sizes` | 需实测，未确认 |
| `lunch bag that fits 40 oz tumbler` | 交易 | 慎 | `/sizes` | 需实测，未确认 |
| `lunch bag that fits stanley cup` | 交易 | 慎 | `/sizes` | 需实测，未确认 |

### 4.14 I 审美/风格（13）

`aesthetic`、`cute`、`minimalist`、`looks like a purse`。你的三色和直角轮廓正好吃这簇，但别写 `designer`。

| 关键词 | 意图 | 优先级 | 落点 | 备注 |
| --- | --- | --- | --- | --- |
| `aesthetic lunch bag` | 交易 | P1 | `/lunch-bag` | — |
| `black lunch bag` | 交易 | P1 | `/shop/lunch-bag-15l` | 三色之一 |
| `cute lunch bag` | 交易 | P1 | `/lunch-bag` | — |
| `grey lunch bag` | 交易 | P1 | `/shop/lunch-bag-15l` | — |
| `lunch bag that doesn't look like a lunch bag` | 交易 | P1 | `/lunch-bag` | — |
| `lunch bag that looks like a purse` | 交易 | P1 | `/lunch-bag` | — |
| `minimalist lunch bag` | 交易 | P1 | `/lunch-bag` | — |
| `navy lunch bag` | 交易 | P1 | `/shop/lunch-bag-15l` | — |
| `lunch bag that looks like a tote` | 交易 | P2 | `/lunch-bag` | — |
| `neutral lunch bag` | 交易 | P2 | `/lunch-bag` | — |
| `quiet luxury lunch bag` | 交易 | P2 | `/lunch-bag` | 趋势词，观察 |
| `work tote lunch bag` | 交易 | P2 | `/lunch-bag-for-work` | — |
| `designer lunch bag` | 交易 | 慎 | `/lunch-bag` | 暗示奢侈品牌，不用 |

### 4.15 J 礼物/季节（14）

$13–17 的价位天生适合 coworker / nurse / teacher / secret santa。提前 6–8 周上内容，过季就下。

| 关键词 | 意图 | 优先级 | 落点 | 备注 |
| --- | --- | --- | --- | --- |
| `back to school lunch bag` | 交易 | P1 | `/shop` | 7–8 月 |
| `gift for coworker` | 交易 | P1 | `/journal/` | — |
| `lunch bag gift` | 交易 | P1 | `/shop` | — |
| `lunch bag gift for coworker` | 交易 | P1 | `/shop` | — |
| `nurse gift` | 交易 | P1 | `/shop` | Nurses Week |
| `practical gift for coworker` | 交易 | P1 | `/journal/` | — |
| `teacher appreciation gift` | 交易 | P1 | `/shop` | — |
| `teacher gift` | 交易 | P1 | `/shop` | Teacher Appreciation |
| `christmas gift for coworker` | 交易 | P2 | `/shop` | 11–12 月 |
| `gift under 20` | 交易 | P2 | `/shop` | $13.37 起 |
| `graduation gift` | 交易 | P2 | `/shop` | 5–6 月 |
| `new job gift` | 交易 | P2 | `/shop` | — |
| `nurses week gift` | 交易 | P2 | `/shop` | 5 月 |
| `secret santa gift` | 交易 | P2 | `/shop` | 12 月 |

### 4.16 K 对比/替代（10）

`vs lunch box`、`vs cooler bag`、`Baggu alternative`。只做客观对比，**广告里不用竞品商标**。

| 关键词 | 意图 | 优先级 | 落点 | 备注 |
| --- | --- | --- | --- | --- |
| `baggu lunch bag alternative` | 比较 | P1 | `/journal/` | 只做客观对比 |
| `insulated lunch bag vs lunch box` | 比较 | P1 | `/journal/` | — |
| `lunch bag vs cooler bag` | 比较 | P1 | `/journal/` | — |
| `hard lunch box vs soft lunch bag` | 比较 | P2 | `/journal/` | — |
| `insulated bag vs cooler` | 比较 | P2 | `/journal/` | — |
| `little else vs baggu` | 比较 | P2 | `/journal/` | 品牌有搜索量后再做 |
| `lunch bag like baggu` | 比较 | P2 | `/journal/` | 不蹭商标做广告 |
| `soft cooler vs lunch bag` | 比较 | P2 | `/journal/` | — |
| `yeti lunch bag alternative` | 比较 | P2 | `/journal/` | — |
| `baggu dupe` | 比较 | 慎 | `/journal/` | 商标/广告风险，只做自然内容 |

### 4.17 L 信息型内容（18）

流量最大、转化最慢的一层。优先做“没冰箱 / 没微波炉 / 12 小时班”这种和产品强相关的题，不做泛食谱。

| 关键词 | 意图 | 优先级 | 落点 | 备注 |
| --- | --- | --- | --- | --- |
| `12 hour shift meal prep` | 信息 | P1 | `/journal/what-to-pack-for-a-12-hour-shift` | — |
| `how long does an insulated lunch bag stay cold` | 信息 | P1 | `/help` | 不写固定小时数 |
| `how to pack a lunch for work` | 信息 | P1 | `/journal/` | — |
| `how to pack a lunch that stays cold` | 信息 | P1 | `/journal/how-to-keep-lunch-cold-without-an-ice-pack` | — |
| `is peva food safe` | 信息 | P1 | `/help` | 只讲材质事实 |
| `no microwave lunch ideas for work` | 信息 | P1 | `/journal/` | 贴合 12h 班场景 |
| `what fits in a 15l lunch bag` | 信息 | P1 | `/sizes` | — |
| `what fits in a 25l lunch bag` | 信息 | P1 | `/sizes` | — |
| `what to pack for a 12 hour shift` | 信息 | P1 | `/journal/what-to-pack-for-a-12-hour-shift` | — |
| `what to pack for lunch at work` | 信息 | P1 | `/journal/` | — |
| `cold lunch ideas for work` | 信息 | P2 | `/journal/` | — |
| `do you need an ice pack in a lunch bag` | 信息 | P2 | `/help` | — |
| `healthy work lunch ideas` | 信息 | P2 | `/journal/` | — |
| `how to pack a lunchbox for work` | 信息 | P2 | `/journal/` | — |
| `how to store a lunch bag` | 信息 | P2 | `/help` | — |
| `lunch ideas for nurses` | 信息 | P2 | `/journal/what-to-pack-for-a-12-hour-shift` | — |
| `lunch ideas for teachers` | 信息 | P2 | `/journal/` | — |
| `meal prep for nurses` | 信息 | P2 | `/journal/what-to-pack-for-a-12-hour-shift` | — |

### 4.18 M 平台词（6）

`TikTok Shop lunch bag` 的 SERP 被平台自己占着，只做支撑词，不做主词；`viral` 类没有证据不写。

| 关键词 | 意图 | 优先级 | 落点 | 备注 |
| --- | --- | --- | --- | --- |
| `tiktok shop lunch bag` | 交易 | P1 | `/tiktok-shop` | — |
| `insulated lunch bag tiktok` | 交易 | P2 | `/tiktok-shop` | — |
| `lunch bag tiktok` | 交易 | P2 | `/tiktok-shop` | — |
| `tiktok lunch bag` | 交易 | P2 | `/tiktok-shop` | — |
| `tiktok made me buy it lunch bag` | 交易 | 慎 | `/tiktok-shop` | 不写未经证实的说法 |
| `viral lunch bag` | 交易 | 慎 | `/tiktok-shop` | 无销量/视频证据不写 |

### 4.19 N 榜单/评测词（10）

`best lunch bag for nurses` 这类榜单词转化高，但内容必须真对比、写清标准；不要编排名。

| 关键词 | 意图 | 优先级 | 落点 | 备注 |
| --- | --- | --- | --- | --- |
| `best insulated lunch bag` | 交易 | P1 | `/journal/` | — |
| `best lunch bag` | 交易 | P1 | `/journal/` | 榜单内容，需真实对比 |
| `best lunch bag for men` | 交易 | P1 | `/journal/` | — |
| `best lunch bag for nurses` | 交易 | P1 | `/journal/best-lunch-bag-for-nurses` | — |
| `best lunch bag for women` | 交易 | P1 | `/journal/` | — |
| `best lunch bag for work` | 交易 | P1 | `/lunch-bag-for-work` | — |
| `best lunch bag for teachers` | 交易 | P2 | `/journal/best-lunch-bag-for-nurses` | — |
| `best lunch bag reddit` | 信息 | P2 | `/journal/` | Reddit 讨论词 |
| `best lunch bag that fits in backpack` | 信息 | P2 | `/journal/` | — |
| `best lunch bag to keep food cold` | 信息 | P2 | `/journal/` | — |

### 4.20 O 下一品类（9）

Yoga / One-pieces 上架前只做词储备，不建页、不进 sitemap。

| 关键词 | 意图 | 优先级 | 落点 | 备注 |
| --- | --- | --- | --- | --- |
| `barre socks` | 交易 | P2 | `/shop` | — |
| `grip socks for pilates` | 交易 | P2 | `/shop` | — |
| `grip socks that don't look like grip socks` | 交易 | P2 | `/shop` | — |
| `little else yoga socks` | 导航 | P2 | `/shop` | — |
| `non slip yoga socks` | 交易 | P2 | `/shop` | — |
| `one piece lounge set` | 交易 | P2 | `/shop` | 占位品，确认后再写 |
| `pilates socks women` | 交易 | P2 | `/shop` | — |
| `yoga socks for women` | 交易 | P2 | `/shop` | — |
| `yoga socks with grips` | 交易 | P2 | `/shop` | 上架后启用 |

## 5. 落点：一个 hub + 六篇 Journal + 七处改造

> 2026-12 已落地的第一部分：`/lunch-bag-for-work` 页面、路由、`WebPage + FAQPage + BreadcrumbList` schema、页脚与 `/lunch-bag` 内链、sitemap、15L / 25L PDP 场景文案、`/sizes` title，以及 SEO 回归测试。Journal 六篇仍待写。

### 5.1 新页面 `/lunch-bag-for-work`（唯一新增的商业页）

为什么只建一个：`lunch bag for work` 是这簇里唯一有足够宽度的主词；护士、教师、工地、司机这些职业词放在同一页的分节里，比 8 个薄页面更安全，也更像品牌会写的东西（薄页面是 doorway page 的高危区）。

| 项 | 内容 |
| --- | --- |
| URL | `/lunch-bag-for-work` |
| Title | `Lunch Bag for Work: 15L & 25L, Leak-Proof \| Little Else` |
| Meta | `A lunch bag for work in 15L and 25L. Leak-proof PEVA lining, wipe-clean inside, removable strap — for the commute, the desk day and the 12-hour shift. From $13.` |
| H1 | `A lunch bag for work — and the shift after it.` |
| H2 | `The commute: 15L, one lunchbox, one bottle.` / `The desk day: a bag that opens flat on the counter.` / `The 12-hour shift: 25L, two containers, an ice pack.` / `Night shift, day shift, double shift.` / `If your job is a list: nurses, teachers, site crews, drivers.` / `What it does not do.` |
| 内链 | `/shop/lunch-bag-15l`、`/shop/lunch-bag-25l`、`/sizes`、`/help`、`/lunch-bag` |
| Schema | `WebPage` + `FAQPage` + `BreadcrumbList`；不要重复 `Product` |

FAQ 八问（直接吃长尾）：

1. `What size lunch bag do I need for a 12-hour shift?` → 25L，两个饭盒 + 1L 水瓶 + 冰袋。
2. `Will the 15L fit a lunchbox and a 1L bottle?` → 15L 侧袋是 500ml，1L 放 25L；不要含糊。
3. `Is it leak-proof enough for a commute?` → 内衬防漏；仍建议盖紧容器，别横放汤。
4. `Can I put it in the office fridge?` → 可以，先擦干外袋。
5. `How do I clean it at work?` → 湿布 + 温和皂，撑开阴干。
6. `Does it keep food cold all day?` → 只写“减缓温度变化”，条件写全（起始温度、装满程度、冰袋）。
7. `Will it fit in a work tote or backpack?` → 给 30×22×23 / 35×28×28 cm，让用户自己量。
8. `Is it machine washable?` → 明确 no。

### 5.2 Journal 六篇（90 天内）

| 优先级 | slug | 主词 | 次词 | 内链 | 作用 |
| --- | --- | --- | --- | --- | --- |
| 1 | `/journal/best-lunch-bag-for-nurses` | `best lunch bag for nurses` | `lunch bag for 12 hour shift`、`nurse lunch bag` | hub、25L | 职业场景入口，转化最高 |
| 2 | `/journal/what-to-pack-for-a-12-hour-shift` | `12 hour shift meal prep` | `what to pack for a 12 hour shift`、`no microwave lunch ideas` | 25L、`/sizes` | 内容 + 转化 |
| 3 | `/journal/how-to-keep-lunch-cold-without-an-ice-pack` | `how to keep lunch cold without ice pack` | `how long does food stay cold`、`ice pack` | `/help`、`/lunch-bag` | 信息流量最大 |
| 4 | `/journal/15l-vs-25l-which-lunch-bag-size` | `15l vs 25l lunch bag` | `what fits in a 15l lunch bag`、`dimensions` | `/sizes`、两个 SKU | 比较 → 转化 |
| 5 | `/journal/lunch-bag-for-the-gym-and-office` | `lunch bag for gym` | `gym to office`、`pilates` | `/lunch-bag` | 新场景，内容轻 |
| 6 | `/journal/how-to-clean-a-peva-lunch-bag` | `how to clean peva lining` | `lunch bag smell`、`mold in lunch bag` | `/help` | 长尾 + 信任 |

写法约束：每篇 800–1,200 词、1 个主词、真实结构（不用“10 款最佳”凑数）、结尾回链 hub 或 SKU；不要为了内链硬塞锚文本。

### 5.3 现有页面改造（不用新建页）

| 页面 | 改什么 | 吃哪些词 |
| --- | --- | --- |
| `/lunch-bag` | 新增 H2 `Where it goes`（commute / desk / shift / picnic 四段各 2 句）；FAQ 补 4 问（12h 班、护士、通勤防漏、健身） | `commuter lunch bag`、`desk lunch`、`12 hour shift` |
| `/shop/lunch-bag-25l` | 副标题 `For the long day.` → 正文出现 `12-hour shift`、`two lunchboxes`、`1L bottle`；`bestFor` 加 `night shifts`、`site days` | `25l lunch bag`、`large insulated lunch bag` |
| `/shop/lunch-bag-15l` | 文案保留 `commute`，补 `desk day`、`school run`；图片 alt 带场景 | `15l lunch bag`、`commuter lunch bag` |
| `/sizes` | Title 改 `15L vs 25L Lunch Bag: Which Size for Work, Gym and Travel`；表格加一列“适合谁 / 装什么” | `15l vs 25l lunch bag`、`what fits` |
| `/help` | Title 改 `Lunch Bag Care: Cleaning PEVA, Smells, Ice Packs`；补机洗 / 冷冻 / 异味 3 个 FAQ | `how to clean peva`、`lunch bag smell` |
| `/shop` | collection 首句加 `For the commute, the desk, the shift.`；卡片副标题场景化 | `lunch bag for work`、`gift` |
| `/little-else` | 只补一句场景定位，不堆词 | 品牌实体 |

### 5.4 产品命名（建议尽早定）

现在两个 SKU 都叫 `The Lunch Bag`，只有容量区分。建议：

- 15L → **The Everyday Lunch Bag**（接现有 `The everyday size.`）
- 25L → **The Long Day Lunch Bag**（接现有 `For the long day.`）

好处：`little else everyday lunch bag`、`little else long day lunch bag` 才能作为产品名被搜；Baggu 的 `crescent bag` / `bowler bag` 就是这样被搜的。成本：title、H1、商品名、TikTok listing 四处同步改，一次性工作。

### 5.5 不要做什么

- **不要给每个职业建一个页面。** 8 个 80% 重复的页面，容易被判定为 doorway，反噬主站。
- **不要碰儿童词。** `lunch bag for school`、`kids lunch box` 流量大，但你不是儿童产品，接了也转不动。
- **不要写 `viral` / `TikTok made me buy it`。** 没有销量和视频证据，属于虚假宣称。
- **不要把 `cup holder` 写进标题。** 侧袋是网袋，不是杯架；`Stanley 40oz` 未实测前不写。
- **不要在一个页面塞三个主词。** 一个页面一个主词，其余进 H2 / FAQ / alt。

## 6. 90 天排期

| 时间 | 动作 | 产出 |
| --- | --- | --- |
| 第 1–2 周 | 回填 CSV 的搜索量 / KD；GSC 看现有 query；定产品命名 | 词表 v2 + 命名决定 |
| 第 3–4 周 | 上线 `/lunch-bag-for-work`；改 `/sizes` title；25L / 15L 文案加场景 | 1 个 hub + 3 处改造 |
| 第 5–8 周 | Journal 第 1–3 篇（护士 / 12h 班 / 保冷）；`/help` 补 FAQ | 3 篇 + 帮助页 |
| 第 9–12 周 | Journal 第 4–6 篇（尺寸 / 健身 / 清洁）；礼物季内容排期 | 3 篇 + 季节页 |

## 7. 怎么验证、怎么取舍

1. **Semrush 回填**：把 CSV 丢进 Keyword Magic / Keyword Overview，按 US、月搜索量 ≥ 100、KD ≤ 25 过滤；把 `月搜索量` 和 `KD` 两列填上，再按 `搜索量 ÷ KD` 排序。
2. **GSC 反推**：上线 4 周后看 Query 报告，有曝光没点击的词，优先改 title / 首段，而不是加新页。
3. **SERP 验证**：搜一次目标词，如果首页是 Reddit / Quora / 论坛，说明内容薄，Journal 有机会；如果全是 Amazon / Walmart，别硬打，转长尾。
4. **建页门槛**：至少 3 个验证过的词 + 1 个只有你能写的角度（真实结构、真实容量、真实清洁方式），才建页。
5. **KPI 别看词数**：看非品牌自然点击、`/shop` 出站到 TikTok Shop 的点击、品牌词搜索量（GSC + TikTok 搜索建议）。

## 8. 事实边界（写之前先看）

| 不能写的词 / 说法 | 原因 | 可以怎么写 |
| --- | --- | --- |
| `keeps cold for 12 hours` | 没有测试数据 | `slows the change in temperature`，并写清起始温度、装载量、冰袋 |
| `cup holder` | 侧袋是网袋，未确认能放杯 | `side mesh pocket for a 500ml / 1L bottle` |
| `machine washable` | 不可机洗 | `wipe clean, hand wash only, air dry` |
| `BPA free` / `food-grade certified` / `PFAS free` | 无检测或认证文件 | 只写 `PEVA lining`，不延伸 |
| `fits Stanley 40oz` | 未实测 | 给内径和容量，让用户自己判断 |
| `viral` / `TikTok made me buy it` | 无销量/视频证据 | 写场景和使用方式 |
| `best` | 主观且易被质疑 | 只做真对比，写清评选标准，不用 `#1` |
| `Baggu dupe` | 商标与广告合规风险 | 自然内容写 `alternative`，广告不用竞品词 |
| `kid-friendly` | 非儿童产品 | 写 `adult lunch bag` |

## 9. 文件说明

- 本文：`docs/keyword-expansion.md`
- 词表：`docs/keywords-little-else.csv`（284 行，UTF-8 BOM，Excel 直接打开；含 `月搜索量` / `KD` 两列空位）；v2 重排 284 行见 `docs/keywords-v2.csv`；v3 增补后 401 行见 `docs/keywords-v3.csv`
- 旧版分层与页面映射：`docs/seo-keywords.md`（本文不替代它，只做扩展）

## 附：自动补全里捞到、但暂不主推的候选

这些是真实查询，但意图偏儿童、偏其他品类、或需要实测，先不进主表：

| 候选词 | 暂不主推的原因 |
| --- | --- |
| `lunch bag for kids` | 儿童意图，产品不匹配 |
| `lunch box for toddlers` | 同上 |
| `lunch bag for school kids` | 同上 |
| `best lunch box for 12 hour shift` | 硬盒意图，可做对比内容 |
| `electric lunch box for truck drivers` | 加热饭盒，非本产品 |
| `heated lunch box for construction workers` | 同上 |
| `lunch bag that warms up food` | 同上 |
| `lunch bag that attaches to backpack` | 无挂扣结构，不写 |
| `lunch bag that fits omiebox` | 儿童便当盒 |
| `lunch bag that fits planetbox rover` | 同上 |
| `lunch bag for breastfeeding moms` | 吸奶场景，非本产品 |
| `lunch box for diabetics` | 保温/冷藏医疗需求，需谨慎 |
| `lunch bag for firefighters` | 职业词，可后续加 |
| `lunch bag for paramedics` | 同上 |
| `lunch bag for delivery drivers` | 同上 |
| `lunch bag for electricians` | 同上 |
| `lunch bag for mechanics` | 同上 |
| `lunch bag for farmers` | 同上 |
| `lunch bag for flight crew` | 同上 |
| `lunch box for hospital workers` | 同上 |
| `lunch bag for nursing students` | 同上 |
| `lunch bag for 24 hour shift` | 同上 |
| `lunch bag for work small` | 尺寸词，可并入 hub |
| `lunch bag for work insulated` | 功能词，可并入 hub |
| `insulated lunch bag for commuters` | 可并入 hub |
| `lunch bag that fits in backpack` | 结构词，需实测 |
| `lunch bag that holds stanley cup for adults` | 需实测 |
| `lunch bag with ice pack compartment for adults` | 结构未确认 |
| `lunch bag with side pocket for water bottle` | 已有侧袋，可写 |
| `lunch bag with pockets for ice packs` | 可写 |
| `aesthetic lunch bag for work` | 可并入 hub |
| `cute lunch bag with shoulder strap` | 可写 |
| `minimalist lunch bag women` | 可写 |
| `lunch bag gift for her` | 可做礼物内容 |
| `lunch bag gift for him` | 可做礼物内容 |
| `practical gift for coworkers` | 可做礼物内容 |
| `lunch bag brands` | 品牌发现词，适合 Journal |
| `cute lunch bag brands` | 同上 |
| `best lunch bag reddit` | 论坛词，可做真实测评内容 |
| `lunch bag for zoo` | 太窄，观察 |
