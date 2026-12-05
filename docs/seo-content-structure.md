# SEO 内容结构 v2 — Little Else

> 范围：`littleelse.club`，美国英语，午餐包 15L / 25L × Black / Grey / Navy。
> 目的：把 401 条关键词（v2 284 + v3 117）整理成“**一个词 → 一个页面 → 一个句子槽位**”，并给出 title1（H1）、title2（H2）与句子内容的写法。
> 关系：本文是 `docs/seo-keywords.md` 与 `docs/keyword-expansion.md` 的上层结构文档。词表仍以那两份 + `docs/keywords-little-else.csv` 为准；本文负责“怎么分、放哪、怎么写”。
> 事实边界沿用旧文档：PEVA 防漏内衬、Oxford 布、可拆可调肩带、前袋 + 侧网袋、15L / 25L、三色、$13.37 起；不写固定保温小时数、不写 cup holder、不写 BPA / food-grade 认证、不写 viral。

---

## 0. 先说结论

1. **词够了，结构不够。** 401 条词已经有 15 个簇，但缺“一个词对应一个页面、一个句子槽位”的映射，结果同一批词在 `<title>`、H1、H2 之间来回搬。
2. **真正要补的是 3 类页面，不是更多词**：SKU 页缺 `Product` schema、`/sizes` 与 `/help` 的 title1 没有主词、Journal 只有 3 篇品牌随笔，没有一篇接搜索需求。
3. **2026 年有两个变化要写进规则**：Google 会改写约四分之三的 title（所以 title 不是唯一入口，H1 / og:title / 锚文本要一起写）；FAQ 富结果已于 2026-05-07 下线（所以 FAQ 不是拿星标的工具，是拿 AI 引用和长尾的工具）。
4. **本站曾经是纯前端 SPA，首屏 HTML 只有一份通用 meta。** 现在已在构建时预渲染 15 条公开路由：静态 HTML 里直接有每页 title / description / canonical / OG / JSON-LD 和正文，Google 不执行 JS 也能读。
5. **一个意图只留一个 owner URL。** 401 条词不要平均分给 10 个页面；商业词进 6 个页面，信息词进 Journal / Help，剩下的放 H2、FAQ、alt，不单独建页。

### 0.1 优先级总表

| 优先级 | 动作 | 影响 | 成本 | 落点 |
| --- | --- | --- | --- | --- |
| P0 | 4 个页面的 title1 / title2 对齐（本文 §4） | 主题相关性、点击率 | 1 天 | `/`、`/shop`、`/sizes`、`/help` |
| P0 | PDP 补 `Product` + `BreadcrumbList` schema | 商品富结果资格 | 0.5 天 | `/shop/:id` |
| P0 | 修 soft 404（未知路由现在返回首页 200） | 索引质量 | 0.5 天 | `src/App.tsx` |
| P1 | Journal 6 篇（先写 3 篇） | 非品牌自然流量 | 2–3 周 | `/journal/*` |
| P0 | 预渲染 15 条路由（已完成） | 抓取、社交预览、AI 引用 | 已完成 | 构建层 |
| P2 | 产品命名（The Everyday / The Long Day） | 产品名被搜 | 1 天 | title、H1、商品名、TikTok listing |
| P2 | 评论、礼物季、下一品类 | 转化与季节流量 | 1–2 月 | `/shop`、Journal |

---

## 1. 2026 年外部规则：只留对本站有动作的 7 条

