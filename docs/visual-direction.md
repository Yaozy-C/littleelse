# Visual direction — Little Else

当前方向（2026-12-01，品牌主页重做）。更早的 SaaS 式冰蓝渐变、暖纸衬线方案均已废弃。

## 一句话

**The little else is the point.** 一个干净、直接、带一点功能感的配饰品牌。店铺覆盖午餐包、瑜伽袜、连体裤等品类；午餐包只是其中一个品类。品牌主页先讲品牌和品类，不把午餐包当成品牌全部。

## 色板

| Token | 值 | 用途 |
| --- | --- | --- |
| `--paper` | `#ffffff` | 页面底色 |
| `--paper-2` | `#f2f8fd` | 说明块、浅色分区 |
| `--surface` | `#f7fafc` | 卡片内衬 |
| `--stone` | `#e9f4fb` | 商品图衬底，冰蓝 |
| `--ink` | `#0b1f33` | 正文，深海军蓝 |
| `--blue-deep` | `#0d4fae` | 页脚，品牌深钴蓝 |
| `--ink-soft` | `var(--ink)` | 次级正文，与正文同色，不再用灰 |
| `--muted` | `var(--ink)` | 标签、说明，用字号/字重/蓝色区分，不用灰 |
| `--line` | `#dbe7f0` | 分割线 |
| `--line-strong` | `#bcd2e4` | 强分割线 |
| `--blue` | `#1c5bd8` | 首页 hero、CTA band、链接、选中态 |
| `--blue-deep` | `#0d4fae` | hover |
| `--aqua` | `#94d6ea` | 字标点、小记号 |

没有橄榄绿、酒红、黄铜或粉彩。商品为 Black / Grey / Navy；Navy 是商品色，不是界面色。

## 字体

- 只使用 **Switzer**（400–700，Fontshare），自托管，运行时无远程字体请求。商品卡名称/价格用更大字号。
- 品牌字标是定制的 `little else.` 重轮廓，句点与 i 点用品牌蓝；首页 hero 直接用这个字标做巨幅主视觉。
- H1/H2：600 字重，字距 `-0.05em`，行高 0.92–0.96。
- 正文：15–16px，行高 1.75。
- 标签：8–9.5px 大写 + `0.16em` 字距。
- 没有衬线字体，也没有斜体装饰；品牌感来自字标、钴蓝色块和干净的排布，而不是字体混搭。

## 图形与图片

- **Hero**：左右分栏——左侧钴蓝品牌面板（巨幅白色字标 + `le.` 印章 + 一句定位 + 一个入口），右侧 **Unsplash campaign 图**（Megan Ruth 的女性人像 + 花束，按原图比例完整展示，不裁头；不是产品 packshot）。首屏不出现孤立的产品图。
- **产品**：只在 hero 之后出现；真实实拍、冰蓝衬底、2px 直角；不加投影。
- **横幅**：全幅实拍，保留自然颜色 + 细颗粒；与钴蓝标签带形成硬切换。
- **记号**：eyebrow 前是一段 14px 钴蓝横线；字标点是浅水蓝；没有圆点贴纸、徽章或跑马灯。
- **动效**：180–260ms hover/transition；无自动播放。

## 版式

- 正文最大 **2080px**，桌面边距 `clamp(24px, 3.2vw, 64px)`，移动端 18–24px；说明页 1680px。
- **Header 一行**：字标 + 居中导航 + Search 文本按钮，直接贴顶；移动端收为 logo / search icon / menu。
- **Landing `/`**：分栏品牌 hero（钴蓝字标 + campaign 人像）→ 三个品类入口（Lunch / Yoga / One-pieces，真实摄影，一张图一个品类）→ 钴蓝 What we leave out 标签带 → 页脚。首页不写长文案、不放商品规格/商品卡/packshot；品牌故事放在 `/story` 与 `/journal`。
- **Shop `/shop`**：The collection masthead（左侧大标题 + 右侧品类索引 All / Lunch / Yoga / One-pieces，带数量）；14 张商品卡（Lunch 真实，Yoga / One-Pieces 占位商品）；商品卡左对齐、文字链 `Buy ↗`（直接打开 TikTok Shop 商品页）；点卡片打开 quick-view 弹窗（尺寸/颜色 + Buy on TikTok Shop + Material / Dimensions），不跳页，PDP 路由保留给直接访问与 SEO；占位商品显示 Coming soon，弹窗有明确的 placeholder note。
- **Story `/story`**：Our story masthead（大标题 + 说明 + 印章）、女性 campaign 图 + manifesto、三个短原则、全幅静物、工作室手记、包装、钴蓝短标签带、品牌 CTA；不放商品特写/商品区块。
- **Journal**：Field notes masthead（左侧大标题 + 右侧说明/Issue）+ lead story（4:5 campaign 图 + 标题/摘要）+ 两条 notes；4:5 实拍，单篇长文、quote、下一篇。Journal 不堆午餐包商品图。
- **PDP**：四视图、配色/尺寸、Buy on TikTok Shop、材质护理、尺寸对比、FAQ；矩形按钮、2px 圆角、冰蓝衬底。
- 细 1px 冷灰分割线；无卡片投影；页脚用品牌深钴蓝 `#0d4fae`，与亮钴蓝 code band 区分。
- 移动端单列；商品页滚动 520px 后出现底部 Buy 条，接近页脚时隐藏。

