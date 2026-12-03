# Little Else

配饰品牌的独立站演示项目。Little Else 做的是“日常里那一点不必要、但让你觉得像自己的东西”；店铺会覆盖午餐包、瑜伽袜、连体裤等配饰，午餐包只是其中一个品类，不是品牌全部。

品牌精神：**The little else is the point.**
> The main thing gets you through the day.  
> The little else makes it yours.

结构上把 **storefront、品牌页、产品页、Journal** 分开：

- `/` 是 landing page：分栏品牌 hero（钴蓝字标 + campaign 人像）、Lunch / Yoga / One-pieces 三个品类入口、What we leave out。首页不放长文案、商品规格或商品卡。
- `/story` 是品牌页：讲“为什么配饰重要、我们为哪些时刻做东西、我们相信什么样的安静”，不出现商品网格和价格。
- `/journal` 是内容页：三条 Field notes（Design / Studio / One-pieces），`/journal/:slug` 是单篇；Journal 是品牌编辑内容，不是午餐包博客。
- `/shop` 是 collection 页：品类筛选 + 6 张商品卡（15L / 25L × 三色），午餐包是真实商品数据。Yoga / One-pieces 是占位商品，数据保留但用 `hidden: true` 暂不上架：不出现在商品卡、筛选计数、搜索、PDP 路由和 sitemap 里。
- `/shop/:id` 是单品详情；旧的 `/products/:id` 保留为兼容别名。

首页是 landing，不在首屏堆完整商品网格；选购动作集中到 `/shop`，品牌叙事在 `/story`，规格在 `/shop/:id`。

站点 header 为一行：字标 + 居中主导航 + Search 文本按钮，视觉上尽量少 chrome；顶部公告条已移除。`/shop` 顶部是 The collection + 品类筛选，下面直接进入三列商品卡。

## 视觉方向

- **底色**：纯白 `#ffffff`，冰蓝 `#eaf4fb`；正文深海军蓝 `#0b1f33`；页脚改用品牌深钴蓝 `#0d4fae`。
- **强调色**：钴蓝 `#1c5bd8`，深一档 `#0d4fae`，浅水蓝 `#94d6ea`。
- **字体**：只使用自托管的 **Switzer**（400–700，Fontshare）与定制字标；运行时无远程字体请求。商品名称/价格比上一版更大，优先保证可读性。
- **字标**：小写 `little else.`，无衬线粗体，i 点 / 句点蓝色；首页 hero 直接以字标为主视觉。
- **品牌资产**：定制 `little else.` 矢量字标（不依赖 webfont，蓝色 i 点 / 句点）+ `le.` 圆形印章 + 钴蓝短标签带；包装为 `mailer / hangtag / woven label` 三件套；钴蓝只属于品牌层。
- **摄影风格**：使用真实产品图；横幅保留自然颜色 + 细颗粒；Product 保持真实颜色、冰蓝衬底，不加颗粒。
- **商品图**：使用 TikTok Shop 实拍原图（`public/images/real/`），正面图放在冰蓝衬底上使用 multiply 融合，细节/场景图保留原背景。首页 Hero 是**钴蓝字标面板 + campaign 图（Megan Ruth 的女性人像 + 花束，不是 packshot）**；首页不出现商品 packshot。Shop 使用 The collection + 品类筛选 + 6 张商品卡；Journal、Story 也使用实拍。
- **版式**：品牌主页是一个品类索引：钴蓝色块 + 巨大字标 + 一句定位 + 三个品类图（Lunch / Yoga / One-pieces）+ What we leave out。首页不出现长文案、商品规格或商品卡；品牌故事放在 `/story` 和 `/journal`。Shop 商品卡点开是 quick-view 弹窗，可选尺寸/颜色后点 Buy 直接跳 TikTok Shop，不跳站内页。正文最大 2080px，说明页 1680px；主按钮为深色直角按钮，商品卡用文字链 `Buy ↗`。
- **商品色**：**Black / Grey / Navy** 三种。品牌蓝只属于界面层，商品 Navy 是深海军蓝，不用于品牌元素。商品图为 TikTok Shop 实拍原图（`public/images/real/`），细节图为 Grey 色。

