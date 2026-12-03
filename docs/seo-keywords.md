# SEO 关键词地图 — Little Else 午餐包

> 范围：站内 `/lunch-bag`（品类落地页）与 `/little-else`（品牌落地页）。
> 真实商品事实（取自品牌 TikTok Shop 商品页）：**15L / 25L、Black / Grey / Navy 三色、防漏 PEVA 内衬、Oxford 布、可拆可调肩带、前袋 + 网袋，$13.37–$16.99**。
> 市场语言：美国英语（TikTok Shop US 为主要成交场）。

## 0. 结论先行

1. **品牌词和品类词分开打，不要挤在同一页。** 品牌页收 `little else` 相关导航词，午餐包页收 `insulated lunch bag` 相关商业词；两页互相内链，避免自己抢自己的排名。
2. **品类主词是 `insulated lunch bag`，靠四个限定词切走长尾**：容量（15L / 25L）、材质（PEVA / Oxford）、卖点（leak-proof）、结构（removable strap / pockets）。
3. **品牌词搜索量很小，但必须占位。** 它的价值不是流量，是让从 TikTok 过来的用户搜 `little else` 时看到一致的品牌实体（Organization schema + 统一命名 + 店铺外链），而不是竞品或空白 SERP。
4. **只写商品页已经确认的参数**：防漏 PEVA 内衬、15L/25L、三色、可拆肩带、口袋。固定保温小时数、认证、评价仍未确认，不写。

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

> 竞品普遍把 `leakproof`、`cup holder`、`6–12 小时保温` 写进标题。`leakproof` 现在有商品页依据，可以用；`cup holder`（侧袋可放杯）和固定保温小时数仍未确认，不跟写。

## 2. 页面 → 关键词映射（当前实现）

| 页面 | 主词 | 支撑词 | Title（已上线） |
| --- | --- | --- | --- |
| `/lunch-bag` | insulated lunch bag | 15L / 25L、leak-proof、PEVA、removable strap、pockets | `Leak-Proof Insulated Lunch Bag, 15L & 25L \| Little Else` |
| `/little-else` | little else | little else lunch bag、品牌实体 | `Little Else \| Insulated Lunch Bags, 15L & 25L` |
| `/shop` | insulated lunch bag | 15L / 25L、3 colours | `Shop Insulated Lunch Bags, 15L & 25L — Little Else` |
| `/shop/lunch-bag-15l` | 15L insulated lunch bag | PEVA、strap、pockets | `15L Insulated Lunch Bag \| Little Else` |
| `/shop/lunch-bag-25l` | 25L insulated lunch bag | large、packing for two | `25L Insulated Lunch Bag \| Little Else` |
| `/sizes` | 15L vs 25L lunch bag | capacity、what fits | `15L vs 25L Lunch Bag: Size Guide — Little Else` |
| `/help` | PEVA lining care | food safety、insulation limits | `Help & policies — Little Else` |

**Meta description（当前）**

- `/lunch-bag`：`Leak-proof insulated lunch bags in 15L and 25L: PEVA lining, removable shoulder strap, front and mesh pockets. Three colours. From $13.`
- `/little-else`：`Little Else is an accessories label for the hours in between. The first object is an insulated lunch bag in 15L and 25L, with a leak-proof PEVA lining, in three colours.`

## 3. 已落地的改动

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
- 锚文本不要全是 `click here`：用 `15L and 25L insulated lunch bags`、`PEVA lining care`、`compare 15L and 25L`。

## 5. 站外与 30 / 60 / 90 天

**30 天**

- Google Search Console 提交 `sitemap.xml`，观察 `/lunch-bag` 的 query 里是否出现 `15l`、`peva`、`strap`。
- TikTok 商品标题与站内 title 用同一套词，例如：`Leak-Proof Insulated Lunch Bag 15L, PEVA Lined, Removable Strap & Pockets — Little Else`。
- TikTok 主页/店铺简介放站点链接，锚文本用品牌词，建立 `little else` 实体。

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
| 固定保温时长 | 未确认 | 不写 `keeps warm for X hours` |
| 侧袋是否算杯架 | 未确认 | 不写 `cup holder` |
| 高清商品图（≥1500px） | 目前只有 800×800 原图 | 首页/Story 全幅图仍是旧概念图，需换高清实拍 |
| 保温时长 | 未写 | 是否可加 `keeps cold for X hours` |
| 是否 leakproof | 写为“water-resistant, not leakproof” | 若确认可改，能吃到 `leakproof lunch bag` 流量 |
| 是否有杯架/更多口袋 | 写为 front pocket + bottle pocket | `cup holder` 类长尾 |
