# Little Else

配饰品牌 Little Else 的官方独立站。Little Else 做的是“日常里那一点不必要、但让你觉得像自己的东西”；店铺覆盖午餐包、瑜伽袜、连体裤等配饰，午餐包只是其中一个品类，不是品牌全部。

站点是纯静态前端：商品数据随页面一起构建，购买与履约在 TikTok Shop 完成，站内不收款、不发货。

品牌精神：**The little else is the point.**
> The main thing gets you through the day.  
> The little else makes it yours.

结构上把 **storefront、品牌页、产品页、Journal** 分开：

- `/` 是 landing page：分栏品牌 hero（水漾蓝面板 + campaign 人像）、Lunch / Yoga / One-pieces 三个品类入口、What we leave out。首页不放长文案、商品规格或商品卡。
- `/story` 是品牌页：讲“为什么配饰重要、我们为哪些时刻做东西、我们相信什么样的安静”，不出现商品网格和价格。
- `/journal` 是内容页：三条 Field notes（Design / Studio / One-pieces），`/journal/:slug` 是单篇；Journal 是品牌编辑内容，不是午餐包博客。
- `/shop` 是 collection 页：品类筛选 + 6 张商品卡（15L / 25L × 三色），午餐包是在售商品。Yoga / One-pieces 尚未上架，数据保留但用 `hidden: true` 标记：不出现在商品卡、筛选计数、搜索、PDP 路由和 sitemap 里。
- `/shop/:id` 是单品详情；旧的 `/products/:id` 保留为兼容别名。

首页是 landing，不在首屏堆完整商品网格；选购动作集中到 `/shop`，品牌叙事在 `/story`，规格在 `/shop/:id`。

站点 header 为一行：字标 + 居中主导航 + Search 文本按钮，视觉上尽量少 chrome；顶部公告条已移除。`/shop` 顶部是 The collection + 品类筛选，下面直接进入三列商品卡。

## 视觉方向

- **底色**：纯白 `#ffffff`，浅水色底 `#f1f8f9`；正文深海军蓝 `#0b1f33`；页脚改用深水色 `#0a4b51`。
- **强调色**：潘通 2027 年度色水漾蓝 `#85ced1`（PANTONE 14-4812 Aqua Splash），用于 hero 面板、What we leave out 标签带和选中态，配深墨字；链接与 1px 记号用可读的深水色 `#12767d`，hover 到 `#0a4b51`。
- **字体**：只使用自托管的 **Switzer**（400–700，Fontshare）与定制字标；运行时无远程字体请求。商品名称/价格比上一版更大，优先保证可读性。
- **字标**：小写 `little else.`，无衬线粗体，i 点 / 句点默认深水色、hero 里为白色；首页 hero 直接以字标为主视觉。
- **品牌资产**：定制 `little else.` 矢量字标（不依赖 webfont，水色 i 点 / 句点）+ `le.` 圆形印章 + 水漾蓝短标签带；包装为 `mailer / hangtag / woven label` 三件套；品牌色只属于品牌层。
- **摄影风格**：使用真实产品图；横幅保留自然颜色 + 细颗粒；Product 保持真实颜色、浅水色衬底，不加颗粒。
- **商品图**：使用 TikTok Shop 实拍原图（`public/images/real/`），正面图放在浅水色衬底上使用 multiply 融合，细节/场景图保留原背景。首页 Hero 是**水漾蓝面板 + campaign 图（Megan Ruth 的女性人像 + 花束，不是 packshot）**；首页不出现商品 packshot。Shop 使用 The collection + 品类筛选 + 6 张商品卡；Journal、Story 也使用实拍。
- **版式**：品牌主页是一个品类索引：水漾蓝面板 + 巨大字标 + 一句定位 + 三个品类图（Lunch / Yoga / One-pieces）+ What we leave out。首页不出现长文案、商品规格或商品卡；品牌故事放在 `/story` 和 `/journal`。Shop 商品卡点开是 quick-view 弹窗，可选尺寸/颜色后点 Buy 直接跳 TikTok Shop，不跳站内页。正文最大 2080px，说明页 1680px；主按钮为深色直角按钮；商品卡价格与右下角的水漾蓝 `Buy ↗` 实心按钮同一行。
- **商品色**：**Black / Grey / Navy** 三种。品牌蓝只属于界面层，商品 Navy 是深海军蓝，不用于品牌元素。商品图为 TikTok Shop 实拍原图（`public/images/real/`），细节图为 Grey 色。