详细规范见 `docs/visual-direction.md`，动效节奏见 `docs/motion.md`，本轮验收见 `design-qa.md`。

## 页面与内容

| 路由 | 内容 |
| --- | --- |
| `/` | **Landing**：分栏品牌 hero（钴蓝字标 + campaign 人像）、Lunch / Yoga / One-pieces 三个品类入口、What we leave out（四个极短标签）；不放长文案、商品规格或商品卡 |
| `/little-else` | **品牌 SEO 页**：Little Else 是什么、为什么做午餐包、品牌标准、包装、FAQ、站内互链 |
| `/lunch-bag` | **午餐包 SEO 页**：15L / 25L 对比、PEVA 内衬、防漏、容量、装得下什么、材质护理、FAQ、Product/FAQ/Breadcrumb schema |
| `/story` | **品牌页**：Our story masthead、女性 campaign 图 + manifesto、三个品牌原则、全幅静物、工作室手记、包装、What we leave out、品牌 CTA；没有商品网格、产品特写或价格 |
| `/journal` | **Field notes**：Editorial masthead + lead story + 两条 notes；What we leave out / Why a lunch bag / One piece, one decision；`/journal/:slug` 为单篇 |
| `/shop` | **Collection 页**：The collection masthead + 右侧品类索引（只显示有货的品类，带数量）；6 张午餐包商品卡（15L / 25L × 三色）；点卡片打开 quick-view 弹窗（尺寸/颜色 + Buy + 材质/尺寸；描述只留一行 subtitle），不跳页；PDP 路由保留给直接访问与 SEO |
| `/shop/:id?color=` | 单品详情：四视图、配色/尺寸、Buy、装载清单、材质与护理、尺寸对比、FAQ、移动端滚动 Buy 条 |
| `/sizes` | 尺寸指南：完整对比表、装载测试、测量示意图、使用场景 |
| `/help` | 帮助中心：Help masthead + 可点击的 care index；配送、退换、护理、食品与保温、订单、FAQ、Contact；正文 15.5px，不再用小号 tab |

导航：Shop / Journal / Our story / Help；搜索为全站固定元素。Sizes 从主导航移出，保留在页脚、Shop 与 PDP。

路由规划：

```text
/                    Landing page
/shop                选购页（listing + quick view + Buy）
/shop/:id            单品详情
/little-else         品牌 SEO 页
/lunch-bag           午餐包 SEO 页
/story               品牌页
/journal             Field notes 列表
/journal/:slug       单篇
/sizes               尺寸指南
/help                帮助与政策
```

`/products/:id` 为旧链接兼容别名，内部指向同一单品页。

## SEO

- `/little-else` 与 `/lunch-bag` 各自有独立 `title`、description、canonical、Open Graph；页面本身不是重复的 Shop/Story。
- 结构化数据：品牌页 Organization + WebSite + WebPage + FAQPage；午餐包页 Product（含 15L / 25L 两个 size variants，各含三色价格区间）+ FAQPage + BreadcrumbList。
- 开发与客户端导航都通过 DOM 更新 head；这是纯前端站点，没有服务端注入，爬虫需要执行 JS 才能看到各页的 title、description、canonical 和 schema。
- `public/sitemap.xml`、`public/robots.txt` 是静态文件，随构建原样发布；sitemap 覆盖所有可直达路由。上线前把里面的占位域名 `littleelse.com` 换成真实域名，并同步设置 `VITE_SITE_URL`。
- 品牌词 / 品类词的分层、页面映射与待确认数据见 `docs/seo-keywords.md`。
- FAQ 内容与 JSON-LD 来自同一份 `shared/seo.ts`，避免页面与 schema 不一致；不添加虚构评分、评价或认证。

