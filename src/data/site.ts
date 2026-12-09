// 站点级信息集中在这里，页面和 RSS / sitemap 都从这里取，改一处就够。
export const SITE = {
  name: 'hztxx 的博客',
  title: 'hztxx 的博客',
  subtitle: '记录学习、技术与生活的一些片段。',
  description: '记录学习、技术与生活的一些片段。',
  author: 'hztxx',
  // 页头品牌下面那行小字
  tagline: 'log.txt',
  url: 'https://hztxx.github.io',
  github: 'https://github.com/hztxx',
  // 页头 GitHub 卡片实时拉取头像和昵称，拉不到就用这里的兜底
  githubUser: 'hztxx',
  locale: 'zh-CN',
  lang: 'zh-CN',
  motto: '先让代码跑起来，再让它跑得漂亮。',
} as const;

// 右下角的看板娘：'live2d' = Live2D 模型（public/live2d），'dog' = 手绘 SVG 小狗，'none' = 不要
export type MascotKind = 'live2d' | 'dog' | 'none';
export const MASCOT: MascotKind = 'live2d';

export const NAV = [
  { label: '首页', href: '/' },
  { label: '归档', href: '/archives/' },
  { label: '关于', href: '/about/' },
  { label: '友链', href: '/friends/' },
  { label: '图库', href: '/gallery/' },
] as const;
