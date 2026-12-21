// RSS feed of published blog posts, served at /blog/rss.xml.
import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { BLOG_DESCRIPTION, BLOG_TITLE } from '../../config';
import { getPublishedPosts, postUrl } from '../../utils/blog';
import { withBase } from '../../utils/url';

export async function GET(context: APIContext) {
  const posts = await getPublishedPosts();
  return rss({
    title: BLOG_TITLE,
    description: BLOG_DESCRIPTION,
    // The channel links to the blog. Item links are base-aware paths, which
    // rss() resolves against this URL's origin.
    site: new URL(withBase('/blog/'), context.site).href,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: postUrl(post),
    })),
  });
}