SEO 页截图见 `docs/qa/desktop-seo-brand.jpg`、`docs/qa/desktop-seo-lunch.jpg`。

## 商品数据

午餐包是真实商品数据；Yoga（瑜伽袜）与 One-pieces（连体裤）是占位商品，图片、SKU、价格都为演示值，等真实资料替换。**这两位目前标了 `hidden: true`，全站不展示**；去掉标记即可重新上架。午餐包两个容量、三种颜色：

- 15L — 30 × 22 × 23 cm — 从 $13.37 起（Black $15.86 / Grey $13.37 / Navy $13.59）
- 25L — 35 × 28 × 28 cm — 从 $13.59 起（Black $16.99 / Grey $13.59 / Navy $14.16）
- 三种颜色：**Black**、**Grey**、**Navy**。
- Oxford 布外层 + 防漏 **PEVA** 内衬，可拆可调肩带，前拉链袋、侧网袋与盖内网袋；25L 额外有餐具固定带。
- 商品图、容量、尺寸、颜色与价格取自品牌 TikTok Shop 商品页（2026-11 抓取）；库存仍为演示数据。
- 每个尺寸都有装载清单、适用场景、重量和材质样例。

占位商品（仅用于 Shop / PDP 结构演示，数据为虚构）：

- **The Yoga Sock** — One size；Bone / Charcoal；$18。
- **The One-Piece** — S / M / L × Black / Olive；$98。
- 占位商品卡和 PDP 都显示 placeholder note；真实图片、SKU、材质与库存待补。

## 技术栈

- React 19 + TypeScript / TSX + Vite
- 纯静态前端：没有 Node 服务、没有数据库、没有 API；`npm run build` 产出的 `dist/` 可直接部署
- History API 路由：`/shop`、`/shop/:id`、`/story`、`/journal/:slug`；没有 hash，静态托管需要把未知路径 fallback 到 `index.html`
- 商品数据在 `shared/catalog.ts`，前端直接 import，不做运行时请求
- 订阅表单只写入浏览器 `localStorage`，不发请求、不发邮件
- Lucide 图标、原生 HTML `<dialog>`（键盘焦点管理及 Escape 关闭）
- 无 UI 框架、无运行时字体请求

## 本地启动

使用 Node.js 22.13 或更新版本（本项目在 Node.js 26 验证）。

```sh
npm install
npm run dev
```

前台：http://127.0.0.1:5173

## 构建及测试

```sh
npm run build
npm test
npm run preview
```

`npm run build` 只做类型检查并把静态文件输出到 `dist/`；`npm run preview` 在 http://127.0.0.1:4173 起本地静态预览（Vite 自带，仅用于验收）。把 `dist/` 放到任意静态托管即可上线；History 路由需要配置 fallback 到 `index.html`（Netlify `_redirects`、Vercel rewrites 或 Nginx `try_files`）。

测试覆盖商品目录与占位商品、订阅校验与去重、TikTok Shop 链接解析（含变体覆盖、只接受 http(s)）、跳转链接的 UTM 参数。

## 目录

