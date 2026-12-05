# SEO 关键词地图 — Little Else 午餐包

> 上层结构（五层分类 / 一个意图一个 owner / title1 / title2 / 逐页 Copy Deck）见 `docs/seo-content-structure.md`；完整词表见 `docs/keywords-v3.csv`（401 条；v2 基线 284 条保留在 `docs/keywords-v2.csv`）。

> 范围：站内 `/lunch-bag`（品类落地页）、`/little-else`（品牌落地页）与 `/tiktok-shop`（TikTok Shop 购买落地页）。
> 真实商品事实（取自品牌 TikTok Shop 商品页）：**15L / 25L、Black / Grey / Navy 三色、防漏 PEVA 内衬、Oxford 布、可拆可调肩带、前袋 + 网袋，$13.37–$16.99**。
> 市场语言：美国英语（TikTok Shop US 为主要成交场）。

## 0. 结论先行

1. **品牌词和品类词分开打，不要挤在同一页。** 品牌页收 `little else` 相关导航词，午餐包页收 `insulated lunch bag` 相关商业词；两页互相内链，避免自己抢自己的排名。
2. **品类主词是 `insulated lunch bag`，按四个购买决策切长尾**：保温（cold / warm）、容量（15L / 25L）、耐用（Oxford / structured base）、易清洗（wipe clean / PEVA），再叠材质（PEVA / Oxford）与结构（removable strap / pockets）。
3. **品牌词搜索量很小，但必须占位。** 它的价值不是流量，是让从 TikTok 过来的用户搜 `little else` 时看到一致的品牌实体（Organization schema + 统一命名 + 店铺外链），而不是竞品或空白 SERP。
4. **只写商品页已经确认的参数**：防漏 PEVA 内衬、15L/25L、三色、可拆肩带、口袋。固定保温小时数、耐磨测试、保修年限、认证、评价仍未确认，不写；保温与耐用只讲结构原理和使用方法，不编数字。

## 1. 关键词分层

### 1.1 品牌簇（导航 / 实体）

| 关键词 | 意图 | 落点 | 用法 |
| --- | --- | --- | --- |
| `little else` | 导航 | `/little-else`、全站 | title 开头、Organization.name、页脚 |
| `little else lunch bag` | 品牌 + 品类 | `/little-else` → `/lunch-bag` | H1 段落、内链锚文本 |
| `little else insulated lunch bag` | 品牌 + 品类 | `/lunch-bag`、商品页 | H1、FAQ、alt |
| `little else official` / `little else brand` | 导航 | `/little-else` | 正文 1 次，不堆 |
| `the little else is the point` | 品牌语 | `/little-else`、`/story` | slogan 字段、FAQ 一问 |

写法统一：`Little Else`（正文）、`little else`（字标/alternateName）。不要出现 `LittleElse`、`Little-Else` 混写。

### 1.2 品类簇（商业 / 信息）

**主词（head）**

- `insulated lunch bag`

**容量限定（最高优先级，直接对应 SKU）**

- `15l insulated lunch bag` / `15 litre insulated lunch bag`
- `25l insulated lunch bag` / `large insulated lunch bag`
- `15l vs 25l lunch bag`（对比型长尾，落在 `/sizes`）

**材质 / 结构限定（差异化）**

- `leak-proof insulated lunch bag` / `leakproof lunch bag`（商品页标题已确认）
- `PEVA lined lunch bag` / `PEVA lunch bag` / `insulated lunch bag with PEVA lining`
- `waterproof lunch bag`（商品 spec 标注 Waterproof）
- `insulated lunch bag with adjustable strap` / `lunch bag with shoulder strap`
- `lunch bag with pockets` / `lunch bag with bottle pocket`
- `quilted insulated lunch bag`（与现有商品图一致才保留）
- `wipe clean lunch bag`（比 `leakproof` 安全）

**场景 / 人群**

- `lunch bag for work` / `adult lunch bag` / `commuter lunch bag`
- `lunch bag for women` / `lunch bag for men`
- `picnic lunch bag` / `cooler bag for lunch` / `meal prep lunch bag`

**问题型长尾（FAQ / Journal）**

- `what fits in a 15l lunch bag`
- `how many litres should a lunch bag be`
- `is PEVA lining safe for food`
- `how to clean a PEVA lunch bag`
- `can you put an ice pack in a lunch bag`
- `does an insulated lunch bag keep food cold all day`（回答要保守）