| # | 规则 | 依据 | 对本站的直接动作 |
| --- | --- | --- | --- |
| 1 | **Title link 是自动生成的**，Google 会从 `<title>`、H1、`og:title`、指向本页的锚文本等来源里选；行业分析称约 76% 的 title 会被改写（2025 Q1） | [Google: Influencing title links](https://developers.google.com/search/docs/appearance/title-link)；[Search Engine Land: title tags](https://searchengineland.com/guide/title-tag) | 不要把关键词全押在 `<title>`；让 `<title>`、H1、`og:title` 说同一件事；品牌词后置；不写 “Home” / “Welcome” |
| 2 | **FAQ 富结果已下线**：2026-05-07 起不再出现在 Google Search；Search Console 的 FAQ 报告 2026-06 移除 | [Search Console Help: data anomalies](https://support.google.com/webmasters/answer/6211453)；[Search Engine Land](https://searchengineland.com/google-to-no-longer-support-faq-rich-results-476957) | FAQ 内容保留（用户和 AI 仍读），但不要再为“拿富结果”加 `FAQPage`；已有 schema 可留，不必扩 |
| 3 | **AI Overviews / AI Mode 没有额外技术要求**：页面被索引、可出 snippet、正文可读、内链可达、结构化数据与可见文本一致即可 | [Google: AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)；[AI features and your website](https://developers.google.com/search/docs/appearance/ai-features) | 从“堆词”转向“首段给答案 + 事实具体 + 内链”；不需要 `llms.txt` 或特殊 AI 文件 |
| 4 | **关键词自噬**：同一意图多页会互相稀释；一个意图一个 owner URL，hub-and-spoke | [Yoast: keyword cannibalization](https://yoast.com/keyword-cannibalization/) | 见 §2.3；`/lunch-bag` 与 `/shop`、`/sizes` 与 `/lunch-bag` 的边界要写死 |
| 5 | **标题来源包括 H1 / og:title / 锚文本**；三处不一致时 Google 可能自选 | 同上第 1 条 | 建立“三处一致”检查（§4 每页都列出） |
| 6 | **People-first / E-E-A-T**：第一手细节（真实尺寸、材质、清洁方式、使用边界）比通用文案更可能被引用 | [Google: helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) | 把“不写固定小时数”变成优势：写条件、写方法、写“它不做什么” |
| 7 | **标题与链接要可抓取**：`<a href>` 才是链接；按钮、`onClick` 不算 | [Google: link best practices](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) | 把尺寸表、品牌页 CTA 等 `<button onClick>` 改成 `<a href>`（§6.3） |

> 关于标题长度：Google 按像素截断（桌面约 600px），不是固定字符数。50–60 字符是美国英语的实用目标，不是排名规则；本文明细里标了字符数，方便控制。

---

## 2. 关键词分类 v2：从 15 簇收成 5 层

### 2.1 五层模型（v2 基线 284 条）

| 层级 | 回答的问题 | 包含子簇 | 词数 | 主要页面 | 句子角色 |
| --- | --- | --- | --- | --- | --- |
| **L1 实体** | 这是谁、在哪买 | A 品牌/实体 + M 平台 | 18 | `/little-else`、`/tiktok-shop` | 品牌句、交易句 |
| **L2 品类** | 是什么、多大、什么材质 | B 品类 + C 容量 + D 材质/结构 + I 审美 | 87 | `/lunch-bag`、2 个 SKU、`/shop` | 定义句、选择句、机制句 |
| **L3 需求** | 什么时候用、谁用 | E1–E6 场景 + F 人群 + J 礼物/季节 | 100 | `/lunch-bag-for-work`、`/lunch-bag`、`/shop`、Journal | 场景句 |
| **L4 信任** | 会不会漏、臭、能洗吗、和谁比 | G 痛点 + H 容器 + K 对比 + L 信息 + N 榜单 | 70 | `/help`、`/sizes`、Journal | 边界句、步骤句、对比句 |
| **L5 未来** | 下一个品类 | O 下一品类 | 9 | 未建 | 观察，不建页 |

> 原来的 15 个簇（A–O）不删除，保留为“子簇”；只是上层收成 5 层，方便分配页面和句子。这样既不改旧文档，也能一眼看出“这类词该谁接”。

> 完整词表：`docs/keywords-v3.csv`（401 行 + 表头，含批次 / 层级 / 子簇 / 意图 / 漏斗 / 优先级 / Owner 页面 / 句子槽位 / 首选句式 / 备注 / 月搜索量 / KD）。v2 基线仍保留在 `docs/keywords-v2.csv`（284 行），原始词表 `docs/keywords-little-else.csv` 保留不动，方便对照。

### 2.2 子簇 → 页面 → 句子槽位（v2 基线）

| 子簇 | 词数 | 意图主力 | Owner | 主词 | 句子槽位 | 首选句式 |
| --- | --- | --- | --- | --- | --- | --- |
| A 品牌/实体 | 12 | 导航 | `/little-else` | `little else` | `<title>` / H1 / 锚文本 | 品牌句 |
| B 品类 | 21 | 交易 | `/lunch-bag` | `insulated lunch bag` | H1 / 首段 | 定义句 |
| C 容量/尺寸 | 21 | 交易 | `/sizes` + 两个 SKU | `15l` / `25l` | H2 / 表格 / FAQ | 选择句 |
| D 材质/结构 | 32 | 交易 | `/lunch-bag` | `PEVA` / `leak-proof` | H2 / 证据段 | 机制句 |
| E1 工作/通勤 | 16 | 交易 | `/lunch-bag-for-work` | `lunch bag for work` | H1 / H2 | 场景句 |
| E2 轮班/职业 | 19 | 交易 | `/lunch-bag-for-work` | `12 hour shift` | H2 / FAQ | 场景句 |
| E3 户外/休闲 | 17 | 交易 | `/lunch-bag` + Journal | `picnic` / `travel` | H2 | 场景句 |
| E4 健身 | 7 | 交易 | Journal | `gym lunch bag` | H2 | 场景句 |
| E5 校园 | 8 | 交易 | `/lunch-bag` | `college` | H2 | 场景句 |
| E6 日常带饭 | 7 | 信息 | `/lunch-bag` | `meal prep` | 证据段 | 步骤句 |
| F 人群 | 12 | 交易 | `/lunch-bag` | `for women` / `for men` | H2 / 正文 / alt | 场景句 |
| G 痛点/问题 | 19 | 信息 | `/help` | `how to clean` | FAQ / H2 | 边界句、步骤句 |
| H 容器适配 | 13 | 交易 | `/sizes` | `bento box` | H2 / FAQ | 选择句 |
| I 审美/风格 | 13 | 交易 | `/lunch-bag` | `aesthetic` / `cute` | H2 / 正文 | 场景句 |
| J 礼物/季节 | 14 | 交易 | `/shop` + Journal | `gift` / `back to school` | H2 / 卡片 | 场景句 |
| K 对比/替代 | 10 | 比较 | Journal | `vs` / `alternative` | H2 / 对比表 | 对比句 |
| L 信息型 | 18 | 信息 | Journal | `how to pack` | H2 / FAQ | 步骤句、问答句 |
| M 平台 | 6 | 交易 | `/tiktok-shop` | `little else tiktok shop` | H1 / FAQ | 交易句 |
| N 榜单/评测 | 10 | 商业调研 | Journal | `best lunch bag` | H2 / 对比表 | 对比句 |
| O 下一品类 | 9 | 观察 | 未建 | `yoga socks` | — | 观察 |

### 2.3 一个意图一个 owner（防自噬）

| 意图 | 主词 | Owner URL | 其他页面只能怎么做 |
| --- | --- | --- | --- |
| 品牌导航 | `little else` | `/little-else` | `/`、页脚只出现品牌名 + 链接，不做品牌长文 |
| 品类交易 | `insulated lunch bag` | `/lunch-bag` | `/shop` 用集合词；PDP 用 SKU 词；都不抢 head |
| 集合浏览 | `lunch bag collection` / `shop lunch bags` | `/shop` | `/lunch-bag` 只放“Shop”按钮，不写集合文案 |
| 15L SKU | `15l insulated lunch bag` | `/shop/lunch-bag-15l` | `/lunch-bag` 的 15L 只做摘要 + 链接 |
| 25L SKU | `25l insulated lunch bag` | `/shop/lunch-bag-25l` | 同上 |
| 容量比较 | `15l vs 25l lunch bag` | `/sizes` | `/lunch-bag` FAQ 只留一句 + 链接 |
| 工作场景 | `lunch bag for work` | `/lunch-bag-for-work` | `/lunch-bag` 只留“Where it goes”路由段 |
| 清洁 / 安全 | `how to clean insulated lunch bag` | `/help` | `/lunch-bag` 只留“How to clean”摘要 + 链接 |
| 平台交易 | `little else tiktok shop` | `/tiktok-shop` | `/shop` 只放入口按钮 |
| 信息 / 榜单 / 对比 | `best…` / `how to…` / `vs…` | `/journal/*` | 商业页不写“best”“#1” |

### 2.4 每页的主词 / 支撑词 / 禁止抢

| 页面 | 主词 | 支撑词（进 H2 / 正文 / FAQ） | 不能抢 |
| --- | --- | --- | --- |
| `/` | 品牌 + `accessories` | `insulated lunch bag`、`hours in between` | `insulated lunch bag` head |
| `/little-else` | `little else` | `little else lunch bag`、`little else official`、`brand` | 品类 head |
| `/lunch-bag` | `insulated lunch bag` | `leak-proof`、`PEVA`、`wipe clean`、`15L` / `25L`、`durable` | `lunch bag for work`（只链接） |
| `/shop` | `lunch bag collection` | `shop insulated lunch bags`、`3 colours`、`from $13` | `insulated lunch bag` head |
| `/shop/lunch-bag-15l` | `15l insulated lunch bag` | `small`、`everyday`、`500 ml bottle` | `25l` 主词 |
| `/shop/lunch-bag-25l` | `25l insulated lunch bag` | `large`、`long day`、`1 litre`、`two lunchboxes` | `15l` 主词 |
| `/lunch-bag-for-work` | `lunch bag for work` | `commuter`、`office`、`12-hour shift`、`nurse`、`teacher` | `insulated lunch bag` head |
| `/sizes` | `15l vs 25l lunch bag` | `size guide`、`what fits`、`dimensions` | `lunch bag` 单词 |
| `/help` | `how to clean insulated lunch bag` | `PEVA care`、`smell`、`machine wash`、`ice pack` | 品类 head |
| `/tiktok-shop` | `little else tiktok shop` | `tiktok shop lunch bag`、`US`、`buy` | 品类 head |
| `/journal/*` | 每篇一个长尾 | `best` / `vs` / `how to` / `gift` | 商业 head |

### 2.5 词的分级规则

- **P0**：能落到现有页面 + 有商品事实 + 意图明确。只改文案，不建页。
- **P1**：需要新内容/新页面，但已经在自动补全里验证过。先写 Journal，不急着建落地页。
- **P2**：观察或储备。等 GSC 有曝光再动。
- **慎**：没有检测/认证/实测依据（`BPA free`、`fits Stanley 40oz`），或商标/广告风险（`Baggu dupe`），或人群不匹配（儿童、医疗）。

**建页门槛**：至少 3 个验证过的词 + 1 个只有你能写的角度（真实结构 / 真实容量 / 真实清洁方式），才建新页。否则只写 Journal。

### 2.6 不做清单

- 不给每个职业建一个页面（doorway 风险）；护士/教师/工地/司机放 `/lunch-bag-for-work` 的分节。
- 不碰儿童词：`lunch bag for kids`、`toddler lunch box`、`lunch bag for school`（多为儿童意图）。
- 不写 `viral`、`TikTok made me buy it`、`keeps cold for 12 hours`、`cup holder`、`food-grade certified`、`BPA free`。
- 不写 `best` / `#1` 除非有真实对比和评选标准。
- 不在一个页面塞三个主词；一个页面一个主词，其余进 H2 / FAQ / alt。
- 不为了内链硬塞锚文本；锚文本要描述目标页。

### 2.7 v3 增补（+117，合计 401）

> 增补表：`docs/keywords-v3.csv`。v2 基线 284 条保留在 `docs/keywords-v2.csv`；v3 只新增行，不改旧词。

**五层合计**

| 层级 | v2 | v3 新增 | 合计 |
| --- | --- | --- | --- |
| L1 实体 | 18 | +4 | 22 |
| L2 品类 | 87 | +46 | 133 |
| L3 需求 | 100 | +35 | 135 |
| L4 信任 | 70 | +27 | 97 |
| L5 未来 | 9 | +5 | 14 |
| **合计** | **284** | **+117** | **401** |

**新增子簇**

| 子簇 | 新增 | 示例 | 落点 |
| --- | --- | --- | --- |
| M 平台 | 4 | `tiktok shop insulated lunch bag` | `/tiktok-shop` |
| B 品类 | 9 | `insulated lunch tote` | `/lunch-bag` |
| C 容量/尺寸 | 14 | `15 litre insulated lunch bag` | 两个 SKU |
| D 材质/结构 | 17 | `lunch bag with adjustable strap` | `/lunch-bag` |
| E1 工作/通勤 | 5 | `work lunch bag for women` | `/lunch-bag-for-work` |
| E2 轮班/职业 | 10 | `lunch bag for delivery drivers` | `/lunch-bag-for-work` |
| E3 户外/休闲 | 4 | `picnic cooler bag` | `/lunch-bag` |
| E4 健身 | 2 | `gym cooler bag` | Journal |
| E5 校园 | 3 | `college student lunch bag` | `/lunch-bag` |
| E6 日常带饭 | 2 | `bento lunch bag` | `/lunch-bag` |
| F 人群 | 4 | `black lunch bag for women` | 15L SKU |
| G 痛点/问题 | 10 | `how to remove odors from a lunch bag` | `/help` |
| H 容器适配 | 4 | `lunch bag for 2 containers` | `/sizes` |
| I 审美/风格 | 6 | `black insulated lunch bag` | 15L SKU |
| J 礼物/季节 | 5 | `lunch bag gift for her` | `/shop` |
| K 对比/替代 | 4 | `lunch bag vs lunch tote` | Journal |
| L 信息型内容 | 5 | `what to pack for a night shift` | Journal |
| N 榜单/评测 | 4 | `best leak proof lunch bag` | Journal |
| O 下一品类 | 5 | `grip socks women` | 未建 |
| **合计** | **117** | | |

**优先级变化**

| 优先级 | v2 | v3 新增 | 合计 |
| --- | --- | --- | --- |
| P0 | 54 | +7 | 61 |
| P1 | 119 | +52 | 171 |
| P2 | 100 | +58 | 158 |
| 慎 | 11 | 0 | 11 |

**怎么用这批词（不建新页）**

- **颜色词**（`black` / `grey` / `navy insulated lunch bag`）只进 15L SKU 的 H2、alt 和正文，不单独建页；三色共用同一个 SKU 页。
- **容量长尾**（`15 litre` / `medium` / `compact` / `large capacity`）进 `/sizes` 表格与 FAQ，不另建页。
- **职业储备词**（`firefighters` / `paramedics` / `electricians` / `mechanics` / `farmers`）先不进 hub 正文；等 GSC 有曝光，再在 `/lunch-bag-for-work` 的 “jobs” 段补一句。
- **清洁长尾**（`stains` / `odors` / `dryer` / `mold`）优先进 `/help` 的 FAQ，不做单独文章；`/help` 的 H2 只保留 4 个主问题。
- **礼物词**（`gift for her` / `him` / `coworkers`）进 `/shop` 的 H2 或卡片文案；节日季再上 Journal，不常驻首页。
- **下一品类 5 词**只做储备；Yoga / One-pieces 上架前不写进 title / sitemap。

---

## 3. 句子结构：title1 / title2 / 句子内容

> 本文把 **H1 叫 title1**、**H2 叫 title2**；`<title>` 单独叫 **meta title**。三者不是同一个东西，写的时候不要互相复制。

### 3.1 一页的 8 个槽位

| 槽位 | 页面元素 | 长度 | 作用 | 谁在读 |
| --- | --- | --- | --- | --- |
| S0 | `<title>`（meta title） | 50–60 字符 | SERP 点击 | 人 + Google |
| S1 | title1（H1） | 35–60 字符 | 页面主题 | 人 + Google / AI |
| S2 | title2（H2） | 3–9 词 | 子问题 | 人 + AI |
| S3 | 首段（H1 下第一段） | 40–70 词 | 直接答案 | 人 + AI |
| S4 | 证据段（每个 H2 第 2 段） | 40–80 词 | 事实 / 机制 | 人 |
| S5 | 边界段（每页 1 段） | 30–60 词 | 信任 / 不做什么 | 人 |
| S6 | FAQ（6–12 问） | 30–60 词 / 答 | 长尾 | 人 + AI |
| S7 | 锚文本（内链） | 2–6 词 | 权重与意图 | Google |

### 3.2 S0：meta title 公式

```text
品类页：{主词} {容量/范围} — {1 个差异点}
场景页：{主词}：{容量/范围}，{1 个差异点} | {品牌}
SKU 页：{容量} {主词} — {1 个差异点} | {品牌}
品牌页：{品牌} | {品类} {容量/范围}
工具页：{A} vs {B} {主词}：{问题} — {品牌}
帮助页：{主词}：{3 个问题词} — {品牌}
集合页：Shop {主词} — {范围} | {品牌}
```

规则：

- 主词放在前 30 字符；品牌后置（品牌页除外）。
- 只放 1 个差异点，不堆 `Cold, Wipe-Clean, Durable` 三个卖点。
- 不用 `Shop` 开头，除非真的是集合页（`/shop`）。
- 每页唯一；不写 `Home`、`Welcome`、`Official Site`。
- 与 H1 同义不同字：title 可以更“搜索化”，H1 必须更像人话。

### 3.3 S1：title1（H1）公式

| 页面类型 | 公式 | 本站示例 |
| --- | --- | --- |
| 品类页 | `The {品类}, in {A} and {B}.` | `The insulated lunch bag, in 15L and 25L.` |
| 场景页 | `A {品类} for {场景} — and {相邻场景}.` | `A lunch bag for work — and the shift after it.` |
| SKU 页 | `The {容量} {品类}.` | `The 15L insulated lunch bag.` |
| 品牌页 | `{品牌} is {品类} for {信念}.` | `Little Else is an accessories label for the hours in between.` |
| 工具页 | `{A} or {B}: which {品类} {维度} do you need?` | `15L or 25L: which lunch bag size do you need?` |
| 集合页 | `The {品类} collection.` | `The lunch bag collection.` |
| 帮助页 | `{品类} care, plainly.` | `Lunch bag care, plainly.` |
| 文章页 | `{查询式承诺}` | `Best lunch bag for nurses: what a 12-hour shift actually needs` |

规则：

- 主词在前 5 个词内；一句话，不堆逗号。
- 一页一个 H1；不跳级（H1 → H3 不行）。
- H1 不复制 meta title；两者同义即可。
- 不用 `Welcome to…`、`Everything you need to know about…`、`The ultimate guide to…`。

### 3.4 S2：title2（H2）的 5 种句式

| 句式 | 模板 | 本站示例 | 用在哪 |
| --- | --- | --- | --- |
| 问题式 | `How / What / Is / Can …?` | `How an insulated lunch bag keeps food cold — or warm.` | 信息、信任 |
| 选择式 | `{A} or {B}: which …?` | `15L or 25L: which lunch bag capacity do you need?` | 容量、对比 |
| 场景式 | `The {时刻}: {容量}, {物品}.` | `The 12-hour shift: 25L, two containers, an ice pack.` | 场景、职业 |
| 对比式 | `{A} vs {B}: …` | `15L vs 25L: what changes.` | 替代、评测 |
| 边界式 | `What it does not do.` | `What it does not do.` | 信任、转化 |

规则：

- 每页 5–8 个 H2；每个 H2 只回答一个问题。
- 3–9 个词；至少 1 个 H2 含主词；不要每个 H2 都塞主词。
- 不重复 H1 的原句；不用 `Introduction`、`Conclusion`、`More information`。
- 顺序按用户决策走：是什么 → 哪个容量 → 装什么 → 耐用吗 → 怎么清洁 → 场景 → FAQ。

### 3.5 S3：首句（answer-first）公式

```text
{直接答案}. {机制 / 条件}. {边界 / 下一步}.
```

本站可以照着用的三段式（来自 `/lunch-bag` 现有文案，保留）：

1. **定义句**：`An insulated lunch bag is not a fridge.`
2. **机制句**：`It slows the change in temperature, so a lunch packed cold is still cold at the desk — and a lunch packed hot still feels warm when you open it.`
3. **证据句**：`The Little Else bag does that with an Oxford fabric shell, a leak-proof PEVA lining and an insulated body between the two.`
4. **边界句**：`We don't publish a fixed hour count, because the honest number depends on the food's starting temperature, how full the bag is, the room you leave it in and whether there is an ice pack inside.`

规则：

- 第一句 ≤ 25 词，必须能单独摘出来成立。
- 第一句就是答案，不要先写“In this section we will…”。
- 一段只讲一件事；2–3 句；40–70 词。
- 每 50 词至少 1 个具体名词或数字（`15L`、`PEVA`、`30 × 22 × 23 cm`）。

### 3.6 句式库（直接套）

| 句式 | 模板 | 本站例句 |
| --- | --- | --- |
| 定义句 | `X is not Y. It {does Z}.` | `An insulated lunch bag is not a fridge.` |
| 机制句 | `{Product} does that with {A}, {B} and {C}.` | `The Little Else bag does that with an Oxford shell, a PEVA lining and an insulated body.` |
| 选择句 | `Choose {A} if {condition}. Choose {B} if {condition}.` | `Start with the 15L if you pack one lunch. Choose the 25L if you pack for a full day or two people.` |
| 场景句 | `For {moment}, {size} carries {items}.` | `For the 12-hour shift, the 25L carries two containers, a litre of water and an ice pack.` |
| 边界句 | `We don't publish {claim}, because {reason}. For {case}, {action}.` | `We don't publish a fixed hour count. For a long day, chill the bag first and add an ice pack.` |
| 步骤句 | `{01} {verb}. {02} {verb}. {03} {verb}. {04} {verb}.` | `Empty, wipe, hand wash, air dry open.` |
| 对比句 | `{A} is for {use}; {B} is for {use}.` | `The 15L is for one lunch; the 25L is for a full day or two people.` |
| 问答句 | `{Question}? {Direct answer}. {One detail}.` | `Is it machine washable? No. Wipe the PEVA lining and air dry it open.` |
| 品牌句 | `{Brand} is {category}, not {narrower category}.` | `Little Else is an accessories label, not a lunch bag company.` |
| 锚文本 | `{Verb} {specific object}.` | `Compare 15L and 25L`，不是 `Learn more` |

### 3.7 段落节奏

- 一段 2–3 句，40–70 词；超过 90 词就拆。
- 句子 12–20 词；长短交替；单句不超过 35 词。
- 一段一个信息点；不要一段里同时讲容量、材质、清洁。
- 每 300 词最多 1 次 `we`；每页 2–3 次 `you`（但不要每段都 `you`）。
- 主动语态；不要 `is designed to`、`is committed to`。
- 具体名词优先：`15L` 优于 `a size`，`PEVA` 优于 `a special lining`。

### 3.8 埋词位置（位置比密度重要）

| 位置 | 主词 | 次词 | 规则 |
| --- | --- | --- | --- |
| meta title | 1 | 1–2 | 前 30 字符 |
| title1（H1） | 1 | 0–1 | 前 5 词 |
| 首段 | 1 | 2–3 | 前 50 词 |
| title2（H2） | 1–2（整页） | 每个 H2 一个子意图 | 不要每个 H2 都塞 |
| 正文 | 自然 | 自然 | 密度约 1–2%，不数次数 |
| FAQ | 问题里 1 | 答案里 1 | 答案第一句 |
| 图片 alt | 1 | 1 | 描述图，不堆 |
| 锚文本 | 目标页主词 | 变体 | 同一锚文本不要重复 3 次以上 |

### 3.9 反例清单

- `We are passionate about providing high-quality products.`（空句，删）
- `best lunch bag for everyone`（不可信，也没有“everyone”）
- `keeps food cold for 12 hours`（无测试数据）
- `Welcome to our store` 当 H1（没有主词）
- 一页 3 个 H1；H2 直接跳到 H4
- meta title 用 4 个 `|` 堆词
- FAQ 答案只有 8 个词，只为 schema
- 两个页面用同一个 H2 原句（自噬信号）
- 所有内链都写 `click here` / `Learn more`
- title / H1 / og:title 三处说三件不同的事

---

## 4. 逐页 Copy Deck

> 读法：每页先看“角色”，再看 meta title / title1 / title2 三行；`→` 后面是可以直接抄进代码的英文。字符数按英语计。

### 4.1 总表

| 页面 | 主词 | meta title（字符） | title1（H1） | H2 数（目标） | schema |
| --- | --- | --- | --- | --- | --- |
| `/` | 品牌 + `accessories` | `Little Else — Insulated Lunch Bags, 15L & 25L`（45） | `Accessories for the hours in between.` | 1 | Organization / WebSite |
| `/lunch-bag` | `insulated lunch bag` | `Insulated Lunch Bag 15L & 25L \| Leak-Proof, Wipe-Clean`（54） | `The insulated lunch bag, in 15L and 25L.` | 7 | Product / FAQ / Breadcrumb |
| `/lunch-bag-for-work` | `lunch bag for work` | `Lunch Bag for Work: 15L & 25L, Leak-Proof \| Little Else`（55） | `A lunch bag for work — and the shift after it.` | 7 | WebPage / FAQ / Breadcrumb |
| `/little-else` | `little else` | `Little Else \| Insulated Lunch Bags, 15L & 25L`（45） | `Little Else is an accessories label for the hours in between.` | 6 | Organization / WebSite / AboutPage / FAQ |
| `/shop` | `lunch bag collection` | `Shop Lunch Bags — 15L & 25L \| Little Else`（43） | `The lunch bag collection.` | 3 | CollectionPage / ItemList / Breadcrumb |
| `/shop/lunch-bag-15l` | `15l insulated lunch bag` | `15L Insulated Lunch Bag — Leak-Proof PEVA \| Little Else`（55） | `The 15L insulated lunch bag.` | 4 | Product / FAQ / Breadcrumb |
| `/shop/lunch-bag-25l` | `25l insulated lunch bag` | `25L Insulated Lunch Bag — Large, Leak-Proof \| Little Else`（57） | `The 25L insulated lunch bag.` | 4 | Product / FAQ / Breadcrumb |
| `/sizes` | `15l vs 25l lunch bag` | `15L vs 25L Lunch Bag: Which Size? — Little Else`（47） | `15L or 25L: which lunch bag size do you need?` | 5 | WebPage / FAQ / Breadcrumb |
| `/help` | `how to clean insulated lunch bag` | `Lunch Bag Care: Cleaning, Smells, Ice Packs — Little Else`（57） | `Lunch bag care, plainly.` | 7 | WebPage / FAQ / Breadcrumb |
| `/tiktok-shop` | `little else tiktok shop` | `Little Else TikTok Shop \| Insulated Lunch Bag 15L & 25L`（55） | `Little Else on TikTok Shop.` | 5 | WebPage / ItemList / FAQ / Breadcrumb |

> **落地状态（2026-12-05）**：§4.2–§4.11 的 meta title / H1 与主要 H2 已落地；PDP 已补 `Product` + `BreadcrumbList`；15 条公开路由已预渲染成静态 HTML；未知路由已改为 noindex 404；尺寸表 / 品牌页 CTA / 首页 CTA 已改成真实 `<a href>`。`/shop` 的 `Which size?` / `Buying in the US?` 目前是链接块，不是 H2；PDP 的 15L/25L 对比句放在 `What fits` H2 下；`/lunch-bag` 的 FAQ 仍是 16 问，未按建议删到 10 问。

### 4.2 `/` — 品牌 landing

**角色**：品牌 + 品类入口；不抢 `insulated lunch bag` 的 head（owner 是 `/lunch-bag`）。

| 项 | 现在 | 建议 |
| --- | --- | --- |
| meta title | `Little Else — The little else is the point.` | `Little Else — Insulated Lunch Bags, 15L & 25L` |
| meta description | 提到 `lunch bags, yoga socks and one-pieces` | `Little Else is an accessories label for the hours in between. The insulated lunch bag comes in 15L and 25L, in Black, Grey and Navy. From $13.`（142） |
| title1（H1） | `Accessories for the hours in between.` | 保留（品牌句，不硬塞品类词） |
| title2（H2） | 无 H2（分类区是 `<p class="eyebrow">`） | `The collection.`（sr-only，保留现有视觉） |

**正文句子**

- H1 下首段：`Little Else makes objects for the part of the day that belongs to you. The first is an insulated lunch bag in 15L and 25L, in Black, Grey and Navy.`
- 分类卡片：`Lunch — the insulated lunch bag, in 15L and 25L.` / `Yoga — in development.` / `One-pieces — in development.`
- CTA：`Shop the lunch bag`（`<a href="/shop">`）

**注意**：`Lunch · Yoga · One-pieces` 已改成 `Lunch now · Yoga and one-pieces in development`；Yoga / One-pieces 上架前，title 与 description 不再承诺它们。

### 4.3 `/lunch-bag` — 品类主页面

**角色**：吃 `insulated lunch bag` + 四个卖点；职业/轮班词只做“路由段”，详情交给 `/lunch-bag-for-work`。

| 项 | 现在 | 建议 |
| --- | --- | --- |
| meta title | `Insulated Lunch Bag 15L & 25L \| Cold, Wipe-Clean, Durable` | `Insulated Lunch Bag 15L & 25L \| Leak-Proof, Wipe-Clean`（54） |
| meta description | 157 字符，偏长 | `Insulated lunch bags in 15L and 25L: leak-proof PEVA lining, wipe-clean inside, structured base, removable strap. Cold or warm on the commute. From $13.`（152） |
| title1（H1） | `The Little Else insulated lunch bag, in 15L and 25L.` | `The insulated lunch bag, in 15L and 25L.`（40；品牌交给 og:site_name / Organization） |
| title2（H2） | 6 个，缺“场景路由” | 7 个，见下 |

**title2 序列**

| # | title2（H2） | 该 H2 的第一句（answer-first） | 吃的词 |
| --- | --- | --- | --- |
| 1 | `How an insulated lunch bag keeps food cold — or warm.` | `An insulated lunch bag is not a fridge: it slows the change in temperature, so a lunch packed cold is still cold at the desk.` | `insulated lunch bag`、`keep food cold`、`warm lunch bag` |
| 2 | `15L or 25L: which lunch bag capacity do you need?` | `Start with the 15L if you pack one lunch; take the 25L if you pack for a full day or two people.` | `15l lunch bag`、`25l lunch bag`、`capacity` |
| 3 | `What fits in a 15L or 25L lunch bag?` | `The 15L holds a lunchbox, a 500 ml bottle and a snack; the 25L holds two lunchboxes, a 1 litre bottle and fruit.` | `what fits in a 15l lunch bag` |
| 4 | `Is the lunch bag durable enough for every day?` | `The zip, the base and the lining decide how long a fabric lunch bag lasts; here they are a wide zip, a structured base and a PEVA lining.` | `durable lunch bag`、`oxford lunch bag` |
| 5 | `How to clean an insulated lunch bag.` | `Wipe the PEVA lining with a damp cloth and mild soap, hand wash when it needs more, and air dry the bag open.` | `wipe clean lunch bag`、`how to clean` |
| 6 | `Where it goes: the commute, the desk, the shift, the picnic.` | `The 15L disappears into a tote for the commute; the 25L sits under a desk or on a passenger seat for a twelve-hour shift.` | `commuter lunch bag`、`desk lunch`、`picnic`（只做 2 句 + 链接） |
| 7 | `The insulated lunch bag, answered.` | —（FAQ） | 10 个长尾问题 |

**正文句子**

- 首段：`Two capacities, three colours. A leak-proof PEVA lining and an insulated body slow the temperature change on the commute; a wipe-clean inside handles the days lunch escapes; a structured base keeps the bag upright while you pack it.`
- 证据段（保留现有）：`The shell is Oxford fabric… the base is structured… the wide zip opens flat…`
- 边界段（保留现有）：`It is a soft lunch bag, not a hard cooler, and the zip is not a sealed cooler lid.`
- 锚文本：`Compare 15L and 25L`、`15L insulated lunch bag`、`25L insulated lunch bag`、`how to clean an insulated lunch bag`。

**注意**：1) 尺寸表里的 `15L` / `25L` 行和 `View 15L` 已改成 `<a href>`；2) 建议后续把 FAQ 从 16 问收到 10 问，清洁/异味/机洗的完整答案放 `/help`，这里只留 1 句 + 链接。

### 4.4 `/lunch-bag-for-work` — 工作场景 hub

**角色**：吃 `lunch bag for work` + `12 hour shift` / `nurse` / `teacher`；这是本站唯一的场景商业页，不要再给每个职业建页。

| 项 | 现在 | 建议 |
| --- | --- | --- |
| meta title | `Lunch Bag for Work: 15L & 25L, Leak-Proof \| Little Else` | 保留 |
| meta description | 145 字符 | 保留 |
| title1（H1） | `A lunch bag for work — and the shift after it.` | 保留 |
| title2（H2） | 6 个 + FAQ | 6 个 + FAQ，首句统一成“场景 + 容量 + 物品” |

**title2 序列**

| # | title2（H2） | 该 H2 的第一句 | 吃的词 |
| --- | --- | --- | --- |
| 1 | `The commute: 15L, one lunchbox, one bottle.` | `Most working mornings are a bag inside a bag, and the 15L is the one that disappears into the bag you already carry.` | `commuter lunch bag`、`lunch bag for commuting` |
| 2 | `The desk day: a bag that opens flat on the counter.` | `A desk lunch is easier when the bag opens flat: the wide zip shows the whole lunch at once, and the structured base keeps it upright.` | `desk lunch`、`lunch bag for office` |
| 3 | `The 12-hour shift: 25L, two containers, an ice pack.` | `A twelve-hour shift needs two meals, not one: the 25L takes two lunchboxes, a 1 litre bottle and fruit, with an ice pack for the second half.` | `12 hour shift lunch bag`、`nurse lunch bag` |
| 4 | `Night shift, day shift, double shift.` | `A 25L packs breakfast and lunch at the same time, so the second meal is not an afterthought at midnight.` | `night shift lunch bag`、`double shift` |
| 5 | `If your job is a list: nurses, teachers, site crews, drivers.` | `We did not make a different lunch bag for every job; a nurse, a teacher and a driver are packing the same problem.` | `lunch bag for nurses`、`teachers`、`construction`、`truck drivers` |
| 6 | `What it does not do.` | `It is not a fridge, not a hard cooler and not machine washable — it slows the change in temperature, and the ice pack does the rest.` | 边界、`machine washable` |
| 7 | `The work lunch bag, answered.` | —（FAQ 8 问） | `best lunch bag for work` |

**正文句子**

- 首段（保留现有）：`Two sizes for two kinds of working day…`
- 边界段（保留现有）：`It is not a fridge / not a hard cooler / not machine washable / not a cup holder.`
- 锚文本：`25L lunch bag`、`15L lunch bag`、`compare 15L and 25L`、`how to clean a lunch bag`。

**注意**：这一页的 H2 已经很好，不要为了词把 “nurse / teacher / construction” 拆成单独 H2；一个 H2 里用一句话列完，避免 doorway 化。

### 4.5 `/little-else` — 品牌实体页

**角色**：吃 `little else` / `little else official` / `little else tiktok shop`；不抢品类 head。

| 项 | 现在 | 建议 |
| --- | --- | --- |
| meta title | `Little Else \| Insulated Lunch Bags, 15L & 25L` | 保留 |
| meta description | 156 字符 | 保留（或压到 150：删 `in three colours`） |
| title1（H1） | `Little Else is an accessories label for the hours in between.` | 保留 |
| title2（H2） | 5 个 + FAQ | 6 个：补 `Where to buy Little Else.` |

**title2 序列**

| # | title2（H2） | 该 H2 的第一句 | 吃的词 |
| --- | --- | --- | --- |
| 1 | `Little Else is not a lunch bag company.` | `Little Else is an accessories label built around a simple observation: the things we choose for no practical reason are often the things that make a day feel like ours.` | `little else`、`little else brand` |
| 2 | `Why an insulated lunch bag.` | `Lunch is one of the few hours of the day that is not already spoken for, which is why the first object is a lunch bag.` | `little else lunch bag` |
| 3 | `Quiet objects, made to be used.` | `Three rules decide what we make: preference over necessity, the everyday over the occasion, and quiet with a little defiance.` | 品牌价值 |
| 4 | `The brand, the bag, the notes.` | `The bag, the story, the field notes — three ways in.` | 内链 |
| 5 | `Where to buy Little Else.` | `The lunch bag is sold on TikTok Shop in the US; this site is the lookbook, with sizes, materials and care.` | `little else tiktok shop`、`buy little else lunch bag` |
| 6 | `Little Else, answered.` | —（FAQ 6 问） | 品牌长尾 |

**注意**：页内 `Shop the insulated lunch bag` 和 `Read the guide` 已改成 `<a href>`；剩余：Organization 的 `logo` 用 PNG（512×512），不要只给 SVG。

### 4.6 `/shop` — 集合页

**角色**：吃 `lunch bag collection` / `shop insulated lunch bags`；把 `insulated lunch bag` head 让给 `/lunch-bag`。

| 项 | 现在 | 建议 |
| --- | --- | --- |
| meta title | `Shop Lunch Bags, Yoga Socks & One-Pieces — Little Else` | `Shop Lunch Bags — 15L & 25L \| Little Else`（43） |
| meta description | 提到 `yoga socks and one-pieces`（未上架） | `The Little Else lunch bag in 15L and 25L, Black, Grey and Navy. Leak-proof PEVA lining, removable strap, structured base. Buy on TikTok Shop from $13.`（150） |
| title1（H1） | `The collection.` | `The lunch bag collection.`（25） |
| title2（H2） | 无 | 3 个：`The lunch bags.` / `Which size?` / `Buying in the US?` |

**正文句子**

- Lede：`Two sizes, three colours, one shape: the insulated lunch bag, in 15L and 25L.`
- 商品卡副标题保留 `The everyday size.` / `For the long day.`
- `Which size?` 首句：`The 15L is one lunch; the 25L is a full day or two people.`
- `Buying in the US?` 首句：`Checkout, delivery and returns happen on TikTok Shop; this site is the lookbook.`

**注意**：Yoga / One-pieces 是 `hidden`，不出现在商品卡、筛选计数、搜索、PDP 和 sitemap；`/shop` title/description 已不再提它们。

### 4.7 `/shop/lunch-bag-15l` — 15L SKU 页

**角色**：吃 `15l insulated lunch bag` / `small insulated lunch bag` / `15 litre lunch bag`。

| 项 | 现在 | 建议 |
| --- | --- | --- |
| meta title | `15L Insulated Lunch Bag \| Little Else`（37） | `15L Insulated Lunch Bag — Leak-Proof PEVA \| Little Else`（55） |
| meta description | 商品 `description`（偏长） | `The 15L Little Else insulated lunch bag: a lunchbox, a 500 ml bottle and a snack, with a leak-proof PEVA lining and removable strap. From $13.37.`（145） |
| title1（H1） | `The 15L insulated lunch bag.` | 保留 |
| title2（H2） | 3 个（品牌/尺寸/FAQ） | 4 个：补 `What fits in the 15L lunch bag?` |

**title2 序列**

| # | title2（H2） | 该 H2 的第一句 | 吃的词 |
| --- | --- | --- | --- |
| 1 | `What fits in the 15L lunch bag?` | `A lunchbox, a 500 ml bottle in the side mesh pocket, a snack, and cutlery in the front zip pocket.` | `what fits in a 15l lunch bag` |
| 2 | `15L or 25L?` | `The 15L is one lunch; the 25L is a full day or two people.` | `15l vs 25l lunch bag` |
| 3 | `Considered, not decorated.` | 保留现有（材质/结构） | `PEVA`、`Oxford` |
| 4 | `Before it arrives.` | —（FAQ） | 配送/退换 |

**正文句子**

- 首段：`A 15-litre insulated lunch bag with a leak-proof PEVA lining, a removable shoulder strap and a front zip pocket. It fits a lunchbox, a drink and snacks, and stays small enough for a commute or a desk day.`（现有 description，可直接放首段）
- 证据：`The 15L side pocket is sized for a 500 ml bottle; the 25L takes a 1 litre bottle.`
- 边界：`It is a soft lunch bag, not a hard cooler.`

### 4.8 `/shop/lunch-bag-25l` — 25L SKU 页

**角色**：吃 `25l insulated lunch bag` / `large insulated lunch bag` / `lunch bag for two people`。

| 项 | 现在 | 建议 |
| --- | --- | --- |
| meta title | `25L Insulated Lunch Bag \| Little Else`（37） | `25L Insulated Lunch Bag — Large, Leak-Proof \| Little Else`（57） |
| meta description | 商品 `description` | `The 25L Little Else insulated lunch bag: two lunchboxes, a 1 litre bottle and a full day, with a leak-proof PEVA lining and removable strap. From $13.59.`（153） |
| title1（H1） | `The 25L insulated lunch bag.` | 保留 |
| title2（H2） | 3 个 | 4 个：补 `What fits in the 25L lunch bag?` |

**title2 序列**

| # | title2（H2） | 该 H2 的第一句 | 吃的词 |
| --- | --- | --- | --- |
| 1 | `What fits in the 25L lunch bag?` | `Two lunchboxes, a 1 litre bottle, fruit and snacks, with utensil straps inside the front pocket.` | `what fits in a 25l lunch bag` |
| 2 | `15L or 25L?` | `The 25L is for a full day or two people; the 15L is one lunch.` | `large insulated lunch bag` |
| 3 | `Considered, not decorated.` | 保留现有 | `PEVA`、`Oxford` |
| 4 | `Before it arrives.` | —（FAQ） | 配送/退换 |

**正文句子**

- 首段：`The 25-litre insulated lunch bag: two lunchboxes, a one-litre bottle and a full day of meals. Made for a 12-hour shift, a double or a picnic, with the same leak-proof PEVA lining, removable shoulder strap and front pocket — plus utensil straps the 15L does not have.`（现有 description）
- 场景：`For a twelve-hour shift, pack two containers, a litre of water and an ice pack.`
- 边界：`It is a soft lunch bag, not a hard cooler.`

### 4.9 `/sizes` — 尺寸工具页

**角色**：吃 `15l vs 25l lunch bag` / `what fits` / `lunch bag size guide`；这是全站最该改 H1 的一页。

| 项 | 现在 | 建议 |
| --- | --- | --- |
| meta title | `15L vs 25L Lunch Bag: Work, Gym & Travel — Little Else`（56） | `15L vs 25L Lunch Bag: Which Size? — Little Else`（47） |
| meta description | 137 字符 | 保留 |
| title1（H1） | `Find your size.` | `15L or 25L: which lunch bag size do you need?`（45） |
| title2（H2） | 5 个，偏品牌化 | 5 个，改成问题/场景式 |

**title2 序列**

| # | title2（H2） | 该 H2 的第一句 | 吃的词 |
| --- | --- | --- | --- |
| 1 | `The whole range, side by side.` | `Same shell, same zip, same strap; the difference is how much lunch the day asks for.` | `lunch bag size guide` |
| 2 | `What actually fits in each size.` | `The 15L is one person's lunch; the 25L is a full day or two people.` | `what fits in a 15l lunch bag`、`25l` |
| 3 | `How to measure your lunch bag.` | `Measure the lunchbox you already carry, then compare it with 30 × 22 × 23 cm for the 15L and 35 × 28 × 28 cm for the 25L.` | `lunch bag dimensions` |
| 4 | `Choose the day: work, gym, travel.` | `The 15L is the commute and the desk day; the 25L is the twelve-hour shift, the picnic and the day trip.` | `lunch bag for work`、`gym`、`travel` |
| 5 | `Sizing, answered.` | —（FAQ） | `what size lunch bag do i need` |

**注意**：表格加一列“适合谁 / 装什么”，把 `bestFor` 从卡片搬进表格；`How to measure` 这一段要有真实的尺寸线图或至少三个数字，不要只写“measure your bag”。

### 4.10 `/help` — 帮助 / 清洁页

**角色**：吃 `how to clean insulated lunch bag` / `PEVA care` / `lunch bag smell` / `machine wash`；这是信任层，不是第二个品类页。

| 项 | 现在 | 建议 |
| --- | --- | --- |
| meta title | `Help & policies — Little Else`（28） | `Lunch Bag Care: Cleaning, Smells, Ice Packs — Little Else`（57） |
| meta description | 89 字符，偏泛 | `How to clean a PEVA lunch bag, stop it smelling, use an ice pack and store it. Care, food-safety notes and policies for the Little Else insulated lunch bag.`（156） |
| title1（H1） | `Help, plainly.` | `Lunch bag care, plainly.`（24） |
| title2（H2） | `Shipping` / `Returns` / `Care` / `Food & insulation` / `Orders & payment` / `Questions` / `Contact` | 把 `Care` 与 `Food & insulation` 改成问题式，补 2 个 H2 |

**title2 序列**

| # | title2（H2） | 该 H2 的第一句 | 吃的词 |
| --- | --- | --- | --- |
| 1 | `How to clean a PEVA lunch bag.` | `Wipe the lining with a damp cloth and mild soap, hand wash when it needs more, and air dry the bag open.` | `how to clean peva lining`、`how to clean insulated lunch bag` |
| 2 | `How to stop a lunch bag smelling.` | `Empty the bag after lunch instead of leaving a container inside overnight, and store it open and dry.` | `lunch bag smell`、`how to get smell out of lunch bag` |
| 3 | `Can it go in the washing machine?` | `No. Machine washing can distort the insulated body and the structured base.` | `can you machine wash a lunch bag` |
| 4 | `Ice packs and food safety.` | `The bag slows the change in temperature; an ice pack, a cold start and shade do the rest.` | `how long does food stay cold`、`ice pack` |
| 5 | `Shipping & returns.` | 保留现有 | 政策 |
| 6 | `Orders & payment.` | 保留现有 | 政策 |
| 7 | `Questions.` | —（FAQ） | 长尾 |

**注意**：`Care` 里现在同时讲清洁、异味、机洗，信息密度高但 H2 不承载词；拆成 1–3 三个 H2 后，每个 H2 的第一句就是答案，AI 更容易摘。

### 4.11 `/tiktok-shop` — 平台落地页

**角色**：吃 `little else tiktok shop` / `tiktok shop lunch bag`；不把 `TikTok Shop lunch bag` 当 H1。

| 项 | 现在 | 建议 |
| --- | --- | --- |
| meta title | `Little Else TikTok Shop \| Insulated Lunch Bag 15L & 25L` | 保留 |
| meta description | 151 字符 | 保留 |
| title1（H1） | `Little Else on TikTok Shop.` | 保留 |
| title2（H2） | 5 个 | 5 个，首句补“怎么做” |

**title2 序列**

| # | title2（H2） | 该 H2 的第一句 | 吃的词 |
| --- | --- | --- | --- |
| 1 | `The listing.` | `Two sizes, three colours: 15L and 25L, Black, Grey and Navy.` | `tiktok shop lunch bag` |
| 2 | `How it works.` | `Open the store, choose 15L or 25L and your colour, and check out inside TikTok.` | `how to buy on tiktok shop` |
| 3 | `Here and there.` | `This site is the lookbook; TikTok Shop is the checkout.` | `little else official tiktok shop` |
| 4 | `Find us.` | `Search “Little Else” in TikTok Shop, or use the store link on this page.` | `find little else` |
| 5 | FAQ | —（8 问） | 配送/退货/价格 |

**注意**：页面已有 `WebPage + ItemList + FAQPage + BreadcrumbList`，保持；不要写 `viral` / `TikTok made me buy it`。

### 4.12 `/journal` — 内容层

**角色**：承接 L4 信息/对比/榜单 + L3 职业/季节；Journal 不是午餐包博客，但可以有 6 篇“解决问题”的长尾。

| 项 | 现在 | 建议 |
| --- | --- | --- |
| meta title | `Field notes — Little Else`（26） | `Field notes on lunch and the hours between — Little Else`（56） |
| meta description | 86 字符 | `Notes from the Little Else studio on lunch, work and the hours in between: what we pack, what we leave out, and how to look after the bag.`（138） |
| title1（H1） | `Field notes.` | 保留（品牌栏目，不需要品类词） |
| title2（H2） | 1 个 lead 标题 | 补栏目 H2：`Lunch, work and the hours between.` |

**先写 3 篇（90 天内）**

| 优先级 | slug | 主词 | title1（H1） | title2（H2）序列 | 内链 |
| --- | --- | --- | --- | --- | --- |
| 1 | `/journal/best-lunch-bag-for-nurses` | `best lunch bag for nurses` | `Best lunch bag for nurses: what a 12-hour shift actually needs` | `What a 12-hour shift needs` / `15L or 25L for a shift?` / `What to pack` / `What it does not do` / `The short answer` | `/lunch-bag-for-work`、25L |
| 2 | `/journal/how-to-keep-lunch-cold-without-an-ice-pack` | `how to keep lunch cold without ice pack` | `How to keep lunch cold without an ice pack` | `Start cold` / `Use the freezer` / `Pack dense food` / `Keep it out of the sun` / `When an ice pack is the answer` | `/help`、`/lunch-bag` |
| 3 | `/journal/15l-vs-25l-which-lunch-bag-size` | `15l vs 25l lunch bag` | `15L vs 25L: which lunch bag size for work, gym and travel` | `Capacity` / `Dimensions` / `What fits` / `Work, gym, travel` / `Verdict` | `/sizes`、两个 SKU |

后 3 篇：`/journal/lunch-bag-for-the-gym-and-office`、`/journal/how-to-clean-a-peva-lunch-bag`、`/journal/what-to-pack-for-a-12-hour-shift`。

**文章模板**

- 开头 40 词内给答案；不要“In this article we will…”。
- 每篇 800–1,200 词；H2 4–6 个；每个 H2 第一句是答案。
- 作者 `Little Else Studio`，日期；`BlogPosting` schema；结尾回链 hub 或 SKU。
- `best` 类文章必须写评选标准（容量、内衬、清洁、肩带），不编排名；不写“#1”。

---

## 5. 结构化数据：现状与建议

| 页面 | 现在 | 建议 | 原因 |
| --- | --- | --- | --- |
| `/` | 无 JSON-LD | `Organization` + `WebSite`（全站 @id） | 品牌实体、站点名 |
| `/little-else` | Organization + WebSite + WebPage + FAQ | 把 WebPage 改成 `AboutPage`；Organization.logo 用 PNG | 语义更准 |
| `/lunch-bag` | Product + FAQ + Breadcrumb | 保留 Product；FAQ 可留可删 | Product 仍有效；FAQ 富结果已下线 |
| `/shop/lunch-bag-15l` | **无 JSON-LD** | `Product` + `BreadcrumbList` +（可见 FAQ 时）`FAQPage` | 商品页没有 Product schema 是当前最大的结构化数据缺口 |
| `/shop/lunch-bag-25l` | **无 JSON-LD** | 同上 | 同上 |
| `/shop` | 无 | `CollectionPage` + `ItemList` + `BreadcrumbList` | 集合页语义 |
| `/lunch-bag-for-work` | WebPage + FAQ + Breadcrumb | 保留 | 已有 |
| `/sizes` | 无 | `WebPage` + `BreadcrumbList` +（FAQ） | 工具页语义 |
| `/help` | 无 | `WebPage` + `BreadcrumbList` +（FAQ） | 帮助页语义 |
| `/tiktok-shop` | WebPage + ItemList + FAQ + Breadcrumb | 保留 | 已有 |
| `/journal/:slug` | 只有 `type: "article"`，无 JSON-LD | `BlogPosting` + `author` + `datePublished` + `BreadcrumbList` | 文章实体、E-E-A-T |
| `/journal` | 无 | `Blog` + `ItemList` | 栏目语义 |

**Product schema 要点（PDP）**

- `name` 用商品真名（建议先命名：15L = `The Everyday Lunch Bag`，25L = `The Long Day Lunch Bag`）。
- `image` 至少 3 张；`sku` 用 `LE-LB-15-BLACK` 这类稳定 SKU。
- `offers` 用 3 个 `Offer`（Black / Grey / Navy），每个有 `price`、`priceCurrency: USD`、`availability`、`itemCondition`、`url`。
- `additionalProperty`：Capacity、Dimensions、Material、Care。
- 不要加没有真实数据的 `aggregateRating` / `review`。

**FAQ schema 说明**：2026-05-07 起 FAQ 富结果不再展示。`FAQPage` 不是“错误”，但也不是“优化点”；页面上的 FAQ 文字本身仍然有价值（用户 + AI 摘要）。如果 FAQ 只是为了 schema 而存在、答案又很短，删掉比留着好。

---

## 6. 技术层：SPA 的 8 个真实短板

### 6.1 首屏 HTML 只有一份通用 meta（已解决）

之前所有路由的初始 HTML 都是 `index.html` 里的同一份 `<title>`、description、`og:title`、`og:image`；路由切换后由 `applySeo()` 在浏览器里改。社交平台、部分 AI 抓取器和 Google 的首次渲染都可能看不到各页 head。

**已落地（2026-12-05）**：`npm run build` 现在依次执行：

1. `vite build` 出客户端产物；
2. `vite build --ssr src/entry-server.tsx` 出 SSR bundle；
3. `node scripts/prerender.mjs` 用 `renderToString` 把 15 条公开路由写成 `dist/<route>/index.html`，并把 `seoForPath()` 生成的 title / description / canonical / OG / JSON-LD 注入 `<!-- SEO_START -->` 区块。

`wrangler.jsonc` 用 `html_handling: "drop-trailing-slash"`：`/lunch-bag` 直接读 `dist/lunch-bag/index.html`，`/lunch-bag/` 307 到无尾斜杠版本。`src/main.tsx` 对已有静态 HTML 用 `hydrateRoot`，没有则回退到 `createRoot`。新增页面时同步 `scripts/prerender.mjs` 的路由表。

### 6.2 未知路由是 soft 404

`parsePath()` 对任何不认识的路径都返回 `{ name: "home" }`，于是 `/foo` 渲染首页、返回 200、canonical 指向 `/`。这是 soft 404 / 重复首页。

**修法**：加 `not-found` 路由，渲染 404 内容；`applySeo` 里设 `robots: noindex,follow`；能在托管层返回 404 就返回 404（Cloudflare Pages 需要 Worker / `_redirects` 配合，纯 SPA 至少先 noindex）。

### 6.3 该是链接的地方用了按钮

这些地方 Google 抓不到：

- `LunchBagSeoPage` 尺寸表里的 `15L` / `25L` 行、`View 15L`。
- `BrandSeoPage` 的 `Shop the insulated lunch bag`、`Read the insulated lunch bag guide`。
- `HomePage` 的 `Shop the collection`。
- `HelpPage` 的目录按钮（页内跳转可以保留按钮，但“Clean / Food”这类不该是唯一入口）。

**修法**：改成 `<a href="/shop/lunch-bag-15l">`，`onClick` 里 `preventDefault()` 后走 `navigate()`；样式不变。

### 6.4 sitemap 缺少 `lastmod`

`public/sitemap.xml` 只有 `<loc>`。Google 不要求 `changefreq` / `priority`，但 `lastmod` 有助于判断更新。每次发版给改动页面加日期；Journal 新文章发布时补 `<loc>`。

### 6.5 `og:image` 与静态 head 不一致

预渲染后每页静态 HTML 都有自己的 `og:image`（PDP 用产品图，其余用 `/images/og-lunch-bag.jpg` 或 `/images/og.jpg`）。建议保持 1200×630。

### 6.6 `/shop` 与 `/` 的文案承诺了未上架品类

`/shop` title 写 `Yoga Socks & One-Pieces`，`/` description 写 `lunch bags, yoga socks and one-pieces`，但 Yoga / One-pieces 是 `hidden: true`，不在商品卡、筛选、搜索、PDP、sitemap。**搜索结果与落地页不一致**，会拉低相关性/信任。

**修法**：在售只有午餐包期间，title/description 只写午餐包；上架后再改回来。

### 6.7 `/products/:id` 兼容别名返回 200

canonical 已指向 `/shop/:id`，但别名本身仍可访问。更干净的做法是 301 到 `/shop/:id`；纯 SPA 可先 `history.replaceState` 到新路径，或托管层重定向。

### 6.8 Organization logo 是 SVG

Google 的 logo 指引建议可抓取的位图（PNG/JPG），至少 112×112；SVG 不是所有场景都支持。补一张 512×512 PNG。

---

## 7. 30 / 60 / 90 天执行表

| 时间 | 动作 | 产出 | 验收 |
| --- | --- | --- | --- |
| 第 1 周 | 改 `/`、`/shop`、`/sizes`、`/help` 的 title1 / title2（§4） | 4 个页面的 head 与首段 | 4 个 URL 的 title/desc 唯一；GSC 抓取无异常 |
| 第 1 周 | PDP 补 `Product` + `BreadcrumbList` | 2 个 SKU 页有 schema | Rich Results Test 通过 |
| 第 2 周 | 修 soft 404；按钮改链接；sitemap 加 lastmod | 技术项清零 | `/foo` 不再返回首页 200 |
| 第 3–4 周 | ~~预渲染 15 条路由~~（已完成） | 静态 head + body | `curl` 直接看到各页 title/OG/H1 |
| 第 5–8 周 | Journal 第 1–3 篇（护士 / 保冷 / 15L vs 25L） | 3 篇 + Article schema | GSC 收录；内链到 hub / SKU |
| 第 9–12 周 | 产品命名；Journal 第 4–6 篇；`/help` FAQ 重组 | 命名上线、3 篇 | 品牌词 + 产品名词有曝光 |
| 90 天后 | 看 GSC query：`15l`、`peva`、`cold`、`wipe clean`、`durable`、`nurse` | 决定是否加 `/insulated-lunch-bag` 专题 | 不与 `/lunch-bag` 自噬 |

---

## 8. 验收指标

**GSC（每 2 周）**

- 收录：`site:littleelse.club` 的核心页是否都在；`/shop/:id` 是否被收录。
- Query：20 个目标词（`insulated lunch bag`、`15l lunch bag`、`peva lunch bag`、`leak proof lunch bag`、`lunch bag for work`、`lunch bag for nurses`、`how to clean lunch bag`…）的曝光/点击/平均排名。
- CTR：有曝光没点击的页面，优先改 title / 首段，不加新页。
- Core Web Vitals：LCP ≤ 2.5s、INP ≤ 200ms、CLS ≤ 0.1（75 分位）。

**AI 可见性（每月）**

- 固定 10 个问题，在 Google AI Overview、ChatGPT、Perplexity 各查一次，记录是否引用本站、引用的是哪一页。
- 不追求“被引用”的保证；Google 明确说没有特殊文件/标记，重点是页面可索引、文本可读、首段有答案。
- AI 引用的落地页优先补：`/lunch-bag`、`/help`、`/sizes`、Journal 3 篇。

**转化**

- GTM 里给 `/shop` → TikTok Shop 的 `Buy` 点击打事件，按来源（organic / TikTok / direct）分。
- 看非品牌自然点击，不看词数；看 `/shop` 出站点击，不看“收录了多少词”。

---

## 9. 参考来源

**Google 官方**

- [Influencing title links in Google Search](https://developers.google.com/search/docs/appearance/title-link)
- [AI features and your website](https://developers.google.com/search/docs/appearance/ai-features)
- [Optimizing your website for generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [Creating helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [Link best practices](https://developers.google.com/search/docs/crawling-indexing/links-crawlable)
- [Search documentation updates（FAQ 富结果下线）](https://developers.google.com/search/updates)

**行业 / 数据**

- [Search Console Help: data anomalies（FAQ 2026-05-07）](https://support.google.com/webmasters/answer/6211453)
- [Search Engine Land: Google to no longer support FAQ rich results](https://searchengineland.com/google-to-no-longer-support-faq-rich-results-476957)
- [Search Engine Land: title tags guide（76% 改写）](https://searchengineland.com/guide/title-tag)
- [Yoast: how to use headings](https://yoast.com/how-to-use-headings-on-your-site/)
- [Yoast: keyword cannibalization](https://yoast.com/keyword-cannibalization/)
- [Shopify: ecommerce product page SEO（2026）](https://www.shopify.com/blog/ecommerce-product-page-seo)

---

## 附：一页速查

```text
每个页面只回答 1 个主词 + 6 个问题：
  主词 → title（前 30 字符）/ H1（前 5 词）/ 首段（前 50 词）
  6 个问题 → 5–8 个 H2；每个 H2 第一句就是答案
  证据 → 尺寸 / 材质 / 结构 / 清洁方式（每 50 词 1 个具体名词）
  边界 → “它不做什么”（每页 1 段）
  内链 → 描述性锚文本，指向 owner 页面
  结尾 → 1 个 CTA + 1 个下一步

不要：
  × 一页 3 个主词
  × title / H1 / og:title 说三件事
  × 固定保温小时数 / cup holder / BPA free / viral
  × 为 FAQ 富结果写 FAQ（已下线）
  × 给每个职业建页
```

