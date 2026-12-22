import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import starlight from '@astrojs/starlight';
import { GITHUB_URL, SITE_TITLE } from './src/config.ts';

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
  // Starlight turns on link prefetching for every page unless this is set.
  // Keep the site free of that extra client script.
  prefetch: false,
  integrations: [
    // The wiki. Pages live in src/content/docs/wiki/ and are served under
    // /wiki/; the rest of the site keeps its own pages and layout.
    // https://starlight.astro.build/reference/configuration/
    starlight({
      title: `${SITE_TITLE} Wiki`,
      // Theme: Starlight's custom properties mapped to src/styles/tokens.css.
      customCss: ['./src/styles/wiki.css'],
      social: [{ icon: 'github', label: 'GitHub', href: GITHUB_URL }],
      // New pages in src/content/docs/wiki/ appear here automatically.
      sidebar: [{ autogenerate: { directory: 'wiki' } }],
      components: {
        // "Experimental website" notice, as on the rest of the site.
        Banner: './src/components/wiki/Banner.astro',
        // Favicon from src/assets/logo.png, as on the main site.
        Head: './src/components/wiki/Head.astro',
        // Logo and title link back to the main site.
        SiteTitle: './src/components/wiki/SiteTitle.astro',
        // Docs link next to the GitHub icon.
        SocialIcons: './src/components/wiki/SocialIcons.astro',
        // No theme picker: the color scheme follows the system setting, as
        // on the main site.
        ThemeProvider: './src/components/wiki/ThemeProvider.astro',
        ThemeSelect: './src/components/wiki/ThemeSelect.astro',
      },
      // Otherwise Starlight's 404 page would become the 404 page of the
      // whole site, not only of the wiki.
      disable404Route: true,
    }),
    // Starlight's code blocks (astro-expressive-code) must come before mdx().
    mdx(),
  ],
  markdown: {
    // Code colors come from the --astro-code-* tokens in src/styles/tokens.css,
    // so highlighted code follows the light/dark scheme like the rest of the site.
    shikiConfig: { theme: 'css-variables' },
  },
});