### 1.3 四类卖点关键词（本轮新增）

用户买午餐包时实际在比较的四件事，分别对应 `/lunch-bag` 的一个 H2、FAQ 和 schema `additionalProperty`：

| 卖点 | 目标搜索词 | 页面落点 | 事实边界 |
| --- | --- | --- | --- |
| 保温 | `insulated lunch bag keep food cold`、`how long does an insulated lunch bag stay cold`、`warm lunch bag`、`hot food lunch bag` | H2 `How an insulated lunch bag keeps food cold — or warm.`；FAQ 3 条；`Insulation` 属性 | 只说“减缓温度变化”；不写固定小时数，不建议长时间存放熟食 |
| 容量 | `15l lunch bag`、`25l lunch bag`、`how many litres should a lunch bag be`、`what fits in a 15l lunch bag` | H2 `15L or 25L: which lunch bag capacity do you need?` + `What fits in a 15L or 25L lunch bag?`；容量表；FAQ 4 条 | 只写 15L / 25L、尺寸、装载清单 |
| 耐用 | `durable lunch bag`、`lunch bag that lasts`、`oxford lunch bag` | H2 `Is the lunch bag durable enough for every day?`；材质表；FAQ 1 条；`Durability` 属性 | 只讲 Oxford 布、结构底座、宽拉链、PEVA 内衬；不写耐磨等级、保修 |
| 易清洗 | `wipe clean lunch bag`、`how to clean an insulated lunch bag`、`how to clean peva lining`、`lunch bag smell`、`can you wash a lunch bag` | H2 `How to clean an insulated lunch bag.` + 四步清洁；FAQ 3 条；`Cleaning` 属性 | 只写湿布 + 温和皂、手洗、阴干；明确不可机洗 / 漂白 / 烘干 |

> 保温与耐用是本轮最容易“写过头”的两类词。页面用“结构 + 使用方法”回答，比抄竞品的 `keeps cold 12 hours` 更安全，也更符合品牌语气。

> 竞品普遍把 `leakproof`、`cup holder`、`6–12 小时保温` 写进标题。`leakproof` 现在有商品页依据，可以用；`cup holder`（侧袋可放杯）和固定保温小时数仍未确认，不跟写。

## 2. 页面 → 关键词映射（当前实现）

| 页面 | 主词 | 支撑词 | Title（已上线） |
| --- | --- | --- | --- |
| `/lunch-bag` | insulated lunch bag | 保温、15L / 25L、durable、wipe clean、leak-proof、PEVA | `Insulated Lunch Bag 15L & 25L \| Leak-Proof, Wipe-Clean` |
| `/lunch-bag-for-work` | lunch bag for work | commute、desk day、12-hour shift、night shift、nurse、teacher、construction | `Lunch Bag for Work: 15L & 25L, Leak-Proof \| Little Else` |
| `/little-else` | little else | little else lunch bag、品牌实体 | `Little Else \| Insulated Lunch Bags, 15L & 25L` |
| `/shop` | lunch bag collection | 15L / 25L、3 colours、shop lunch bags | `Shop Lunch Bags — 15L & 25L \| Little Else` |
| `/shop/lunch-bag-15l` | 15L insulated lunch bag | PEVA、strap、pockets | `15L Insulated Lunch Bag — Leak-Proof PEVA \| Little Else` |
| `/shop/lunch-bag-25l` | 25L insulated lunch bag | large、packing for two | `25L Insulated Lunch Bag — Large, Leak-Proof \| Little Else` |
| `/sizes` | 15L vs 25L lunch bag | capacity、what fits、dimensions | `15L vs 25L Lunch Bag: Which Size? — Little Else` |
| `/help` | how to clean insulated lunch bag | PEVA care、smell、machine wash、ice pack | `Lunch Bag Care: Cleaning, Smells, Ice Packs — Little Else` |
| `/tiktok-shop` | little else tiktok shop | TikTok Shop lunch bag、US、15L / 25L | `Little Else TikTok Shop \| Insulated Lunch Bag 15L & 25L` |

**Meta description（当前）**

- `/lunch-bag`：`Insulated lunch bags in 15L and 25L: leak-proof PEVA lining, wipe-clean inside, structured base, removable strap. Cold or warm on the commute. From $13.`
- `/little-else`：`Little Else is an accessories label for the hours in between. The first object is an insulated lunch bag in 15L and 25L, with a leak-proof PEVA lining, in three colours.`