## 2026-12-01 这一轮的关键判断

- 暖纸 + 衬线 + 黄铜 + 大留白是典型的“AI 编辑风”，看着精致但不像一个真实品牌；而且 brand homepage 放一只午餐包，逻辑上把产品当成了品牌。
- 这一版把品牌主页的权力交还给字标和一句定位：**先让人记住 Little Else，再让人看到 lunch bag**。
- 字体使用 Switzer，颜色回到白 / 冰蓝 / 钴蓝；不再用 beige、serif、brass。
- 左侧不再堆规格和段落：hero 只有一句 “Accessories for the hours in between.” 和一个 shop 入口；规格放到 Shop / PDP。

## 2026-12-02 品类结构

- 品牌不是午餐包品牌：首页用 **Lunch / Yoga / One-pieces** 三个品类入口，午餐包只占三分之一，不再用长文描述它。
- 首页不写 manifesto 段落；The little else is the point 由 hero 字标和 What we leave out 承担，故事留给 `/story`、`/journal`。
- Shop 是 collection 页：品类筛选 + 商品卡；Lunch 是真实数据，Yoga / One-pieces 是占位商品，图片/SKU/价格为演示值，PDP 明确说明。
- 品类图用真实摄影：Lunch = 桌面静物（Mary Skrynnikova），Yoga = 黑色连体衣动作（cottonbro studio），One-pieces = 黑白连体裤（FOTOGRAFÍA EDITORIAL）。

## 品牌资产

- **字标**：定制矢量字标（不依赖 webfont）；i 点与句点改成品牌蓝，header / 包装共用同一路径。
- **印章**：`le.` 圆形 seal，环文 `LITTLE ELSE · THE LITTLE ELSE IS THE POINT`；用于首页 hero、钴蓝标签带、story 水印。
- **包装**：`public/brand/mailer.svg`、`hangtag.svg`、`label.svg`；Story 页 “In the box” 展示 mailer / hangtag / woven label。
- **摄影**：
  - Campaign：真实产品图，自然颜色 + 细颗粒；用于品牌静物带。
  - Journal：真实 campaign 4:5，保持低饱和与细颗粒；不再使用产品 packshot。
  - Product：真实颜色 + 冰蓝衬底 + 1:1 / 4:3，不加颗粒，避免影响判断颜色。

## 内容原则

1. **先回答购买问题**：尺寸、容量、装得下什么、材质、护理、配送、退换。
2. **说具体的**：避免空泛的“生活方式”措辞。
3. **不编造社会证明**：没有评价、媒体、销量、认证。
4. **诚实标注演示**：概念图、样例材质、演示价格在页脚与详情页注明。
5. **品牌页讲精神，产品页讲规格**：`/story` 回答“为什么是配饰 / 为什么是 Little Else”；`/shop` 与 PDP 回答“买哪只、装什么、多少钱”。
6. **内容要有深度**：首页不只是 hero；用三个品类入口和 What we leave out 形成可逛的层级，深度放到 `/story` 与 `/journal`。

## 素材

- `public/images/real/` 为商品实拍（front / open / pocket / in use / packed）。
- `public/images/campaign/` 为真实 campaign / 品类照：`woman.jpg`、`table.jpg`（Unsplash License，Megan Ruth / Mary Skrynnikova）、`yoga.jpg`（Pexels License，cottonbro studio）、`one-piece.jpg`（Unsplash License，FOTOGRAFÍA EDITORIAL）；仅用于品牌叙事与品类入口。
- `docs/assets/` 保留旧概念图 PNG 源文件，不参与构建。
- 商品图为 TikTok Shop 实拍素材，仍属演示；Yoga / One-pieces 使用占位图 + 假 SKU/价格，只用于把 Shop 结构做完整，不代表真实库存。不复制竞品照片、商标、文案或包装。
