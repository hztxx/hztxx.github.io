import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// 文章用 Markdown 维护，放在 src/content/blog/ 下。
// 文件名即 slug：december-week-one.md -> /2026/12/09/december-week-one/
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    // 同一天有多篇时用它决定顺序，小的排前面
    order: z.number().default(0),
    // 首页顶部大卡片推荐
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