## 3. 已落地的改动

**本轮（2026-12-05，内容结构 v2 + 关键词 v3）**

- `/lunch-bag`、`/shop`、`/sizes`、`/help` 与两个 PDP 的 title / H1 / meta description 按 `docs/seo-content-structure.md` §4 落地；`/lunch-bag` H1 改为 `The insulated lunch bag, in 15L and 25L.`，`/sizes` H1 改为 `15L or 25L: which lunch bag size do you need?`。
- PDP 补 `Product`（3 个颜色 Offer）+ `BreadcrumbList`；未知路由渲染 404 并输出 `noindex,follow`；sitemap 加 `lastmod`；尺寸表、品牌页 CTA、首页 CTA 改为真实 `<a href>`。
- 关键词从 284 扩到 401（v3 +117），完整表 `docs/keywords-v3.csv`；新增颜色、容量、结构、职业、清洁、礼物、对比、下一品类等长尾。

**上一轮（保温 / 容量 / 耐用 / 易清洗）**

- `shared/seo.ts`：`/lunch-bag` title 改为 `Insulated Lunch Bag 15L & 25L | Cold, Wipe-Clean, Durable`；description 补 `wipe-clean`、`structured base`、`cold or warm`；FAQ 新增 6 问（冷藏时长、热食保温、升数选择、耐用、机洗、异味）；Product schema 增加 `additionalProperty`（Capacity / Insulation / Cleaning / Durability），`offers.itemCondition` 与 variant Dimensions。
- `src/components/LunchBagSeoPage.tsx`：按四类卖点重排为 `Insulation`、`Capacity`、`What fits`、`Durability`、`Cleaning` 五段；保温写“减缓温度变化 + 冰袋 / 热袋用法”，耐用写 Oxford、结构底座、宽拉链、PEVA，清洁写四步法与不可机洗；图片 alt 补 `wipe-clean`、`commute` 等场景词。
- `src/components/LunchBagSeoPage.tsx`：内链从 `<button onClick>` 改为真实 `<a href>`（`/sizes`、`/help`、`/shop`、`/shop/lunch-bag-15l`、`/shop/lunch-bag-25l`），普通点击仍走 History API，爬虫可抓取并用锚文本传递权重。
- `docs/seo-keywords.md`：新增 1.3 四类卖点关键词表，标出事实边界。

**TikTok Shop 页（`/tiktok-shop`）**

- 新增独立落地页：官方店入口、15L / 25L listing、How to buy、站内与 TikTok Shop 分工、Find us、8 条 FAQ；`WebPage + ItemList + FAQPage + BreadcrumbList`。
- 关键词主词定为 `Little Else TikTok Shop`，`TikTok Shop lunch bag` / `insulated lunch bag TikTok Shop` 只作 H2 与 FAQ 的支撑词，避免和 TikTok 官方类目页、`/lunch-bag` 自噬。
- 内链：`/lunch-bag` CTA、页脚、sitemap 均指向 `/tiktok-shop`；页面内链为真实 `<a href>`。
- `shared/seo.ts`：品牌 Organization 增加 `sameAs` 指向 TikTok Shop 店铺，加强品牌实体关联。

**前一轮**

- `shared/seo.ts`：两页 title / description / FAQ / JSON-LD 全部改写；Product schema 改为 15L、25L 两个 variant，补 `material`、`additionalProperty: Capacity`、`itemCondition`。
- `src/components/LunchBagSeoPage.tsx`：H1 改为 `The Little Else insulated lunch bag, in 15L and 25L.`；新增 `Why a PEVA lining?` H2；尺寸/材质/装载/FAQ 文案围绕 15L、25L、PEVA、strap、pockets 重写；图片 alt 带上容量与材质词。
- `src/components/BrandSeoPage.tsx`：品牌 H1 保留，正文补 `insulated lunch bag in 15L and 25L`、PEVA、3 色；内链锚文本带品类词。
- `src/App.tsx`：商品页 title 改为 `15L / 25L Insulated Lunch Bag | Little Else`；首页、选购页、尺寸页 description 同步。
- `public/sitemap.xml`：sitemap 补 `/shop/lunch-bag-15l`、`/shop/lunch-bag-25l`。
- `shared/catalog.ts`：商品数据改为 15L / 25L + Black / Grey / Navy + PEVA / 可拆肩带 / 口袋；价格改为按 SKU 的真实区间（$13.37–$16.99）。
- `public/images/real/`：商品图换成 TikTok Shop 实拍原图，主图随颜色切换（Black / Grey / Navy）；细节图为 Grey。
- `src/components/ProductImage.tsx`：去掉三色拼图裁切，改为按颜色 + 视图读取真实照片。

