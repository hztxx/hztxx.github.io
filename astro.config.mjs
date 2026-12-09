import { defineConfig } from 'astro/config';

// GitHub Pages 项目站点挂在根路径 https://hztxx.github.io/，因此不需要 base。
// trailingSlash: 'always' 让产物是 /2026/12/09/slug/index.html，
// 与改版前 Hexo 生成的地址完全一致，旧链接不会失效。
export default defineConfig({
  site: 'https://hztxx.github.io',
  trailingSlash: 'always',
  prefetch: true,
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      wrap: true,
    },
  },
});