详细规范见 `docs/visual-direction.md`，动效节奏见 `docs/motion.md`，本轮验收见 `design-qa.md`。

## 页面与内容

| 路由 | 内容 |
| --- | --- |
| `/` | **Landing**：分栏品牌 hero（水漾蓝面板 + campaign 人像）、Lunch / Yoga / One-pieces 三个品类入口、What we leave out（四个极短标签）；不放长文案、商品规格或商品卡 |
| `/little-else` | **品牌 SEO 页**：Little Else 是什么、为什么做午餐包、品牌标准、包装、FAQ、站内互链 |
| `/lunch-bag` | **午餐包 SEO 页**：保温原理与冰袋用法、15L / 25L 容量对比、装得下什么、耐用结构、PEVA 内衬四步清洁、FAQ、Product/FAQ/Breadcrumb schema |
| `/lunch-bag-for-work` | **工作场景页**：通勤 / 办公桌 / 12 小时班 / 夜班 / 职业清单（护士、教师、工地、司机）/ 能力边界、8 条 FAQ、WebPage + FAQPage + BreadcrumbList schema |
| `/tiktok-shop` | **TikTok Shop 落地页**：美国官方店入口、15L / 25L listing、How to buy、站内与 TikTok Shop 分工、Find us、FAQ、WebPage/ItemList/FAQ/Breadcrumb schema |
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
/lunch-bag-for-work  工作场景页（通勤 / 办公桌 / 12 小时班）
/tiktok-shop         TikTok Shop 落地页（US）
/story               品牌页
/journal             Field notes 列表
/journal/:slug       单篇
/sizes               尺寸指南
/help                帮助与政策
```

`/products/:id` 为旧链接兼容别名，内部指向同一单品页。

## SEO

- `/little-else`、`/lunch-bag`、`/lunch-bag-for-work` 与 `/tiktok-shop` 各自有独立 `title`、description、canonical、Open Graph；页面本身不是重复的 Shop/Story。`/lunch-bag-for-work` 只收工作/轮班场景，不复述 `/lunch-bag` 的保温与清洁全文；`/tiktok-shop` 是 TikTok Shop 购买落地页，不复述午餐包规格。
- 结构化数据：品牌页 Organization + WebSite + WebPage + FAQPage；午餐包页 Product（含 15L / 25L 两个 size variants，各含三色价格区间）+ FAQPage + BreadcrumbList；两个 PDP（`/shop/lunch-bag-15l`、`/shop/lunch-bag-25l`）Product（3 个颜色 Offer）+ BreadcrumbList；工作场景页 WebPage + FAQPage + BreadcrumbList；TikTok Shop 页 WebPage + ItemList + FAQPage + BreadcrumbList。
- 构建时预渲染 15 条路由：`dist/index.html`、`dist/lunch-bag/index.html` 等静态文件里直接包含该页的 title、description、canonical、OG 和 JSON-LD，Google 不执行 JS 也能读到。客户端导航仍通过 DOM 更新 head；未命中的路径回退到 `index.html`，客户端 404 输出 `noindex,follow`。
- `public/sitemap.xml`、`public/robots.txt` 是静态文件，随构建原样发布；sitemap 覆盖所有可直达路由。当前正式域名为 `littleelse.club`；sitemap / robots 已按它写死，`VITE_SITE_URL` 也应为 `https://littleelse.club`。
- 品牌词 / 品类词的分层、页面映射与待确认数据见 `docs/seo-keywords.md`；284 词的扩展库、场景词矩阵与新增页面计划见 `docs/keyword-expansion.md`。
- 关键词的五层分类、一个意图一个 owner URL、title1（H1）/ title2（H2）/ 句子内容规范与逐页 Copy Deck 见 `docs/seo-content-structure.md`；完整词表见 `docs/keywords-v3.csv`（401 条：v2 284 + v3 117；含批次 / 层级 / 漏斗 / 句子槽位 / 句式）；v2 基线保留在 `docs/keywords-v2.csv`。
- FAQ 内容与 JSON-LD 来自同一份 `shared/seo.ts`，避免页面与 schema 不一致；不添加虚构评分、评价或认证。

