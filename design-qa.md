# Little Else — 静物编辑独立站 QA

## 2026-12-03 动效节奏

- 建立一套全站共用的动效 token：`--ease-out` / `--ease-in-out`，140 / 240 / 520 / 760 / 1100ms 五档时长，70ms 阶梯；不再每个组件各写一套 ease。
- 首屏改成有先后的编排：eyebrow → 字标（clip 自下而上）→ 主句 → Shop 入口 → tagline；campaign 图先以 1.06 → 1 缓慢淡入，不抢字标。四帧见 `docs/qa/motion-hero-sequence.png`，完整节奏见 `docs/qa/motion-hero.gif`。
- 滚动进入统一由 `src/lib/motion.ts` 的 `useMotionSystem()` 驱动：一个 IntersectionObserver + MutationObserver，覆盖路由切换、Shop 筛选、后加的节点；网格内按列 70ms 错开，媒体用淡入 + 内部图片回正，不用 clip-path 隐藏自身（否则 IO 会把元素判成不可见）。
- 页面切换只做 420ms 整页淡入，不位移，避免破坏 PDP 的 `position: fixed` 底栏。
- 浮层统一“慢进快出”：Quick view 460ms 进 / 220ms 出，Search / Preview modal 380 / 220ms，遮罩 320 / 220ms；`useDismiss()` 负责先播完退出再卸载。
- 微交互补齐：导航下划线展开、文本链箭头、按钮按压、品类/商品/Journal 图片与标题、Buy 链接 external 图标、帮助索引箭头、FAQ 图标、移动菜单 40ms 逐项进入。
- 全程遵守 `prefers-reduced-motion`：直接显示内容、关闭 hero/路由/浮层动画；不支持 IntersectionObserver 时不添加 `.motion-ready`，内容仍可见。
- 验收：1440×900 / 390×844 首屏、滚动、Shop 筛选、Quick view、Search、移动菜单与 TikTok Shop Buy 链接；无横向溢出、无控制台异常；`npm run build`、`npm test` 通过。完整说明见 `docs/motion.md`。

## 2026-12-02 品牌品类结构