## 4. 写作与埋词规则

- 每页 **1 个主词**：出现在 title 前 60 字符、H1、首段前 100 词、至少 1 个 H2、至少 1 个图片 alt。
- 品牌词每页 2–4 次即可；品类词自然出现，密度约 1–2%，不要为了密度牺牲可读性。
- 容量写法统一 `15L` / `25L`（正文可写 `15 litres`），材质统一大写 `PEVA`。
- 颜色写法统一 `Black`、`Grey`、`Navy`（美式拼写 Grey，跟商品页一致）。
- `leak-proof` 可以用（商品页标题与 spec 已写）；`keeps warm for 12 hours`、`food-grade certified` 不写。
- 保温统一写 `slows the change in temperature` / `helps keep lunch cold or warm`，必须同时给出“起始温度、装满程度、冰袋 / 热袋”的条件；不写固定小时数。
- 耐用只写结构和材料（Oxford 布、structured base、wide zip、PEVA 内衬），不写 `abrasion rating`、`lifetime warranty`、`tested to X cycles`。
- 清洁统一写“湿布 + 温和皂 → 必要时手洗 → 撑开阴干”，并明确 `do not machine wash, bleach or tumble dry`。
- 锚文本不要全是 `click here`：用 `15L and 25L insulated lunch bags`、`PEVA lining care`、`compare 15L and 25L`、`how to clean an insulated lunch bag`。

## 5. 站外与 30 / 60 / 90 天

**30 天**

- Google Search Console 提交 `sitemap.xml`，观察 `/lunch-bag` 的 query 里是否出现 `15l`、`peva`、`cold`、`wipe clean`、`durable`。
- TikTok 商品标题与站内 title 用同一套词，例如：`Insulated Lunch Bag 15L & 25L — Cold, Wipe-Clean, Durable — Little Else`。
- TikTok 主页/店铺简介放站点链接，锚文本用品牌词，建立 `little else` 实体；站内页脚、`/tiktok-shop`、`/lunch-bag`、`/little-else` 出站到 `@littleelse.official`，形成双向关联。

**60 天**

- 补两篇 Journal：`15L vs 25L: which lunch bag size`、`What a PEVA lining actually does`，内链回 `/lunch-bag`。
- 给 `/sizes` 换 title，直接吃 `15L vs 25L lunch bag`。
- 收集真实评价/买家秀后再上 Review schema，不要先造假。

**90 天**

- 看 GSC 里 `insulated lunch bag` 的排名位置，决定是否加 `/insulated-lunch-bag` 专题页（与 `/lunch-bag` 二选一，避免关键词自噬）。
- 用 TikTok 短视频标题/字幕覆盖 `15L lunch bag`、`PEVA lining`、`commuter lunch bag` 等同词，形成站外同主题信号。

## 6. 需要你确认的数据

| 项目 | 当前状态 | 影响 |
| --- | --- | --- |
| 颜色名称 | 已确认：Black / Grey / Navy | 已完成 |
| 15L / 25L 尺寸 | 已确认：30×22×23 / 35×28×28 cm | 已完成；重量仍未公布，页面不写 |
| 价格 | 已确认：$13.37–$16.99（按 SKU） | 已完成；站内按 variant 显示 |
| 固定保温时长 | 未确认 | 不写 `keeps warm for X hours`；FAQ 回答“取决于起始温度、装载量、环境与冰袋” |
| 侧袋是否算杯架 | 未确认 | 不写 `cup holder` |
| 耐磨测试 / 保修年限 | 未确认 | 不写 `abrasion rating`、`lifetime warranty`；耐用只讲结构 |
| 是否可机洗 | 已确认不可：湿布 + 温和皂、手洗、阴干 | 页面与 FAQ 明确 `no machine wash` |
| 高清商品图（≥1500px） | 目前只有 800×800 原图 | 首页/Story 全幅图仍是旧概念图，需换高清实拍 |
| 是否 leakproof | 已按商品页写 leak-proof | 已吃 `leakproof lunch bag` 流量 |
| 是否有杯架/更多口袋 | 写为 front pocket + bottle pocket | `cup holder` 类长尾 |

