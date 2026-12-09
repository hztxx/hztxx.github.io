import type { APIRoute } from 'astro';
import { SITE } from '../data/site';
import { fmtDate, getPosts, groupByYear, postPath } from '../lib/posts';

export const GET: APIRoute = async () => {
  const posts = await getPosts();
  const groups = groupByYear(posts);
  const latest = posts[0] ? fmtDate(posts[0].data.date) : fmtDate(new Date());

  const urls: { loc: string; lastmod: string; priority: string }[] = [
    { loc: '/', lastmod: latest, priority: '1.0' },
    { loc: '/archives/', lastmod: latest, priority: '0.7' },
    { loc: '/about/', lastmod: latest, priority: '0.5' },
    { loc: '/friends/', lastmod: latest, priority: '0.4' },
    { loc: '/gallery/', lastmod: latest, priority: '0.4' },
  ];

  for (const post of posts) {
    urls.push({ loc: postPath(post), lastmod: fmtDate(post.data.date), priority: '0.8' });
  }

  for (const group of groups) {
    urls.push({
      loc: `/archives/${group.year}/`,
      lastmod: fmtDate(group.posts[0].data.date),
      priority: '0.5',
    });
    for (const month of group.months) {
      urls.push({
        loc: `/archives/${group.year}/${month.month}/`,
        lastmod: fmtDate(month.posts[0].data.date),
        priority: '0.4',
      });
    }
  }

  const body = urls
    .map(
      ({ loc, lastmod, priority }) => `  <url>
    <loc>${new URL(loc, SITE.url).href}</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>${priority}</priority>
  </url>`,
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