- 品牌不是午餐包品牌：首页 hero 不再挂产品，下面直接是 **Lunch / Yoga / One-pieces** 三个品类入口；午餐包只占三分之一。
- 首页删掉 manifesto 段落、The Lunch 故事、12:30 文案和所有商品规格/商品卡；只留 hero 一句定位、三个品类标签、What we leave out。文字量大幅下降。
- Shop 重做成真正的 collection：The collection + All / Lunch / Yoga / One-pieces 品类筛选；14 张商品卡，直接加购；Lunch 是真实数据，Yoga / One-pieces 用占位图 + 假 SKU/价格把商品卡和 PDP 结构立起来，PDP 明确标 placeholder。
- 导航从 Shop / Journal / Our story / Sizes / Help 改为 **Shop / Journal / Our story / Help**；Sizes 留在页脚、Shop 和 PDP。
- 品类图全部真实摄影：Lunch 静物、Yoga 动作、One-pieces 黑白连体裤；不再让整站都是午餐包。
- 商品卡点开改为 **quick-view 弹窗**，不换页面；弹窗内可选 15L / 25L、颜色、数量，直接加购；弹窗只保留 **Material / Dimensions**，不把后台属性全搬；15L/25L 切换时尺寸同步更新。商品描述改成一行 subtitle（The everyday size. / For the long day.），不再放大段说明；PDP 也同步移除长段落。Material / Dimensions 在 quick-view 和 PDP 上都直接可见，PDP 不再把材质藏在折叠项里。加购后弹窗关闭、购物袋打开。
- Quick-view 尺寸从 1060×~650 放大到 **1280×~870**；名称 52px、价格 24px，图片区 660px 高；PDP 仍保留完整规格。
- 字体整体从 Instrument Sans 换成 **Switzer**；商品卡名称 22px、价格 17px，弹窗名称 48px、价格 22px；meta/add 也同步放大。
- Shop header 重做：左侧大标题 + 右侧品类索引（All / Lunch / Yoga / One-pieces，带数量），不再是标题下面一条 9.5px 的小 filter；主导航 11.5px，Search/Bag 11px；移动端品类索引为 2×2。
- Journal 重做：Field notes masthead + 左侧 lead story（What we leave out，女性 campaign 图）+ 右侧标题/摘要；下面是两条 notes（Why a lunch bag / One piece, one decision）。全部换成真实 campaign 图，不再使用午餐包 AI 商品图；Journal 不再是三张同质商品卡。
- Journal 卡片字号：标题 30–38px、摘要 15px、read link 11px；图片 4:5。
- Story 重做：去掉 hero 的午餐包特写、The lunch bag 产品区块和三张细节图；改为 Our story masthead + 女性 campaign manifesto + 三个短原则 + 全幅静物 + 工作室手记 + 包装 + 短标签 + 品牌 CTA。Story 不再像产品页。
- Story 换图：manifesto 换成 Marina Nazina 的黑白街头女性（不再复用首页 hero），全幅静物换成 Jack Cole 的三明治铁盒（不再复用首页/Journal 的 table）。
- Help 重做：Help masthead + 6 项大号 care index；去掉小号 jump tabs 和 “preview status” 说明；正文提到 15.5px，配送/退换/订单文案改成正式口径，Contact 指向 hello@littleelse.com。
- Footer 配色从近黑的 ink 深海军蓝改为品牌深钴蓝 `#0d4fae`；白字、aqua 细节；与亮钴蓝 code band 区分。
- 首页品类入口字号提升：品类名 34px（移动端 28px）、品类说明 11px、section header 11px、箭头 20px。
- Header 字号按截图核对后提升：导航 11.5 → 14px、Search/Bag 11 → 13.5px、图标 15 → 17px、header 高度 80px、移动端 MENU 10 → 12px；顶部公告条已移除；已在 1440 / 1024 / 390 三个宽度截图确认无挤压和溢出。
- 全站文字去灰：`--muted` / `--ink-soft` 统一为 `--ink`；深色区域的白色半透明灰改为纯白，标签/legal 用白或 aqua；只保留冷蓝灰分割线，不再有灰色文字。已核对 header、hero、Shop masthead、品类入口、商品卡/quick-view、Journal、Story、footer。
- Footer 字号与对比度整体提升：说明 14px、链接 14px、订阅文案 14.5px、输入 15px、标签/legal 11px、demo 11.5px；白字透明度从 0.28–0.48 提到 0.6–0.9，分割线也更清楚。

### 截图

- `docs/qa/brand-home-fold.png`（hero）
- `docs/qa/brand-home-categories.png`（三个品类入口）
- `docs/qa/brand-home.png`（全页）
- `docs/qa/brand-shop.png`（The collection + 筛选）
- `docs/qa/brand-shop-cards.png`、`docs/qa/brand-shop-accessories.png`（商品卡，含占位商品）
- `docs/qa/brand-shop-yoga.png`（Yoga 筛选）
- `docs/qa/brand-quick-view-lunch.png`（quick-view 弹窗，15L/25L + 颜色 + 加购）
- `docs/qa/brand-quick-view-size.png`（切换 25L）
- `docs/qa/brand-pdp-yoga.png`、`docs/qa/brand-pdp-one-piece.png`（占位商品 PDP）
- `docs/qa/brand-mobile-home.png`、`docs/qa/brand-mobile-shop.png`、`docs/qa/brand-mobile-quick-view.png`
- `docs/qa/brand-journal.png`、`docs/qa/brand-journal-full.png`、`docs/qa/brand-mobile-journal.png`
- `docs/qa/brand-story.png`、`docs/qa/brand-story-full.png`、`docs/qa/brand-mobile-story.png`
- `docs/qa/brand-help.png`、`docs/qa/brand-help-full.png`、`docs/qa/brand-mobile-help.png`
- `docs/qa/brand-footer.png`
- `docs/qa/brand-header.png`、`docs/qa/brand-header-1024.png`、`docs/qa/brand-header-mobile.png`


