---
name: hztxx-blog-paper-ink
version: 2.0
description: "纸墨（Paper & Ink）——一个为个人技术博客设计的中文阅读界面。米白纸面打底，深墨绿作唯一彩色重音，宋体只出现在标题上，其余交给无衬线与等宽字体；版面的结构由 1px 栏线承担，而不是阴影和卡片堆叠。整套系统追求的是「一本可以滚动阅读的小书」，而不是「一个产品落地页」。"
colors:
  paper: "#f7f6f2"
  paper-deep: "#efeee8"
  page: "#fffefa"
  page-soft: "#faf9f4"
  ink: "#1a1d1a"
  ink-body: "#3d443f"
  ink-muted: "#5c645e"
  ink-faint: "#8a918b"
  rule: "#e3e1d7"
  rule-strong: "#cdcabd"
  accent: "#0f7a5a"
  accent-deep: "#0a5f46"
  accent-wash: "rgba(15, 122, 90, 0.075)"
  accent-line: "rgba(15, 122, 90, 0.30)"
  chip: "#f1efe7"
  night-paper: "#0c0f0d"
  night-page: "#121614"
  night-ink: "#e7ebe6"
  night-rule: "#242a26"
  night-accent: "#4fd18f"
typography:
  display-hero:
    fontFamily: Songti SC / Source Han Serif SC / SimSun
    fontSize: 30–50px
    fontWeight: 600
    lineHeight: 1.22
    letterSpacing: 0.005em
  display-article:
    fontFamily: Songti SC / SimSun
    fontSize: 30–39px
    fontWeight: 600
    lineHeight: 1.32
  title-card:
    fontFamily: Songti SC / SimSun
    fontSize: 26px
    fontWeight: 600
    lineHeight: 1.4
  body:
    fontFamily: system-ui / PingFang SC / Microsoft YaHei
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.75
  body-prose:
    fontFamily: system-ui
    fontSize: 16.3px
    lineHeight: 1.92
    maxWidth: 40rem
  meta:
    fontFamily: ui-monospace / Cascadia Code / Consolas
    fontSize: 11–12px
    letterSpacing: 0.14em
  page-title:
    fontFamily: system-ui
    fontSize: 15.2px
    fontWeight: 600
    letterSpacing: 0.02em
---

# 纸墨 · Paper & Ink

## Overview

这个博客是「写下来的地方」，不是「展示作品的地方」。所以界面只做三件事：把字排好、把结构说清楚、把颜色收住。

三条底层判断：

1. **底色是纸，不是白。** `#f7f6f2` 的米白带一点暖，长时间阅读不刺眼，也让深绿显得像墨而不是荧光。
2. **结构用线，不用盒子。** 分区靠 1px 栏线（`--border`）切分，卡片默认无阴影、无描边加粗，只有 hover 时抬 2px 并浮出极浅的影。页面上不允许出现「三个白盒子各带一圈灰边」的模板感。
3. **宋体只负责「像书」的那几个位置。** Hero 标题、文章标题、置顶卡标题、页脚站名。正文一律无衬线，保证屏幕上 16px 中文的清晰度；元信息一律等宽，负责「技术博客」的理性口吻。

## Colors

| 角色 | 浅色 | 深色 | 用法 |
| --- | --- | --- | --- |
| 纸面 | `#f7f6f2` | `#0c0f0d` | 页面底色 |
| 纸面深处 | `#efeee8` | `#0f1310` | 表头、代码行号区、次级区块 |
| 纸 | `#fffefa` | `#121614` | 卡片、搜索框、置顶卡 |
| 墨 | `#1a1d1a` | `#e7ebe6` | 标题、强调 |
| 正文墨 | `#3d443f` | `#c8cec9` | 长文正文 |
| 淡墨 | `#5c645e` | `#9aa49c` | 摘要、说明文字 |
| 极淡 | `#8a918b` | `#737d76` | 元信息、序号 |
| 栏线 | `#e3e1d7` | `#242a26` | 所有 1px 分隔 |
| 墨绿 | `#0f7a5a` | `#4fd18f` | 唯一重音 |
| 深墨绿 | `#0a5f46` | `#7ee787` | 链接 hover、当前项 |

墨绿的使用是配额制，一屏内最多出现在这五处：Hero 标题里的半句、当前导航下划线、选中的标签、引用块左侧竖线、代码块语言条。别的地方一律用墨色层级表达强弱。

## Typography

### 分工

- **宋体（Songti SC → SimSun 回退）**：Hero、文章 h1、置顶卡标题、页脚站名。只在 26px 以上使用，小于这个尺寸的宋体在 Windows 上会碎。
- **无衬线（system-ui / PingFang SC / Microsoft YaHei）**：正文、导航、按钮、摘要。
- **等宽（Cascadia Code / Consolas）**：日期、标签、计数、分区标题的 `//` 前缀、代码。

### 尺度

| 层级 | 字号 | 行高 | 字距 | 场景 |
| --- | --- | --- | --- | --- |
| Hero | clamp 30–50px | 1.22 | 0.005em | 首页标语 |
| 文章 h1 | clamp 30–39px | 1.32 | 0.005em | 正文页标题 |
| 卡片标题 | 16.3px | 1.5 | 0 | 列表卡 |
| 正文 | 16.3px | 1.92 | 0 | `.prose` |
| 摘要 | 14px | 1.68 | 0 | 卡片摘要 |
| 元信息 | 11–11.5px | 1.4 | 0.14em | 日期、标签、计数 |

中文一律不加负字距（会让字挤在一起），只有纯英文展示字可以用 `-0.02em`。中文小字加字距时必须 ≥ 0.12em，否则看起来像排版事故。

