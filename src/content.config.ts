// Content collections. https://docs.astro.build/en/guides/content-collections/
import { defineCollection } from 'astro:content';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

export const collections = {
  // Wiki pages (Starlight). Only src/content/docs/wiki/ is used, so every
  // page is served under /wiki/.
  docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),
};