```text
src/App.tsx                     路由、TikTok Shop 跳转、弹窗与全局状态
src/content.ts                  品牌文案、产品细节、场景、FAQ、帮助内容
src/journal.ts                  Field notes 文章数据
shared/tiktok-shop.ts           TikTok Shop 店铺/商品链接配置与跳转助手
shared/seo.ts                   SEO meta、FAQ、JSON-LD、页面 schema
src/components/HomePage.tsx     Landing 首页
src/components/BrandSeoPage.tsx 品牌 SEO 页 `/little-else`
src/components/LunchBagSeoPage.tsx 午餐包 SEO 页 `/lunch-bag`
src/components/BrandPage.tsx    品牌页 `/story`
src/components/JournalPage.tsx  Journal 列表
src/components/JournalPostPage.tsx Journal 单篇
src/components/JournalCard.tsx  Journal 卡片
src/components/ShopPage.tsx     Collection 页
src/components/ProductPage.tsx  商品详情页
src/components/SizeGuide.tsx    尺寸指南
src/components/HelpPage.tsx     帮助中心
src/components/Layout.tsx       页头、页脚、订阅
src/components/ProductCard.tsx  商品卡片（Buy 直跳）
src/components/BuyLink.tsx      统一 Buy 链接：有商品页直跳，无则 Coming soon
src/components/ProductImage.tsx 配色裁切与四个商品视图
src/components/SizeTable.tsx    尺寸对比表
src/components/Graphics.tsx     定制字标、品牌印章
public/brand/*.svg              字标、mailer、hangtag、woven label
src/components/Faq.tsx          FAQ 折叠列表
src/components/Modal.tsx        通用弹窗与搜索抽屉
src/lib/newsletter.ts           订阅校验、localStorage 去重
src/lib/seo.ts                  title/meta/canonical/JSON-LD 管理
src/styles.css                  视觉系统与响应式样式
shared/catalog.ts               商品、配色、容量与价格配置
tests/                          纯逻辑单测（商品目录、订阅、TikTok Shop 链接）
public/sitemap.xml              静态 sitemap（域名需手动替换）
public/robots.txt               静态 robots.txt
public/fonts/                   自托管 Switzer（Fontshare，ITF Free Font License）
public/images/                  商品图；real/ 为 TikTok Shop 实拍，其余为概念图
docs/assets/                    商品图 PNG 源文件（不参与构建）
docs/references/                竞品截图与历史参考
docs/qa/                        本轮验收截图与方向板
```

## 购买：Buy 直接跳 TikTok Shop

站点没有购物袋，也没有结算。所有购买动作都是同一个 `BuyLink`：打开对应商品的 TikTok Shop 页面，用户在那边选规格、付款。出现位置：

- Shop 商品卡：`Buy ↗`（每张卡对应一个颜色）。
- Quick view：选尺寸/颜色后点 `Buy on TikTok Shop`。
- PDP：主按钮 + 移动端底部滚动条。
- 页脚：`TikTok Shop`（店铺首页）。
- 没有任何链接的占位商品显示 `Coming soon`，不会产生死链。

跳转细节：

- 桌面端新标签打开，手机端当前页打开（更可能唤起 TikTok App）。
- 链接追加 `utm_source=littleelse&utm_medium=referral&utm_campaign=...`，方便在 TikTok Shop 后台区分站外流量；`vt.tiktok.com` 短链不加参数。
- 尺寸、颜色无法通过 URL 传给 TikTok Shop，用户需在商品页重新选一次。这是平台限制，不是实现取舍。
- 运费、税费、优惠、退货由 TikTok Shop 结算时决定，所以站内不显示运费和免运费进度条；PDP 写 “Shipping & taxes calculated in TikTok Shop”。
- 两边价格要手动保持一致：改价时同时更新 `shared/catalog.ts` 与 TikTok Shop。

配置集中在 `shared/tiktok-shop.ts`：

- `TIKTOK_SHOP_STORE_URL`：店铺页。当前为 `https://shop.tiktok.com/us/store/little-else/7494812022539388400`。
- `TIKTOK_SHOP_PRODUCT_LINKS`：按商品 id 配置。字符串对所有颜色生效；按变体 id 的对象可以给每个颜色单独链接；留空则该商品显示 `Coming soon`。
- 链接从 TikTok Shop 卖家后台 → 商品 → 分享/复制链接获取。`shop.tiktok.com/us/pdp/<slug>/<productId>` 与 `vt.tiktok.com` 短链都能用。
- 当前 15L / 25L 共用同一个 TikTok Shop 商品页（规格在 TikTok Shop 内选）；Yoga Sock 与 One-Piece 是占位商品，没有链接，且标记为 hidden 暂不展示。

