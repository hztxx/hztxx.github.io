import type { APIRoute } from 'astro';
import { SITE } from '../data/site';
import { fmtDate, getPosts, postPath } from '../lib/posts';

const esc = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

export const GET: APIRoute = async () => {
  const posts = await getPosts();
  const updated = posts[0]?.data.date ?? new Date();

  const entries = posts
    .map((post) => {
      const url = new URL(postPath(post), SITE.url).href;
      const published = `${fmtDate(post.data.date)}T09:00:00+08:00`;

      return `  <entry>
    <title>${esc(post.data.title)}</title>
    <link href="${url}" rel="alternate" type="text/html"/>
    <id>${url}</id>
    <published>${published}</published>
    <updated>${published}</updated>
    <summary type="html">${esc(post.data.summary)}</summary>
${post.data.tags.map((tag) => `    <category term="${esc(tag)}"/>`).join('\n')}
  </entry>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>${esc(SITE.title)}</title>
  <subtitle>${esc(SITE.description)}</subtitle>
  <link href="${SITE.url}/atom.xml" rel="self" type="application/atom+xml"/>
  <link href="${SITE.url}/" rel="alternate" type="text/html"/>
  <updated>${updated.toISOString()}</updated>
  <id>${SITE.url}/</id>
  <author>
    <name>${esc(SITE.author)}</name>
    <uri>${SITE.github}</uri>
  </author>
  <rights>© ${new Date().getFullYear()} ${esc(SITE.author)}</rights>
${entries}
</feed>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/atom+xml; charset=utf-8' },
  });
};