SEO 页截图见 `docs/qa/desktop-seo-brand.jpg`、`docs/qa/desktop-seo-lunch.jpg`、`docs/qa/desktop-tiktok-shop.jpg`；TikTok Shop 页另有 `docs/qa/desktop-tiktok-shop-full.jpg` 与 `docs/qa/mobile-tiktok-shop.jpg`。

## 商品数据

在售商品是午餐包 15L / 25L。Yoga（瑜伽袜）与 One-pieces（连体裤）尚未上架，数据暂存在 catalog 里并标记 `hidden: true`，全站不展示；上架前需补真实图片、SKU、价格与 TikTok Shop 链接。午餐包两个容量、三种颜色：

- 15L — 30 × 22 × 23 cm — 从 $13.37 起（Black $15.86 / Grey $13.37 / Navy $13.59）
- 25L — 35 × 28 × 28 cm — 从 $13.59 起（Black $16.99 / Grey $13.59 / Navy $14.16）
- 三种颜色：**Black**、**Grey**、**Navy**。
- Oxford 布外层 + 防漏 **PEVA** 内衬，可拆可调肩带，前拉链袋、侧网袋与盖内网袋；25L 额外有餐具固定带。
- 商品图、容量、尺寸、颜色与价格取自品牌 TikTok Shop 商品页（2026-11 抓取）；库存与履约以 TikTok Shop 为准。
- 每个尺寸都有装载清单、适用场景、重量和材质说明；保温与食品接触参数以页面标注为准。

尚未上架的品类（`hidden: true`，数据为预填，待替换）：

- **The Yoga Sock** — One size；Bone / Charcoal；$18。
- **The One-Piece** — S / M / L × Black / Olive；$98。
- 去掉 `hidden` 并补齐真实资料后即可上架；在此之前商品卡、搜索和 sitemap 都不会出现它们。

## 技术栈

- React 19 + TypeScript / TSX + Vite
- 构建时预渲染：没有运行时 Node 服务、数据库或 API；`npm run build` 先构建客户端与 SSR bundle，再把 15 条路由预渲染成静态 HTML，`dist/` 可直接部署
- History API 路由：`/shop`、`/shop/:id`、`/story`、`/journal/:slug`；预渲染的路由直接返回静态 HTML，未命中的路径 fallback 到 `index.html`
- 商品数据在 `shared/catalog.ts`，前端直接 import，不做运行时请求
- 访问统计走 Google Tag Manager（`GTM-P4Z9CNW7`）；没有账号、没有订阅表单
- Lucide 图标、原生 HTML `<dialog>`（键盘焦点管理及 Escape 关闭）
- 无 UI 框架、无运行时字体请求

## 本地启动

使用 Node.js 22.13 或更新版本（本项目在 Node.js 26 验证）。

```sh
npm install
npm run dev
```

开发地址：http://127.0.0.1:5173

## 构建及测试

```sh
npm run build
npm test
npm run preview
```

`npm run build` 做类型检查、构建客户端与 SSR bundle，并用 `scripts/prerender.mjs` 把 15 条路由写成静态 HTML（每页 title / description / canonical / OG / JSON-LD 已在 HTML 里）；`npm run preview` 在 http://127.0.0.1:4173 预览生产构建。部署步骤见下一节。

测试覆盖商品目录与隐藏商品、TikTok Shop 链接解析（含变体覆盖、只接受 http(s)）、跳转链接的 UTM 参数。

## 部署

`dist/` 是纯静态产物。Cloudflare Workers、Netlify、Vercel、S3 + CloudFront 或自有 Nginx 都能托管。

### Cloudflare（Worker + Static Assets）

Cloudflare 现在把 Git 导入的静态站部署成 **Worker + Static Assets**：构建日志里跑的是 `wrangler deploy`，API 是 `workers/scripts/...`，不是旧版 Pages 的 `wrangler pages deploy`。仓库已带好：