## 7. TikTok Shop 落地页（`/tiktok-shop`）

### 7.1 关键词：为什么是 `Little Else TikTok Shop`

**主词：`Little Else TikTok Shop`**（品牌 + 平台，导航 / 交易意图）
**次词：**`Little Else lunch bag TikTok Shop`、`TikTok Shop lunch bag`、`insulated lunch bag TikTok Shop`、`Little Else official TikTok Shop`
**补充：**`buy Little Else lunch bag`、`Little Else lunch bag US`

官方账号 `@littleelse.official` 作为品牌实体的一部分：页脚、`/tiktok-shop`、`/lunch-bag`、`/little-else` 都出站到它；Organization schema 的 `sameAs` 同时收 TikTok Shop 店铺和这个账号。

不把 `TikTok Shop lunch bag` 当 H1 / title 主词，也不做 `viral lunch bag`、`TikTok made me buy it lunch bag`：

- `TikTok Shop lunch bag` 的 SERP 被 TikTok 官方类目页（`shop.tiktok.com/us/k/lunch-bags`）和大量 listing 占据，独立站正面打没有胜算；把它放在 H2 / FAQ / 正文里接平台限定长尾即可。
- `viral lunch bag` 是内容趋势词，需要真实短视频和销量证据；目前没有，写“viral”属于虚假宣称。
- 品牌词搜索量小，但从 TikTok 视频、主页或达人视频过来的人会搜它，转化最高，也能防止竞品截流。
- 这一页不是第二个午餐包品类页，而是“在美国怎么通过 TikTok Shop 买到”的落地页，避免和 `/lunch-bag` 自噬。

### 7.2 页面结构

| 区块 | 作用 | 关键词落点 |
| --- | --- | --- |
| Hero | 官方店入口 + 美国市场说明 | `Little Else on TikTok Shop`、US、15L / 25L |
| The listing | 两个 size 的商品卡 + Buy | `TikTok Shop lunch bag`、15L / 25L、PEVA |
| How it works | 打开店铺 → 选 size → 在 TikTok 内结账 | `how to buy on TikTok Shop` |
| Here and there | 站内 lookbook 与 TikTok Shop 成交的分工 | `Little Else official TikTok Shop` |
| Find us | 在 TikTok Shop 搜 `Little Else` 的路径 | `find Little Else on TikTok Shop` |
| FAQ | 官方店、美国配送、价格、退货、尺码 | 8 条问题型长尾 |

### 7.3 Title / description

- Title：`Little Else TikTok Shop | Insulated Lunch Bag 15L & 25L`
- Description：`Shop Little Else on TikTok Shop in the US. The insulated lunch bag comes in 15L and 25L, Black, Grey and Navy. Payment and delivery stay inside TikTok.`
- Schema：WebPage + ItemList + FAQPage + BreadcrumbList；品牌页 Organization 补 `sameAs` 指向 TikTok Shop 店铺。

### 7.4 事实边界

- 不写具体配送天数、免邮门槛、优惠券或“TikTok 官方保证”，这些以 listing 和 checkout 为准。
- 价格写“以 TikTok Shop checkout 为准”，站内 from-price 只作参考。
- 退货写“按 TikTok Shop 退货政策”，不承诺站内处理。
- 不写 `viral`、`TikTok made me buy it`，除非之后有真实短视频 / 销量数据。
- 美国市场：链接指向 `/us/store/`，文案写 US store；不扩写成“全球配送”。

### 7.5 TikTok Shop 站内搜索（与 Google SEO 分开）

TikTok Shop 的搜索是**站内搜索**，主要看 listing 的标题、属性、销量、评价和履约，不看这个网页。网页负责 Google 上的品牌词和“TikTok Shop lunch bag”类长尾；TikTok 站内负责类目词。

建议把 listing 标题前置成：

`Insulated Lunch Bag 15L & 25L — Leak-Proof PEVA Lining, Wipe Clean, Removable Strap, Black Grey Navy`

属性尽量填全：容量 15L / 25L、材质 Oxford / PEVA、特性 leak-proof / wipe clean、场景 commuter / work / picnic。不要为了覆盖 `viral` 在标题里写没有依据的词。

---

> 扩展词库（284 词，按品牌 / 品类 / 容量 / 材质 / 场景 / 人群 / 痛点 / 容器 / 礼物 / 对比分簇）与场景页计划见 `docs/keyword-expansion.md`。
