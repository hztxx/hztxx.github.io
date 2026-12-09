# hztxx 的博客

用 [Astro](https://astro.build) 重写的个人博客。文章是仓库里的 Markdown，构建后是纯静态站点，部署在 GitHub Pages 上。

网站结构参考了 [zuoliangyu.github.io](https://github.com/zuoliangyu/zuoliangyu.github.io-main) 的实现：Astro 工程 + 组件化布局 + 数据集中管理 + GitHub Actions 自动部署。视觉和内容仍是 hztxx 自己的。

## 特性

- 文章链接保持 `/2026/12/09/slug/` 的形式，改版前的地址不会失效
- 浅色 / 深色主题，跟随系统，可手动切换并记住选择
- 首页按标签筛选 + 站内搜索（按需加载索引，支持正文）
- 归档按年 / 月分页，另有 `atom.xml`、`sitemap.xml`
- 右下角有一只 Live2D 看板娘（[live2d-widget](https://github.com/stevenjoezhang/live2d-widget)，资源全部自托管），摸头有反应，可以换装、拍照、说一言
- 无前端框架、无统计脚本，首屏只有 HTML + 一份 CSS + 少量内联脚本

## 看板娘

`src/data/site.ts` 里的 `MASCOT` 决定右下角出现什么：

| 值 | 效果 |
| --- | --- |
| `'live2d'` | Live2D 模型（默认，Potion-Maker/Pio） |
| `'dog'` | 手绘 SVG 金毛（`components/DogMascot.astro`，不依赖 WebGL） |
| `'none'` | 不显示 |

Live2D 的部分全部在 `public/live2d/`，构建时原样拷进 `dist/`，不请求任何 CDN：

```
public/live2d/
  autoload.js       本地化的入口（改过路径，加了空闲加载）
  site.css          本站样式微调（挪到右下角、气泡位置、深色模式配色）
  waifu.css         来自 live2d-widget v1.0.1 dist
  waifu-tips.js     同上
  waifu-tips.json   本站自己写的台词：悬停/点击/季节/时段/欢迎语
  live2d.min.js     Cubism 2 运行时
  chunk/            waifu-tips.js 的按需 chunk
  model_list.json   模型清单（目前只有一个）
  model/Potion-Maker/Pio/
    index.json      模型定义（动作、命中区域、layout）
    model.moc       模型本体
    textures.cache  换装列表
    textures/*.png  4 套衣服
    motions/*.mtn   待机、睡觉、摸头等 23 个动作
```

想换台词：改 `public/live2d/waifu-tips.json`，`selector` 写页面上真实的 CSS 选择器即可。
想换模型：把新模型按 `model/<作者>/<名字>/` 放进去（`index.json` + `model.moc` + `textures/` + `motions/`），
在 `model_list.json` 里加上路径，再把 `autoload.js` 的 `modelId` 指过去。
换装按钮读的是 `textures.cache`，只列你放进去的图，不然会 404。

> 说明：`chunk/index.js` 用的是 WebGL 2，很老的浏览器或关掉硬件加速的环境里模型不会显示。
> 手机上照常加载，只是靠 `site.css` 缩到 150px、工具栏只留一个「再见」按钮（触摸屏没有 hover）；
> 屏幕窄于 320px、或用户开了「减少动态效果」时才不加载。

## 换头像

页头左上角的方标和「关于」页顶部的头像共用一个配置：

1. 把图片放进 `public/images/`，例如 `public/images/avatar.png`（正方形、256×256 以上，PNG/WebP 都行）；
2. 改 `src/data/site.ts` 里的 `avatar`：

```ts
avatar: '/images/avatar.png',
```

路径写站点内的绝对路径（以 `/` 开头），**不要**带 `public`。留空 `avatar: ''` 就退回首字母徽标（取 `author` 的第一个字），两种状态都是圆角方块、`object-fit: cover` 自动裁切。

浏览器标签页上的图标是另一个文件：`public/favicon.svg`，直接覆盖它就行（`Base.astro` 里写死了 `/favicon.svg`，换名字要同步改那一行）。

## 本地开发

需要 Node.js 18.17+（推荐 20 / 22）。

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # 产物在 dist/
npm run preview  # 预览构建结果
```

## 写一篇新文章

在 `src/content/blog/` 下新建 `.md` 文件，文件名就是 slug：

```markdown
---
title: 文章标题
date: 2026-12-10
summary: 一句话摘要，会显示在列表和 RSS 里。
tags:
  - 技术
  - CSS
order: 0        # 同一天多篇时的排序，可选
featured: false # 是否作为首页置顶大卡片，可选
draft: false    # 草稿只在 dev 环境可见，可选
---

正文……
```

访问地址会按日期自动生成：`/2026/12/10/文件名/`。

## 目录结构

```
src/
  components/    页头、页脚、文章卡片、归档列表、看板娘
  content/blog/  文章（Markdown）
  data/site.ts   站点信息与导航
  layouts/       Base 布局（head、主题脚本、灯箱）
  lib/posts.ts   日期、链接、阅读时长、分组等工具
  pages/         首页、文章、归档、关于、友链、图库、404、RSS/Sitemap/搜索索引
  styles/        global.css
public/          favicon、robots.txt、图片
```

## 部署

站点在 <https://hztxx.github.io/>。推送到 `main` 后，`.github/workflows/pages.yml` 会构建并发布到 GitHub Pages。

仓库 **Settings → Pages → Source** 必须是 **GitHub Actions**。如果这里是「Deploy from a branch」，
每次推送除了本仓库的 workflow，还会多跑一个内置的 `pages build and deployment`（用 Jekyll 构建仓库根目录，
对 Astro 工程必然失败），提交上就会挂一个红色的 ×，而真正的部署又轮不到 Actions 来做。
改成 GitHub Actions 后，内置的那条就不再触发。

改版前的 Hexo 站历史保留在分支 `legacy-hexo` 上，需要回滚可以 `git switch legacy-hexo`。

## 备份

改版前的 Hexo 静态站完整备份在 `../_backup/hztxx-static-20261209/`。