## 2026-12-01 品牌主页重做

上一版的暖纸 + Instrument Serif + 黄铜色是典型的 AI 编辑风：看着精致，但不像一个真实品牌，而且把午餐包放进了品牌主页的 hero。

这一版只解决三件事：

- **品牌主页不再挂 product packshot**：hero 是分栏——左侧钴蓝面板 + 巨幅 `little else.` 字标 + 一句定位 + 一个入口，右侧是 Unsplash campaign 图（Megan Ruth 的女性人像，手持花束）；孤立的产品 packshot 只在 hero 之后的产品区块。
- **字体和背景换掉**：回到 Instrument Sans、纯白 / 冰蓝 / 钴蓝；删掉 Instrument Serif、暖纸色和黄铜。
- **视觉风格加回来**：hero 的 Unsplash campaign 人像（Megan Ruth，完整竖幅，不裁头）、full-bleed 静物 manifesto + 纸色 quote 块（Mary Skrynnikova 的 table 照）、The Lunch 真实故事（MART PRODUCTION）；首页不再放商品规格、商品卡或 AI 商品图。
- **左侧文案减到最少**：hero 没有段落、没有规格、没有价格；只保留定位句和入口。规格移到产品区块。

Shop 保持产品页逻辑：collection intro + 三列商品网格 + 钴蓝 15L / 25L 对比条；商品卡用文字链 `Add to bag +`。

### 截图

- `docs/qa/brand-home-fold.png`（1440×900）
- `docs/qa/brand-home.png`（全页）
- `docs/qa/brand-shop.png`
- `docs/qa/brand-pdp.png`
- `docs/qa/brand-story.png`
- `docs/qa/brand-journal.png`
- `docs/qa/brand-mobile-home.png`、`docs/qa/brand-mobile-shop.png`

## 2026-11-30 视觉精修（上一版，已被 12-01 取代）

- 去掉“first object / 第一个物件”的叙事，网站只讲“午餐包是当前产品”，不再把产品编号或首作当作概念。
- 首页改为分栏 hero：左侧文案与规格，右侧实拍产品图，冰蓝偏移底板 + 圆角；去掉首页结尾的“first object is here”大 CTA。
- 顶部增加深色公告条；按钮统一为深色胶囊；商品卡改为浅灰底、圆角、留白的产品图与胶囊加购；Shop 顶部字标横幅改为左字标 + 右尺寸/颜色的 collection header。
- 商品详情、Story、Journal、SEO 页面共用更轻的标题比例、柔和 1px 分隔线与圆角图片；首页与 Story 的全幅图改用实拍。

final result: **passed**（本地演示，不代表上线、转化或正式材质）

## 方向

从“品牌小册子”改成**有内容深度的静物编辑独立站**：

- 视觉仍是蓝白、静物、Instrument Sans；不借 Brentos 的 pastel、野生动物或插画。
- 店铺骨架参考 Shopify Dawn / Brentos：两行 header（字标 + 胶囊搜索 + 带金额购物袋 + 第二行导航/免运费）、collection 通栏 banner、四列商品卡、页脚订阅。
- 内容层级参考 Brentos：Landing 有产品区块 / 静物横幅 / 短标签；`/story` 与 `/journal` 独立承载深度，但 Landing 不堆长段落。
- 品牌核心不变：**The little else is the point.** 午餐包是当前产品，不是品牌全部。

页面分工：

- `/` Landing：分栏 hero + 免运费信任条 + 一个产品区块 + 全幅静物横幅 + 短标签；不放 Journal 段落，也不在首屏堆商品网格。
- `/little-else` 品牌 SEO 页：Little Else 是什么、为什么做午餐包、标准、包装、FAQ；0 商品卡。
- `/lunch-bag` 午餐包 SEO 页：15L / 25L、PEVA 内衬、容量、材质、护理、FAQ；Product/FAQ/Breadcrumb schema。
- `/story` 品牌页：manifesto、The lunch bag、细节图条、短标签、工作室手记；0 商品卡。
- `/journal`：3 条静物编辑内容；`/journal/:slug` 单篇。
- `/shop`：选购页；无大标题 hero，顶部为纯字标 SVG 横幅（`src/components/ShopBanner.tsx`，复用字标路径，无位图），下面 `2 sizes · 3 colours` 工具栏、信任条与 6 个 SKU 卡片；四列网格、黑色胶囊加购，最后两列由 `15L or 25L?` CTA 卡填满。
- `/shop/:id`：单品详情；`/products/:id` 为兼容别名。
- `/shop/:id`、`/sizes`、`/help` 保持完整购买信息；`/products/:id` 仅兼容旧链接。

