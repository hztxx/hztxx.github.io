import type { APIRoute } from 'astro';
import { getPosts } from '../lib/posts';

/** 把 Markdown 洗成纯文本，供站内搜索匹配 */
const plain = (markdown: string) =>
  markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^#{1,6}\s*/gm, ' ')
    .replace(/[>*_`~|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

export const GET: APIRoute = async () => {
  const posts = await getPosts();

  const items = posts.map((post) => {
    const text = plain(post.body ?? '').slice(0, 4000);
    const haystack = `${post.data.title} ${post.data.tags.join(' ')} ${post.data.summary} ${text}`
      .toLowerCase()
      .replace(/\s+/g, ' ');

    return {
      id: post.id,
      title: post.data.title,
      summary: post.data.summary,
      tags: post.data.tags,
      haystack,
    };
  });

  return new Response(JSON.stringify(items), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
