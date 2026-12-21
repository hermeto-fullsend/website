// Blog helpers shared by the post list, post pages, RSS feed and header, so
// they always agree on which posts are published.
import { getCollection, type CollectionEntry } from 'astro:content';
import { withBase } from './url';

export type BlogPost = CollectionEntry<'blog'>;

/**
 * Posts to show, newest first. Drafts are included in `npm run dev` so authors
 * can preview them, and left out of production builds.
 */
export async function getPublishedPosts(): Promise<BlogPost[]> {
  const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** The base-aware URL of a post page. */
export function postUrl(post: BlogPost): string {
  return withBase(`/blog/${post.id}/`);
}

const dateFormat = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' });

/** A human-readable date, e.g. "March 5, 2026". Frontmatter dates are UTC. */
export function formatDate(date: Date): string {
  return dateFormat.format(date);
}
