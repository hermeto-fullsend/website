// Content collections. See README.md ("Writing a blog post", "Adding a wiki page")
// for how to add a post or a page.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

const blog = defineCollection({
  // The file name (without extension) becomes the post URL: blog/<name>/.
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    // Shown on the post list and used for the description meta tags.
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().optional(),
    // Drafts show in `npm run dev` but are left out of the production build.
    draft: z.boolean().default(false),
  }),
});

export const collections = {
  blog,
  // Wiki pages (Starlight). Only src/content/docs/wiki/ is used, so every
  // page is served under /wiki/.
  docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),
};