## 数据与订阅（无后端）

站点没有服务端：没有 API、没有数据库、没有 Node 运行时。商品直接来自 `shared/catalog.ts`，页面 import 后渲染；支付与履约仍在 TikTok Shop 完成。

页脚订阅表单全部在浏览器里完成：`src/lib/newsletter.ts` 校验邮箱与同意勾选，把规范化后的地址写进 `localStorage`（键 `little-else:subscribers`）并去重。它不发请求、不发邮件、不上传任何数据；清空浏览器存储即可重置。浏览器禁用存储时，表单会给出对应提示。

唯一的环境变量是 `VITE_SITE_URL`（可选）：设置后用真实域名生成 canonical / OG，否则用 `window.location.origin`。`public/sitemap.xml`、`public/robots.txt` 是手写静态文件，上线前把占位域名 `littleelse.com` 换成真实域名。

## 演示边界

- 品牌名称、经营服饰与包袋、品类范围（午餐包、瑜伽袜、连体裤）来自用户资料。午餐包是真实商品数据；Yoga / One-pieces 是占位商品（占位图、假 SKU/价格），只为把 Shop 的商品卡和购买动线做完整，不代表真实库存。品牌语气、品牌页与产品页文案按“配饰品牌 / the little else is the point”的方向重写。
- 商品主图、容量、尺寸、颜色与价格来自品牌 TikTok Shop 商品页（2026-11 抓取）；库存为演示数据；运费与税费以 TikTok Shop 结算页为准。首页、Story、Journal 的图已改用真实 campaign 图；Journal 不再使用午餐包 AI 商品图。包体材料、保温时长、食品接触安全等最终参数尚未确认，页面中以 “sample specification / to be confirmed” 标注。
- 没有虚构的用户评价、媒体报道、销量或环保认证。信任来自产品信息、护理与退换说明、尺寸对比和透明的演示状态。
- 站点不收款、不发货、不发订单邮件；支付、配送、退换都在 TikTok Shop 完成。订阅只写在本浏览器的 `localStorage`，不上传、不发送邮件。请使用虚构信息测试。
- 实际营业前需补齐横版高清实拍、真实库存与参数，确认 TikTok Shop 各商品链接与价格一致，接入邮件与真实库存系统，确定税费、目标市场、配送与退货条款、正式隐私政策，并根据部署环境配置域名和 HTTPS。

## 字体与素材

- Switzer 通过 Fontshare 发布（ITF Free Font License），字体文件自托管于 `public/fonts/switzer-*.woff2`；许可说明见 [Fontshare License](https://www.fontshare.com/licenses/itf-ffl)。
- 商品实拍原图取自品牌 TikTok Shop 商品页；首页、Story、Journal 也使用同一组实拍。首页 campaign 图使用 Unsplash（Unsplash License）：
  - `woman.jpg` — Megan Ruth, [Unsplash](https://unsplash.com/photos/OEgXV7S8lhI)
  - `table.jpg` — Mary Skrynnikova, [Unsplash](https://unsplash.com/photos/Kj07YZw3QbM)
  - `yoga.jpg` — cottonbro studio, [Pexels](https://www.pexels.com/photo/6800239/)
  - `one-piece.jpg` — FOTOGRAFÍA EDITORIAL, [Unsplash](https://unsplash.com/photos/IimYVprKvsQ)
  - `story-woman.jpg` — Marina Nazina, [Unsplash](https://unsplash.com/photos/jVqcU33PxR8)
  - `story-still.jpg` — Jack Cole, [Unsplash](https://unsplash.com/photos/J-Td0wZ_FgA)
  - 历史概念图与 PNG 源文件保存在 `docs/assets/`，不再用于页面。
- 竞品参考截图仅用于设计研究，不在页面中引用；没有复制他站照片、商标、文案或包装资产。
