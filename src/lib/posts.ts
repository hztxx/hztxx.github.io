import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

// 站点统一按北京时间展示，和改版前一致
const TZ = 'Asia/Shanghai';

const dateParts = (date: Date) =>
  Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', {
      timeZone: TZ,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    })
      .formatToParts(date)
      .map((p) => [p.type, p.value]),
  ) as { year: string; month: string; day: string };

export const yearOf = (post: Post) => dateParts(post.data.date).year;
export const monthOf = (post: Post) => dateParts(post.data.date).month;
export const dayOf = (post: Post) => dateParts(post.data.date).day;

/** 2026-12-09 */
export const fmtDate = (date: Date) => {
  const p = dateParts(date);
  return `${p.year}-${p.month}-${p.day}`;
};

/** 2026 年 12 月 9 日 */
export const fmtDateCN = (date: Date) =>
  new Intl.DateTimeFormat('zh-CN', { timeZone: TZ, dateStyle: 'long' }).format(date);

/** 12/09，不是今年的带上年份 */
export const fmtShort = (date: Date, now = new Date()) => {
  const p = dateParts(date);
  const thisYear = dateParts(now).year;
  return p.year === thisYear ? `${p.month}/${p.day}` : `${p.year}/${p.month}/${p.day}`;
};

/** 与改版前 Hexo 完全一致的链接：/2026/12/09/december-week-one/ */
export const postPath = (post: Post) =>
  `/${yearOf(post)}/${monthOf(post)}/${dayOf(post)}/${post.id}/`;

const CJK = /[\u3400-\u9fff\uf900-\ufaff]/g;

/** 中文按 350 字/分钟，英文按 200 词/分钟估算 */
export function readingMinutes(post: Post, body = post.body ?? '') {
  const text = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/!?\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/[#>*_`~|-]/g, ' ');
  const cjk = (text.match(CJK) ?? []).length;
  const words = text.replace(CJK, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(cjk / 350 + words / 200));
}

/** 拿到全部文章：过滤草稿，按时间倒序，同一天按 order 正序 */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => {
    const diff = b.data.date.getTime() - a.data.date.getTime();
    return diff !== 0 ? diff : a.data.order - b.data.order;
  });
}

export function totalWords(posts: Post[]) {
  return posts.reduce((n, p) => n + (p.body ?? '').replace(/\s+/g, '').length, 0);
}

export const tagCounts = (posts: Post[]) => {
  const map = new Map<string, number>();
  for (const post of posts) for (const tag of post.data.tags) map.set(tag, (map.get(tag) ?? 0) + 1);
  // 数量多的在前，同数量按首次出现顺序
  return [...map.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'zh-CN'));
};

export interface MonthGroup {
  month: string;
  label: string;
  posts: Post[];
}

export interface YearGroup {
  year: string;
  posts: Post[];
  months: MonthGroup[];
}

/** 按年 / 月分组，供归档页复用 */
export function groupByYear(posts: Post[]): YearGroup[] {
  const years = new Map<string, Post[]>();
  for (const post of posts) {
    const y = yearOf(post);
    if (!years.has(y)) years.set(y, []);
    years.get(y)!.push(post);
  }
  return [...years.entries()]
    .sort((a, b) => Number(b[0]) - Number(a[0]))
    .map(([year, yearPosts]) => {
      const months = new Map<string, Post[]>();
      for (const post of yearPosts) {
        const m = monthOf(post);
        if (!months.has(m)) months.set(m, []);
        months.get(m)!.push(post);
      }
      return {
        year,
        posts: yearPosts,
        months: [...months.entries()]
          .sort((a, b) => Number(b[0]) - Number(a[0]))
          .map(([month, monthPosts]) => ({
            month,
            label: `${Number(month)} 月`,
            posts: monthPosts,
          })),
      };
    });
}
