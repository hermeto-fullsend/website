# AGENTS.md

Context for humans and agents working on the Hermeto website.

## Stack

- [Astro](https://astro.build/) with `output: 'static'`. There is no runtime
  backend; `npm run build` produces plain HTML/CSS in `dist/`.
- No client-side UI framework (React, Vue, Svelte, ...). Use Astro components.
  Small vanilla `<script>` blocks inside a component are fine (see the copy
  button in `src/components/CodeBlock.astro`). Adding a framework needs a
  justification in the PR.
- Dependencies are pinned to exact versions (`npm install --save-exact`) and
  locked in `package-lock.json`. Always commit the lockfile, and use `npm ci`
  to install.
- Node.js version: see `engines` in `package.json` and `.nvmrc`.

## Directory layout

```text
astro.config.mjs          Astro config: site, base path, integrations
public/                   Static files copied as-is (favicon, ...)
src/
  config.ts               Site-wide constants: DOCS_URL, GitHub, license links
  content.config.ts       Content collections (blog, and the wiki's `docs`)
  content/blog/           Blog posts (Markdown/MDX)
  content/docs/wiki/      Wiki pages (Starlight), served under /wiki/
  data/                   Structured content used by pages
  components/             Reusable UI (header, footer, button, section, code block)
  components/wiki/        Starlight component overrides for the wiki
  layouts/BaseLayout.astro  Shared page shell: <head>, header, footer
  pages/index.astro       The landing page
  pages/blog/             Blog post list, post pages and RSS feed (rss.xml.ts)
  styles/tokens.css       Design tokens (colors, type, spacing), light + dark
  styles/global.css       Base element styles, imports tokens.css
  styles/prose.css        Styles for rendered Markdown/MDX (class="prose")
  styles/wiki.css         Starlight theme: maps Starlight's properties to tokens
  utils/blog.ts           Published-post query, post URLs, date formatting
  utils/url.ts            withBase() helper for internal links
```

## Conventions

- **Content must be traceable.** Every statement about Hermeto must come from
  the upstream [README](https://github.com/hermetoproject/hermeto/blob/main/README.md)
  or the [docs](https://hermetoproject.github.io/hermeto/). Do not invent
  features, claims, metrics or testimonials.
- **Links live in `src/config.ts`.** Do not hardcode the docs or GitHub URLs in
  pages or components. The docs URL is not final, so `DOCS_URL` is its only
  definition.
- **Internal links respect the base path.** The site is served from a sub-path
  on GitHub Pages (`/website/`). Build internal URLs with
  `withBase('/path/')` from `src/utils/url.ts`, never with a bare `/path/`.
- **Theme via tokens.** Colors, fonts and spacing are CSS custom properties in
  `src/styles/tokens.css`. Components use `var(--token)` and do not hardcode
  colors. Light and dark mode follow `prefers-color-scheme`; when you add a
  color, define it in both schemes and keep WCAG AA contrast.
- **Pages use `BaseLayout`.** Wrap every page in `src/layouts/BaseLayout.astro`
  so the header, footer, metadata and global styles stay consistent. The
  exception is the wiki, which uses Starlight's layout (see "Wiki" below).
- **Accessibility.** Semantic HTML (landmarks, one `h1` per page, ordered
  headings), alt text on images, visible focus styles, keyboard reachable
  controls, layouts that work down to 360px wide.
- **Verification.** `npm ci && npm run build` must succeed before you commit.

## Blog

- Posts are an Astro content collection of Markdown/MDX files in
  `src/content/blog/`, with the frontmatter schema in `src/content.config.ts`
  (`title`, `description`, `pubDate`, optional `updatedDate`, `author`, `draft`).
  MDX comes from the `@astrojs/mdx` integration. How to write a post is in
  `README.md`.
- `src/pages/blog/index.astro` lists posts newest first (with an empty state),
  `src/pages/blog/[...slug].astro` renders one post, and
  `src/pages/blog/rss.xml.ts` builds the feed with `@astrojs/rss`. All pages
  use `BaseLayout`; post pages pass `ogType="article"`, and both blog pages add
  the feed link through its `head` slot.
- **Drafts**: always get posts through `getPublishedPosts()` in
  `src/utils/blog.ts`, never `getCollection('blog')` directly. It keeps drafts
  in `npm run dev` and drops them from production, so the list, post pages,
  feed and header agree. The header shows "Blog" only when a published post
  exists.
- Post content is wrapped in `class="prose"` and styled by
  `src/styles/prose.css`, which the wiki can reuse. Code highlighting uses
  Shiki's `css-variables` theme; its `--astro-code-*` colors are tokens in
  `src/styles/tokens.css` (AA contrast on `--color-code-bg` in both schemes).
- The example post (`src/content/blog/example-post.mdx`) is a draft template.
  Do not publish posts without real, traceable content.

## Wiki

The wiki is built with [Starlight](https://starlight.astro.build/) (the
`starlight()` integration in `astro.config.mjs`) and served under `/wiki/`.
See "Adding a wiki page" in `README.md` for the authoring steps.

- **Scope.** The wiki complements the user documentation (`DOCS_URL`), which
  stays in the upstream MkDocs site. Do not copy or replace docs content;
  link to the docs instead. The "Content must be traceable" rule applies.
- **Content.** Pages are Markdown/MDX files in `src/content/docs/wiki/`, in the
  `docs` collection defined in `src/content.config.ts`. Do not add pages
  elsewhere in `src/content/docs/`: they would be served outside `/wiki/`. The
  sidebar is configured in `astro.config.mjs`: pages under a declared group
  (such as `summer-of-code/`) appear automatically, but a new top-level page or
  group needs an entry in the `sidebar` option.
- **Theme.** `src/styles/wiki.css` (Starlight's `customCss`) maps Starlight's
  `--sl-*` custom properties to the tokens in `src/styles/tokens.css`. Change
  colors and fonts in `tokens.css`, not in `wiki.css`.
- **Color scheme.** Like the main site, the wiki follows `prefers-color-scheme`
  and has no theme picker: `src/components/wiki/ThemeProvider.astro` sets
  Starlight's `data-theme` from the system setting, and `ThemeSelect.astro` is
  empty. The tokens only switch with the media query, so a manual light/dark
  choice could not use the matching token values.
- **Header.** Overrides in `src/components/wiki/`: `SiteTitle.astro` (logo and
  link back to the site root with `withBase('/')`, plus a link to the wiki
  home), `SocialIcons.astro` (Docs link before Starlight's GitHub icon from the
  `social` option) and `Head.astro` (the main site's favicon). The main site
  header links to the wiki with `withBase('/wiki/')`.
- **Experimental banner.** `src/components/ExperimentalBanner.astro` says the
  site is experimental. `BaseLayout.astro` renders it above the header, and the
  `Banner.astro` override in `src/components/wiki/` renders it at the top of
  every wiki page (before Starlight's own frontmatter `banner`).
- **Search.** Starlight's built-in Pagefind search. Pagefind only indexes pages
  with Starlight's `data-pagefind-body`, so results are limited to the wiki.
- **Site-wide side effects.** Starlight's 404 route is disabled
  (`disable404Route`) and link prefetching is off (`prefetch: false`), so the
  rest of the site is not affected. Starlight also adds `@astrojs/sitemap`,
  which writes `sitemap-index.xml` for the whole site.
- **Client scripts.** Starlight's own scripts (search, sidebar, table of
  contents) are fine. Do not add other client-side frameworks.

## Deployment

`.github/workflows/pages.yaml` builds the site on every PR and deploys it to
GitHub Pages on pushes to `main` (and on manual runs from `main`). The
repository's Pages source must be set to "GitHub Actions" (Settings > Pages).

Site URL and base path are set in `astro.config.mjs` and can be overridden
with the `SITE_URL` and `BASE_PATH` environment variables. The deploy build
sets them from the `actions/configure-pages` outputs, so a custom domain needs
no code change; PR builds use the defaults in `astro.config.mjs`.

Actions in workflows are pinned to full commit SHAs with the version in a
comment.