## 截图证据（2026-11-30 精修）

- `docs/qa/refined-home-fold.png`（1440×900，首屏）
- `docs/qa/refined-home.png`（1440 全页）
- `docs/qa/refined-shop.png`
- `docs/qa/refined-pdp.png`
- `docs/qa/refined-story.png`
- `docs/qa/refined-journal.png`
- `docs/qa/refined-mobile-home.png`（390）
- `docs/qa/refined-mobile-shop.png`（390）

上一轮证据：

- `docs/qa/desktop-home-fold.jpg`（1440×900）
- `docs/qa/desktop-home.jpg`（1200 宽全页）
- `docs/qa/desktop-home-wide.jpg`（2560 视口，缩放到 1600 宽）
- `docs/qa/desktop-story.jpg`
- `docs/qa/desktop-seo-brand.jpg`、`docs/qa/desktop-seo-brand-full.jpg`
- `docs/qa/desktop-seo-lunch.jpg`、`docs/qa/desktop-seo-lunch-full.jpg`
- `docs/qa/mobile-seo-brand.jpg`、`docs/qa/mobile-seo-lunch.jpg`
- `docs/qa/brand-assets.jpg`（mailer / hangtag / woven label 三件套）
- `docs/qa/desktop-journal.jpg`、`docs/qa/desktop-journal-post.jpg`
- `docs/qa/desktop-shop-fold.jpg`、`docs/qa/desktop-shop.jpg`
- `docs/qa/desktop-product.jpg`
- `docs/qa/desktop-sizes.jpg`
- `docs/qa/desktop-help.jpg`
- `docs/qa/mobile-home-top.jpg`、`docs/qa/mobile-home.jpg`
- `docs/qa/mobile-story.jpg`
- `docs/qa/mobile-journal.jpg`、`docs/qa/mobile-journal-post.jpg`
- `docs/qa/mobile-shop-top.jpg`、`docs/qa/mobile-shop.jpg`
- `docs/qa/mobile-product-top.jpg`、`docs/qa/mobile-product.jpg`
- `docs/qa/mobile-menu.jpg`

均为最终代码的实际渲染；桌面 1440×900，手机 390×844 CSS 视口。

## 设计目标与实现

| 目标 | 实现 |
| --- | --- |
| 品牌资产 | 定制 `little else.` SVG 字标（蓝色 i 点/句点）、`le.` 圆形印章、皇家蓝短标签带、mailer / hangtag / woven label 包装、冷蓝灰 Campaign / 低饱和 Journal / 真实色 Product 摄影规则 |
| 独立站结构 | 5 项导航、搜索/购物袋、分栏 hero、Landing、选购页（快捷加购）、Story、Journal、页脚订阅 |
| SEO | 两个独立入口 `/little-else`、`/lunch-bag`；独立 title/description/canonical/OG；Organization/Product/FAQ/Breadcrumb JSON-LD；生产环境静态注入 + sitemap/robots |
| 内容深度 | 3 条 Field notes：What we leave out / Why a lunch bag / One piece, one decision；Journal 是品牌编辑内容，独立承载深度 |
| 静物编辑 | 只用现有静物与商品图做裁切；journal 卡片和文章大图都是 still life，不引入插画 |
| 品牌/产品分工 | `/story` 0 商品卡；`/shop` 与 PDP 讲规格；首页只放一个产品区块 |
| 克制 | 只保留一种字体；正文最大 2080px；细线、无卡片投影、无贴纸/徽章/跑马灯 |
| 诚实 | 概念图、样例材质、演示支付/物流均标注；无虚构评价、媒体、认证或假联名 |

