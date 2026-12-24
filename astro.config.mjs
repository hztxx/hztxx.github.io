import { defineConfig } from 'astro/config';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// GitHub Pages 项目站点挂在根路径 https://hztxx.github.io/，因此不需要 base。
// trailingSlash: 'always' 让产物是 /2026/12/09/slug/index.html，
// 与改版前 Hexo 生成的地址完全一致，旧链接不会失效。
// 站点地址：默认还是 GitHub Pages；迁移到 Cloudflare Pages 时用环境变量覆盖，
// 例如 SITE_URL=https://xxx.pages.dev npm run build。
const site = process.env.SITE_URL ?? 'https://hztxx.github.io';

export default defineConfig({
  site,
  trailingSlash: 'always',
  prefetch: true,
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      wrap: true,
    },
  },
});