- `wrangler.jsonc`：`assets.directory = ./dist`，`html_handling = "drop-trailing-slash"`（`/shop` 直接读 `dist/shop/index.html`，不跳尾斜杠），`not_found_handling = "single-page-application"`（未命中的路径回退到 `index.html`）。
- `public/_headers`：`/assets/*` 长缓存，其余路径加 `nosniff` 与 Referrer-Policy；`/sitemap.xml` 固定 `Content-Type` 且 `Cache-Control: no-store`（和 andrew 项目的 `cf-cache-status: DYNAMIC` 对齐，避免 Cloudflare 缓存旧响应）；`/robots.txt` 固定 `Content-Type`。
- `public/_redirects`：只放 `/sitemap`、`/sitemap.xml/`、`/sitemap_index.xml` 等别名到 `/sitemap.xml` 的 301，防止写错 sitemap 地址时被 SPA 回退成 HTML 200。
- `.nvmrc`：Node 22，避免构建镜像默认版本过低。

**不要**再往 `_redirects` 写 `/* /index.html 200`：Static Assets 会把 `/index.html` 规范化成 `/index`，再被 `/*` 命中，部署时直接报 `Invalid _redirects configuration ... [code: 100324]`。SPA 回退已经由 `not_found_handling` 负责。

控制台（接 Git 自动部署）：

1. 把最新代码推到 GitHub `main`。构建只认仓库里的文件，`public/sitemap.xml` 等要先提交。
2. Dashboard → Workers & Pages → Create → Workers → Import a repository（或 Connect to Git），选 `Yaozy-C/littleelse`。
3. 构建配置：Build command 填 `npm run build`，Deploy command 保持默认 `npx wrangler deploy`。
4. Environment variables（Production）：`VITE_SITE_URL=https://<正式域名>`（不要结尾斜杠）；`NODE_VERSION=22`（有 `.nvmrc` 时可选，填上更稳）。
5. Deploy，第一次会得到 `https://littleelse.<account>.workers.dev`。
6. Custom domains → Add custom domain，填正式域名；域名在 Cloudflare 托管时会自动建记录并签发证书，不在 Cloudflare 就按其提示在 DNS 添加记录。
7. 验证 `/`、`/shop`、直接打开 `/journal/why-a-lunch-bag`、`/sitemap.xml`、`/robots.txt`。

之后每次 push 到 `main` 自动部署，其他分支生成预览地址。

命令行（不接 Git 时）：

```sh
npm run build
npx wrangler deploy
```

首次会要求浏览器登录 Cloudflare。

> 如果项目确实是旧版 Pages（`wrangler pages deploy`），没写 `404.html` 时 Pages 会自动用 `index.html` 回退；只有在 Pages 上才考虑加 `_redirects`，并且不要同时配置 `not_found_handling`。

### 其他托管

通用要求只有两条：发布 `dist/`；把未命中的路径回退到 `index.html`。

- Netlify：在发布目录里放 `_redirects`，内容 `/*  /index.html  200`
- Vercel：rewrites 里配 `{ "source": "/(.*)", "destination": "/index.html" }`
- Nginx：`try_files $uri $uri/ /index.html;`

### 上线前检查

1. `VITE_SITE_URL`、`public/sitemap.xml`、`public/robots.txt` 三处域名保持一致（当前写的是 `littleelse.club`）。
2. 构建产物里确认 `/sitemap.xml` 返回 XML、`/robots.txt` 返回文本。
3. 直接访问深层路由不 404，刷新不丢页面；`curl https://littleelse.club/lunch-bag` 的 HTML 里应直接看到 `<h1>` 和该页 `<title>`（不需要执行 JS）。
4. HTTPS 由 Cloudflare 自动处理，不需要额外配置。

### sitemap 抓取排查（Search Console 显示 "Couldn't fetch"）

先分清两件事：**文件本身能不能取到**，和 **Google 有没有处理它**。

```sh
npm run check:sitemap
# 默认检查 https://littleelse.club/sitemap.xml；
# 也可以指定本地预览：npm run check:sitemap -- http://127.0.0.1:4173/sitemap.xml
```