## 交互检查

- Landing 1 个产品区块、0 商品网格；Story 0 商品卡；Shop 6 个 SKU 卡片，均可快捷加购或进入 PDP。
- 导航 Shop / Journal / Our story / Sizes / Help 的 active 状态正确；移动菜单 5 项。
- Shop 快捷加购 → 购物袋抽屉打开，数量角标更新；点击图片或名称进入 `/shop/:id?color=`。
- Journal 列表 → 单篇 → 下一篇；back link 回 Field notes。
- Footer 与 Shop 页可进入 `/little-else`、`/lunch-bag`；两个 SEO 页互相链接。
- 商品页配色切换 → 实拍主图、价格、URL `?color=` 同步（Black / Grey / Navy）；Front / Open / Pocket / In use 四个图库视图正常，细节图为 Grey。
- PDP 价格按 SKU 显示（Black 15L $15.86、Grey 15L $13.37 等），购物袋与结算金额使用同一 variant 价格。
- 尺寸 pill 切换 → 对应尺寸商品页，配色跨尺寸保留。
- 加入购物袋 → 抽屉、数量角标、行项目、运费与总额正确。
- 搜索 `15 litres` → 1 条结果（15L）。商品图使用 TikTok Shop 实拍，细节图为 Grey。
- 订阅表单、演示结算、空购物袋、移除/增减、免运费进度条正常。
- 移动端商品页滚动 520px 后底部加购条出现；接近页脚时隐藏。

## 技术检查

- `npm run build`：通过（tsc --noEmit + Vite）。
- `npm test`：5/5 通过。
- 路由：History API，无 hash；`/shop`、`/shop/:id`、`/little-else`、`/lunch-bag`、`/story`、`/journal/:slug` 直接访问与刷新正常；旧 `#/` 链接自动 replaceState 到干净路径。
- SEO：两页 title/description/canonical/OG 唯一；JSON-LD 可解析；品牌 5 条 FAQ、午餐包 7 条 FAQ 与 schema 一致；生产 `/little-else`、`/lunch-bag` 注入静态 meta；`/sitemap.xml` 与 `/robots.txt` 正常。
- 横向溢出：1440 / 1200 / 1024 / 900 / 820 / 768 / 700 / 620 / 540 / 390 / 360 宽度 × Landing / Brand SEO / Lunch bag SEO / Story / Journal / Journal post / Shop / PDP / Sizes / Help，0px。
- 宽度：Landing hero 全宽（2560 视口下 2560px）；正文最大 2080px；Journal 正文 700px。
- 控制台：无异常、无 error 日志。
- 图片：Landing 3 张、Story 9 张（含 3 个包装 SVG）、Shop 6 张、Journal 列表 3 张、单篇 1 张；SEO 页沿用静物/商品图；0 张损坏。
- 基本 DOM 审计（8 个路由）：无未命名按钮、无缺失 alt、每页 1 个 h1、无空链接。
- 字体：1 个 Instrument Sans woff2，自托管，无远程字体请求。
- 商品图：WebP 26KB + 160KB；Journal 裁切 18–128KB；包装 SVG 4KB 左右；PNG 源文件在 `docs/assets/`，不参与构建。
- 生产构建：dist 约 1.3MB（含 journal 静物裁切、3 个包装 SVG 与 SEO 页面）。

## 已知边界

- 商品图为 AI 生成概念图；材质、保温、食品接触、尺寸与重量为样例数据。
- 没有虚构评价、媒体、销量或环保认证。
- 支付、物流、邮件、库存未接入；订阅只写在本浏览器的 localStorage，没有服务端。
- Brentos 只作为结构与内容密度参考；未复制其插画、pastel、动物角色、照片或文案。
- 未使用真实设备或屏幕阅读器做完整无障碍认证；已完成键盘可达、焦点样式、alt、按钮名称与标题层级的基础检查。
