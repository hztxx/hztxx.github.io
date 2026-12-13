// 站点级信息集中在这里，页面和 RSS / sitemap 都从这里取，改一处就够。
export const SITE = {
  name: 'hztxx 的博客',
  title: 'hztxx 的博客',
  subtitle: '不求章句完备，只记一念所至。',
  description: '记录学习、技术与生活的一些片段。',
  author: 'hztxx',
  // 页头品牌下面那行小字
  tagline: 'log.txt',
  // 站点地址：跟着 astro.config.mjs 的 site 走，迁移域名时只需设 SITE_URL 环境变量
  url: import.meta.env.SITE || 'https://hztxx.github.io',
  github: 'https://github.com/hztxx',
  // 页头 GitHub 卡片实时拉取头像和昵称，拉不到就用这里的兜底
  githubUser: 'hztxx',
  // 头像：把图片放到 public/images/ 下，这里填站点内路径，例如 '/images/avatar.png'。
  // 留空则退回首字母徽标（author 的第一个字），页头和「关于」页同时生效。
  avatar: '/images/avatar.jpg',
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