这个脚本用 Googlebot UA 请求，检查 HTTP 状态、`Content-Type`、XML 声明、`<loc>` 数量、`lastmod` 数量；加 `--all` 会逐个 HEAD 检查 sitemap 里的 URL。

**按这个顺序查：**

1. **线上是不是最新构建。** 当前 `public/sitemap.xml` 是 15 个 URL + 15 个 `lastmod`（1468 字节）；如果线上还是 1033 字节、0 个 `lastmod`，说明没有部署最新提交。Cloudflare 只认 Git 仓库里的文件，`public/sitemap.xml` 要先 commit + push。
2. **www 是否生效。** `www.littleelse.club` 现在能解析，但 `https://www...` 请求会超时，说明 A 记录指向了占位 IP、Bulk Redirect 还没生效。按 Cloudflare 的 [www → apex 指南](https://developers.cloudflare.com/pages/how-to/www-redirect/) 配好 Bulk Redirect（`www.littleelse.club` → `https://littleelse.club`，301，保留路径和 query），或者直接删掉这条 A 记录、把 `www` 作为 Custom domain 再跳转。
3. **HTTP 是否强制 HTTPS。** 线上 `http://littleelse.club/sitemap.xml` 已经 301 到 HTTPS；确认 Cloudflare → SSL/TLS → Edge Certificates → **Always Use HTTPS** 保持打开，避免以后回退。
4. **Search Console 提交的是哪个 URL。** 只提交 `https://littleelse.club/sitemap.xml`：不要 `www`、不要 `http://`、不要结尾斜杠。最好用 **Domain property**（`littleelse.club`，DNS TXT 已验证），而不是单独的 `https://www...` URL-prefix property。
5. **Cloudflare 有没有拦 Googlebot。** Dashboard → Security → Events，筛选 `Googlebot` + `/sitemap.xml`，看是 Allowed、Challenged 还是 Blocked；Security → Bots 里确认 Verified bots 允许。用 curl 带 Googlebot UA 得到 200，不等于真实 Googlebot IP 一定不被 WAF 挑战。
6. **部署后清缓存。** Cloudflare → Caching → Purge Cache → 指定 `/sitemap.xml` 和 `/robots.txt`；然后再到 Search Console 删除旧 sitemap、重新提交，24–72 小时后再看。
7. **GSC 的 "Couldn't fetch" 不等于 XML 写错。** Google 官方说它表示“还没取到 sitemap 文件”，但在 Cloudflare Pages / Workers 上，它经常只是“还没处理”的中间状态；Google 会重试几天，失败多次后停止。真正抓取失败时，详情页会给出更具体的错误（404、5xx、robots、格式等）。先按 1–6 排除，再用 URL Inspection → Test Live URL 看 Googlebot 的实际抓取结果。

参考：[Search Console Sitemaps report](https://support.google.com/webmasters/answer/7451001)、[Google Sitemaps 构建要求](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)、[Cloudflare www → apex](https://developers.cloudflare.com/pages/how-to/www-redirect/)、[Cloudflare `_headers`](https://developers.cloudflare.com/pages/configuration/headers/)。

### 上线前检查

1. `VITE_SITE_URL`、`public/sitemap.xml`、`public/robots.txt` 三处域名保持一致（当前写的是 `littleelse.club`）。
2. 构建产物里确认 `/sitemap.xml` 返回 XML、`/robots.txt` 返回文本；`npm run check:sitemap -- <预览地址>` 应通过。
3. 直接访问深层路由不 404，刷新不丢页面；`curl https://littleelse.club/lunch-bag` 的 HTML 里应直接看到 `<h1>` 和该页 `<title>`（不需要执行 JS）。
4. HTTPS 由 Cloudflare 自动处理；同时打开 Always Use HTTPS，并把 `www` 301 到 apex。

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
src/components/WorkLunchBagSeoPage.tsx 工作场景页 `/lunch-bag-for-work`
src/components/BrandPage.tsx    品牌页 `/story`
src/components/JournalPage.tsx  Journal 列表
src/components/JournalPostPage.tsx Journal 单篇
src/components/JournalCard.tsx  Journal 卡片
src/components/ShopPage.tsx     Collection 页
src/components/ProductPage.tsx  商品详情页
src/components/SizeGuide.tsx    尺寸指南
src/components/HelpPage.tsx     帮助中心
src/components/Layout.tsx       页头、页脚
src/components/ProductCard.tsx  商品卡片（Buy 直跳）
src/components/BuyLink.tsx      统一 Buy 链接：有商品页直跳，无则 Coming soon
src/components/ProductImage.tsx 配色裁切与四个商品视图
src/components/SizeTable.tsx    尺寸对比表
src/components/Graphics.tsx     定制字标、品牌印章
public/brand/*.svg              字标、mailer、hangtag、woven label
src/components/Faq.tsx          FAQ 折叠列表
src/components/Modal.tsx        通用弹窗与搜索抽屉
src/lib/seo.ts                  title/meta/canonical/JSON-LD 管理
src/lib/routes.ts               路由解析（浏览器与 SSR 共用）
src/lib/route-seo.ts            路由 → head 的单一来源（浏览器与预渲染共用）
src/entry-server.tsx            SSR 入口：renderToString + seoForPath
scripts/prerender.mjs           构建时把 15 条路由写成静态 HTML
src/styles.css                  视觉系统与响应式样式
shared/catalog.ts               商品、配色、容量与价格配置
tests/                          单测（商品目录、TikTok Shop 链接、路由 SEO、sitemap）
public/sitemap.xml              静态 sitemap（域名需手动替换）
public/robots.txt               静态 robots.txt
public/_headers                 Cloudflare 响应头（缓存与安全）
wrangler.jsonc                  Worker + Static Assets 配置（drop-trailing-slash + SPA 回退）
.nvmrc                          Cloudflare 构建使用的 Node 版本
public/fonts/                   自托管 Switzer（Fontshare，ITF Free Font License）
public/images/                  商品图；real/ 为 TikTok Shop 实拍，其余为概念图
docs/assets/                    商品图 PNG 源文件（不参与构建）
docs/references/                竞品截图与历史参考
docs/qa/                        验收截图与方向板
```

## 购买：Buy 直接跳 TikTok Shop

站点没有购物袋，也没有结算。所有购买动作都是同一个 `BuyLink`：打开对应商品的 TikTok Shop 页面，用户在那边选规格、付款。出现位置：

- Shop 商品卡：`Buy ↗`（每张卡对应一个颜色）。
- Quick view：选尺寸/颜色后点 `Buy on TikTok Shop`。
- PDP：主按钮 + 移动端底部滚动条。
- 页脚：`TikTok Shop`（店铺首页）。
- 尚未上架、没有链接的商品显示 `Coming soon`，不会产生死链。

跳转细节：

- 桌面端新标签打开，手机端当前页打开（更可能唤起 TikTok App）。
- 链接追加 `utm_source=littleelse&utm_medium=referral&utm_campaign=...`，方便在 TikTok Shop 后台区分站外流量；`vt.tiktok.com` 短链不加参数。
- 尺寸、颜色无法通过 URL 传给 TikTok Shop，用户需在商品页重新选一次。这是平台限制，不是实现取舍。
- 运费、税费、优惠、退货由 TikTok Shop 结算时决定，所以站内不显示运费和免运费进度条；PDP 写 “Shipping & taxes calculated in TikTok Shop”。
- 两边价格要手动保持一致：改价时同时更新 `shared/catalog.ts` 与 TikTok Shop。

配置集中在 `shared/tiktok-shop.ts`：

- `TIKTOK_SHOP_STORE_URL`：店铺页。当前为 `https://shop.tiktok.com/us/store/little-else/7494812022539388400`。
- `TIKTOK_PROFILE_URL` / `TIKTOK_PROFILE_HANDLE`：官方 TikTok 账号，当前为 `https://www.tiktok.com/@littleelse.official`。页脚、`/tiktok-shop`、`/little-else` 通过 `TikTokProfileLink` 外链（`rel="me"`），桌面新标签打开、手机端唤起 App。
- `TIKTOK_SHOP_PRODUCT_LINKS`：按商品 id 配置。字符串对所有颜色生效；按变体 id 的对象可以给每个颜色单独链接；留空则该商品显示 `Coming soon`。
- 链接从 TikTok Shop 卖家后台 → 商品 → 分享/复制链接获取。`shop.tiktok.com/us/pdp/<slug>/<productId>` 与 `vt.tiktok.com` 短链都能用。
- 当前 15L / 25L 共用同一个 TikTok Shop 商品页（规格在 TikTok Shop 内选）；Yoga Sock 与 One-Piece 尚未上架，没有链接，标记为 hidden。

## 数据（无后端）

站点没有服务端：没有 API、没有数据库、没有 Node 运行时。商品直接来自 `shared/catalog.ts`，页面 import 后渲染；支付与履约仍在 TikTok Shop 完成。

站点没有账号与表单提交；唯一的用户数据采集是 Google Tag Manager / GA4 的访问统计，说明见“访问统计”。页脚的邮件订阅暂未上线；需要收集邮箱时，接入邮件服务（Mailchimp、Buttondown、ConvertKit 等）并补好隐私政策后再加回表单。

唯一的环境变量是 `VITE_SITE_URL`（可选）：设置后用真实域名生成 canonical / OG，否则用 `window.location.origin`。`public/sitemap.xml`、`public/robots.txt` 是手写静态文件，当前指向 `https://littleelse.club`。

## 访问统计

站点通过 Google Tag Manager 容器 `GTM-P4Z9CNW7` 接入 GA4，代码写在 `index.html`：`window.dataLayer` + `gtag()` 初始化，异步加载 `gtm.js`，`<noscript>` 里有兜底 iframe。

- GTM 默认的 All Pages 触发器只在首次加载时结算一次 page view。这是 SPA，路由切换走 `history.pushState`；要让 `/shop`、`/journal/...` 各自计数，需要在 GTM 里给 GA4 的 `page_view` 事件加 **History Change** 触发器。
- 本地开发（`127.0.0.1:5173`）和 `*.workers.dev` 预览同样会上报。不想污染数据的话，可以在 GTM 里加 hostname 条件，或告诉我加一层 hostname 过滤。
- 会写 `_ga` / `_gid` Cookie；面向欧盟/英国上线前需要同意管理，见“上线状态”。

## 上线状态

站点按正式站点标准构建，以下是与上线相关的状态和待办。

**已就绪**

- 全部路由、响应式布局、键盘可达性与基础无障碍检查通过。
- 商品价格、容量、尺寸、颜色与 TikTok Shop 一致；Buy 直达 TikTok Shop，站内不收款、不发货、不发订单邮件。
- 没有虚构的用户评价、媒体报道、销量或环保认证。
- 没有账号、登录或表单提交；访问统计见“访问统计”。
- `dist/` 为纯静态产物，SPA fallback 与部署步骤见“部署”。

**上线前必须处理**

- **合规**：GTM / GA4 会写 `_ga` 等 Cookie，面向欧盟/英国需要 Cookie 同意（Consent Mode v2）与正式隐私政策；上线前补齐。
- **域名**：确认 `public/sitemap.xml`、`public/robots.txt` 为 `https://littleelse.club`，并设置 `VITE_SITE_URL=https://littleelse.club`。
- **商品资料**：Yoga Sock 与 One-Piece 尚未上架；上架前补真实图片、SKU、价格和 TikTok Shop 链接。
- **参数核对**：材料（Oxford 外层 / PEVA 内衬）、容量、尺寸与护理说明需与实物一致；保温时长和食品接触安全信息补齐后再对外承诺。
- **价格同步**：TikTok Shop 改价时同步更新 `shared/catalog.ts`。

**已知限制**

- 预渲染覆盖 15 条公开路由；`/products/:id` 兼容别名和未命中的路径仍走客户端回退。新增页面时要同步 `scripts/prerender.mjs` 的路由表。
- 暂未提供邮件订阅；需要时接入邮件服务并补隐私政策。
- 库存、运费、税费、优惠以 TikTok Shop 结算页为准，站内不重复展示。
- 支付、配送、退换都在 TikTok Shop 完成。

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
