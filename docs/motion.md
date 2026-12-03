# Little Else — 动效节奏

2026-12-03

这一轮不是给每个元素加动画，而是给整站一条共同的拍子：**首屏有先后、滚动有阶梯、反馈要快、浮层慢进快出**。所有动效只改变 `opacity` / `transform` / `clip-path`，不触发布局。

## 时间与缓动

| Token | 值 | 用途 |
| --- | --- | --- |
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | 默认的“慢下来”曲线，替代原来的弱 ease |
| `--ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | 关闭 / 退出 |
| `--dur-1` | `140ms` | 按压、按钮反馈 |
| `--dur-2` | `240ms` | 悬停、颜色、下划线 |
| `--dur-3` | `520ms` | 小范围内容进入 |
| `--dur-reveal` | `760ms` | 滚动进入的默认时长 |
| `--dur-media` | `1100ms` | 大图 / 媒体进入 |
| `--stagger` | `70ms` | 同级元素之间的拍子 |

原则：**进得慢、退得快**。滚动进入 760–1100ms，浮层关闭 220ms，悬停 240ms，按压 140ms。

## 编排

### 首屏（Home）

| 元素 | 延迟 | 时长 | 动作 |
| --- | --- | --- | --- |
| 字标上方 eyebrow | 70ms | 700ms | 上浮 18px + 淡入 |
| 页面本身 | 0ms | 420ms | 整页淡入（不位移，避免影响 `position: fixed`） |
| 圆形印章 | 190ms | 1000ms | 轻微旋转 -8° + 缩放 0.94 |
| 字标 | 170ms | 1000ms | clip-path 自下而上揭示 + 0.08em 上移 |
| 主句 | 360ms | 820ms | 上浮 + 淡入 |
| Shop 链接 | 460ms | 720ms | 上浮 + 淡入 |
| tagline | 540ms | 720ms | 上浮 + 淡入 |
| campaign 图 | 120ms | 1100ms | 淡入 + 1.06 → 1 缓慢回正 |

节奏是：**eyebrow → 字标 → 主句 → 入口 → tagline**，图片作为底子先淡入，不抢字标。

### 滚动进入

- 默认 `[data-reveal]`：上浮 22px + 淡入，760ms。
- `[data-reveal="media"]`：淡入 + 1.012 → 1，内部图片 1.045 → 1；不用 clip-path 隐藏自身，避免 IntersectionObserver 把元素判成“不可见”。
- `[data-reveal-group]` 内的元素按列错开：网格用 `index % 列数 × 70ms`，单列最多 5 拍。商品卡 3 列 → 0 / 70 / 140ms，换行重新起拍。
- `[data-reveal-delay="150"]` 可以手动指定延迟，用于 PDP 的“主图 → 缩略图 → 信息”这类固定顺序。

### 微交互

| 元素 | 动作 |
| --- | --- |
| 主导航 | 下划线从右向左收起、从左向右展开（380ms），替代静态蓝边 |
| 文本链 / hero link | 箭头右移 3px，gap 同步变化 |
| 主按钮 | hover 上浮 1px，active 回位 |
| 品类卡 | 图片 1.035 倍、标题变钴蓝、箭头右移 6px |
| 商品卡 | 图片 1.04 倍；Buy 链接的 external 图标右上移 2px |
| Journal | 图片 1.035 倍、标题变钴蓝 |
| 帮助索引 | 箭头右移 4px |
| FAQ / 手风琴 | 图标旋转 260ms，展开内容 320ms 上浮 |
| 移动端 PDP | 底部 Buy 条 420ms 滑入 |

### 浮层

- Modal：380ms 上浮 + 轻微缩放进入；220ms 淡出。
- Quick view：460ms 上浮 + 缩放；220ms 淡出；媒体先淡入 70ms。
- 遮罩：320ms 淡入；关闭 220ms。
- 移动菜单：340ms 下拉；5 个菜单项每项错开 40ms。

## 实现

- `src/lib/motion.ts`
  - `useMotionSystem()`：`useLayoutEffect` 中给 `<html>` 加 `.motion-ready`，用 **一个** IntersectionObserver 观察所有 `[data-reveal]`，并用 MutationObserver 接管路由切换、筛选、浮层里后加进来的节点。
  - `useDismiss()`：先播放 220ms 退出，再通知父级卸载 dialog。
- `data-reveal` / `data-reveal-group` / `data-reveal-delay` 是唯一需要页面标记的东西；没有引入动画库。
- CSS 集中在 `src/styles.css` 末尾的 `Motion — one rhythm for the storefront`。
- 无 JS 时不会加 `.motion-ready`，内容全部可见。

## 无障碍

- `prefers-reduced-motion: reduce`：所有 reveal 直接可见、没有 clip/位移，hero、路由、浮层动画全部关闭。
- 不支持 `IntersectionObserver` 的浏览器：不添加 `.motion-ready`，内容保持可见。
- 动效不隐藏焦点，不移除键盘可达性；只使用 opacity / transform，不改变阅读顺序。

## 验收

- Chrome headless 1440×900 与 390×844：首屏、滚动、Shop 筛选、Quick view、Search、移动菜单与 TikTok Shop Buy 链接均正常。
- 首屏四帧见 `docs/qa/motion-hero-sequence.png`（240 / 400 / 720 / 1040ms）；完整 0–1600ms 节奏见 `docs/qa/motion-hero.gif`。
- `prefers-reduced-motion` 模拟下：所有 `[data-reveal]` 透明度为 1，hero / route 动画为 `none`。
- 无横向溢出；控制台无异常；`npm run build` 与 `npm test` 通过。
