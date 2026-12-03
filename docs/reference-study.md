# Little Else：真实电商页面对照与改版

研究日期：2026-11-15；方向迭代：2026-11-24（蓝白清爽版）。以下是对实站页面结构的观察，不是对转化效果的推断。

## 实际查看的页面

| 页面 | 观察 | Little Else 的处理 |
| --- | --- | --- |
| [BAGGU 午餐包分类](https://baggu.com/collections/lunch-bags-and-coolers) | 导航短，分类标题后直接商品网格；名称、花色、价格紧邻图片 | 产品页保留产品优先；三款商品直接给尺寸、容量、装载与价格 |
| [BAGGU 午餐包详情](https://baggu.com/products/puffy-lunch-bag-golden-pears) | 大图、购买信息与加购同时可见；详情/材料/配送分组 | 商品页：大图 + 四视图、配色与尺寸、装载清单、材质护理、尺寸对比、FAQ |
| [RAINS 包袋分类](https://www.rains.com/collections/bags) | 子分类、数量、排序 | 只有三款商品，不做装饰性筛选；决策重点是尺寸 |
| [COS 包袋分类](https://www.cos.com/en-us/women/bags) | 中央字标、克制层级、留白 | 采用左字标、细线、大留白与干净无衬线；不做中央导航 |

截图位于 `docs/references/`。没有复制他站照片、商标、促销承诺或商品事实。

## 原版问题

1. 首屏口号与装饰占主导，商品信息靠后。
2. 内容薄，无法回答“哪个尺寸、能装什么、怎么洗、能不能退”。
3. 三色商品图被统一转灰度，浪费了商品本身的颜色。
4. 视觉接近通用白底 DTC 模板：彩色按钮、圆角卡片、系统无衬线。
5. 第一轮改版（彩色 DTC）又过满：三种字体、四种高饱和色、跑马灯、旋转徽章、贴纸、九段首页。
6. 品牌页一度被写成“午餐包品牌故事”，但 Little Else 是配饰品牌；现在午餐包退到第一个物件，品牌讲“the little else”。
7. 第二轮改版（暖象牙/酒红）方向正确但偏“精品买手店”，与用户想要的清爽功能感不同。


## 结构与内容参考（Brentos）

Brentos 是艺术家品牌，不是可复制的视觉模板。它的 pastel、野生动物、澳洲夏天、手绘角色属于它自己；Little Else 不借这些。

借的是结构与内容密度：

- 深导航：Shop / 分类 / Journal / Our story / 合作 / 联系。
- 首页不是一张 hero：featured collection、正在发生的事、Journal/Updates、story teaser。
- 内容有自己的层级：Our Story、Journal 长文、collabs、process、stockists。
- 产品与环境互相支撑：still life、生活场景、物件细节，而不是只有白底商品图。

Little Else 的适配：一个午餐包撑不起 Brentos 那么多分类，所以不做假 bundles / 假联名；用 `featured collection + The idea + Field notes + Story` 建立深度，产品仍只有三款。

## 最终迭代（静物编辑 + 内容层级）

- **方向**：配饰品牌，核心“The little else is the point”；白、冰蓝、深海军蓝，清亮蓝强调；只使用 Instrument Sans；蓝白、通透、功能性。
- **结构基准**：参照 Shopify Dawn demo 的独立站骨架——图标导航、全幅 hero、collection 页、商品卡、页脚订阅；不复制其照片、文案或主题资产。
- **Landing `/`**：全幅 archive 首样 hero（深蓝 overlay、白色大标题、outline 按钮、品牌印章）、一个 featured object、全幅静物横幅、蓝色短标签带、品牌 CTA。
- **品牌页 `/story`**：page hero + 印章、全幅静物、单句 manifesto、The first object（短标签）、细节图条、蓝色短标签带、工作室手记、品牌 CTA。没有商品网格、没有价格。
- **Journal `/journal`**：三条 Field notes（The first object / What we leave out / A lunch, somewhere），单篇含静物大图、长文、quote、下一篇。
- **选购页 `/shop`**：Shopify collection 式结构（collection header、3 styles、信任条、三列商品卡、快捷加购、细节图条、尺寸入口）；末尾只保留一个回品牌页的入口。
- **单品 `/shop/:id`**：四视图、配色/尺寸、加购、材质护理、尺寸对比、FAQ；`/products/:id` 为兼容别名。
- **品牌资产**：定制 SVG 字标、`le.` 印章、mailer / hangtag / woven label；Campaign 冷蓝灰 duotone、Journal 低饱和彩色静物、Product 真实色。
- **单品页**：大图 + 四视图、配色/尺寸、加购、装载清单、材质护理、尺寸对比、FAQ；移动端滚动加购条。
- **宽度**：内容最大 2080px；说明页 1680px；2560 视口下 hero 约 81% 宽，解决 1320px 封顶导致的过窄问题。
- **商品**：午餐包是第一个物件，三个尺寸，两种颜色（Chalk / Ink）。蓝色属于品牌层，不是商品色。
- **性能**：商品图 WebP（26KB + 160KB），PNG 源文件移入 `docs/assets/`，不参与构建。
- **边界**：不复制任何饮料品牌的 logo、瓶身、包装或字体资产；只借用“清爽、通透、功能性”的公共气质。

## 仍为演示

图片、尺寸、容量、重量、材质、价格和运费为概念或样例数据；支付、物流、邮件与库存未接入。页面不声称转化提升，只完成品牌表达、信息架构与交互流程的本地验证。
