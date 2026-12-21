import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// The site is served from the GitHub Pages project URL
// (https://<owner>.github.io/<repo>/). SITE_URL and BASE_PATH override the
// defaults, e.g. with the `origin` and `base_path` outputs of
// actions/configure-pages, or when moving to a custom domain (BASE_PATH=/).
const site = process.env.SITE_URL || 'https://hermeto-fullsend.github.io';
const base = process.env.BASE_PATH || '/website';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [mdx()],
  markdown: {
    // Code colors come from the --astro-code-* tokens in src/styles/tokens.css,
    // so highlighted code follows the light/dark scheme like the rest of the site.
    shikiConfig: { theme: 'css-variables' },
  },
});