## Layout

- 容器 1120px，左右 24px 内边距；正文列 40rem（约 640px），右侧目录 200px。
- 首页是 6 列栅格：普通卡占 2 列，最后一行剩 1 张占满 6 列、剩 2 张各占 3 列。
- 垂直节奏：Hero 上 76 / 下 40，工具栏 14，分区标题上 44，卡间距 16，页脚上 88。
- **栏线是结构本身**：Hero 底边、工具栏底边、分区标题上边、卡片底栏、页脚上边、文章页标题下边，全部 1px `--border`。任何新增区块先问「它该用哪条线切开」，而不是「加个卡片包起来」。

## Shapes

- 圆角：卡片 10、置顶卡 12、按钮/输入 7–8、头像 5。同一屏内不出现三种以上的圆角。
- 阴影默认不存在；hover 用 `0 1px 2px + 0 14px 32px -18px` 的极轻投影，深色模式下改为 1px 外描边。
- 位移上限 2px。不做缩放、不做旋转。

## Components

### Header
56px 高，半透明纸色 + 14px 模糊，底部 1px 栏线。当前导航用墨绿文字加 1px 底部内阴影，不用药丸背景。

### Hero
四段式：等宽眉标（前置 28px 短横）→ 宋体大标题（后半句墨绿）→ 一句说明（≤52ch）→ 社交按钮。**没有渐变、没有网格底纹、没有光晕**。

### Stats
Hero 下方一条横线之上的四格：数字用等宽 23px，标签 11.5px 加 0.14em 字距，格与格之间用竖栏线分隔，不用卡片。移动端折成 2×2。

### Toolbar
吸底，搜索框（纸色、8px 圆角、聚焦时边框转墨绿）＋标签条。标签是透明底、6px 圆角的等宽小字，选中态才有 `accent-wash` 底和 `accent-line` 边。计数以 0.66rem 附在标签后。

### Section head
上方 1px 栏线 + 等宽 `//` 前缀（墨绿、0.75 透明度），标题 15.2px 常规字距，右侧「N 篇 · 按时间倒序」用极淡色。

### Featured
左侧 2px 墨绿竖线，纸色底，12px 圆角，26px 内边距。标题宋体 26px，摘要 ≤58ch，日期右上，右下角 32px 圆形箭头。整卡可点。

### Card
纸色底、10px 圆角、无阴影。顶部一行：日期（等宽 11.5px）＋右侧两位序号；标题 16.3px；摘要 3 行截断；底部 1px 栏线，左侧标签用 `·` 分隔、右侧「N 分钟 →」。hover：边框转 `--border-strong`、上浮 2px、标题出现墨绿下划线。

### Article head
Kicker（日期 / 分钟 / 字数 / 标签，等宽）→ 宋体 h1（≤24ch）→ 摘要（≤44ch）→ 下方 1px 栏线。

### TOC
右栏 200px，左侧 1px 栏线，标题等宽大写「目录」，条目 12.8px、行高 1.55，当前项墨绿。

### Prose
40rem 宽，16.3px/1.92，正文墨色 `--text-soft`，加粗回到纯墨。h2 顶部留 2.6em，前置 3px 墨绿竖条（`::before`）。引用块：左侧 2px 墨绿 + `accent-wash` 底 + 右侧 8px 圆角。分隔线 1px 栏线。

### Code
深色块 `#0f1720`，10px 圆角，顶部 1.85rem 语言条（`data-language`，等宽 0.64rem，0.14em 字距，下边 1px 白色 7% 线）。行内代码用 `--chip` 底 + 4px 圆角。

### Table
外框 1px 栏线、8px 圆角；表头 `#f1efe6` 底、等宽 0.74rem、字重 600；单元格只有横线，最后一行的下边线去掉。

### Footer
1px 栏线上边，站名用宋体，链接等宽 13px，最底一行 `© … POWERED BY ASTRO … // EOF — KEEP BUILDING` 用 0.04em 字距收尾。

## Do's and Don'ts

**Do**
- 先画栏线，再决定要不要容器。
- 墨绿只做重音，一屏不超过五处。
- 中文标题用宋体，正文用无衬线，元信息用等宽——三者不要串岗。
- 留白按 8 的倍数走，宁可多 8px 也不要挤。
- 深色模式与浅色模式共用同一套结构，只换 token。

**Don't**
- 不要给卡片加默认阴影或加粗描边。
- 不要在 Hero 用渐变、网格、光晕、粒子。
- 不要给中文加负字距，不要在 26px 以下用宋体。
- 不要同一屏出现三种圆角或三种墨绿深浅。
- 不要用 emoji 当图标，不要给标题加下划线装饰。

## Responsive

- 980px：Hero 改单列；文章页目录隐藏，正文单列；图库两列。
- 760px：正文 15px 起；导航换行独占一行；统计 2×2；工具栏纵向堆叠；标签条换行（不横向滚动，避免切半）。
- 480px 以下：Hero 字号下限 30px；卡片内边距 20px；正文 16px。

## Iteration Guide

1. 改颜色只改 `:root` 与 `:root[data-theme='dark']` 两组 token，不要在组件里写死色值。
2. 新增组件先归类：它是「纸」「线」还是「墨」？三类之外不新增第四个视觉元素。
3. 任何 hover 只允许两种变化：位移 ≤2px、颜色转深一档。
4. 截图验收：1440 宽浅色 + 深色、760 宽、420 宽四张，检查栏线是否连续、墨绿是否超配额。
5. 改动后在 `npm run build` 里确认 16 个页面全部生成，再截图对比。
