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
  data/                   Structured content used by pages
  components/             Reusable UI (header, footer, button, section, code block)
  layouts/BaseLayout.astro  Shared page shell: <head>, header, footer
  pages/index.astro       The landing page
  styles/tokens.css       Design tokens (colors, type, spacing), light + dark
  styles/global.css       Base element styles, imports tokens.css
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
  so the header, footer, metadata and global styles stay consistent.
- **Accessibility.** Semantic HTML (landmarks, one `h1` per page, ordered
  headings), alt text on images, visible focus styles, keyboard reachable
  controls, layouts that work down to 360px wide.
- **Verification.** `npm ci && npm run build` must succeed before you commit.

## Planned additions

These are not implemented yet. They should slot into the current layout
without restructuring.

- **Blog**: an Astro content collection of Markdown/MDX posts in
  `src/content/blog/`, defined in `src/content.config.ts`. Posts are rendered
  by pages under `src/pages/blog/` using `BaseLayout`, so they share the
  header, footer and tokens. MDX needs the `@astrojs/mdx` integration.
- **Wiki**: likely [Starlight](https://starlight.astro.build/), mounted under
  `/wiki` (Starlight content in `src/content/docs/wiki/`). Map Starlight's CSS
  custom properties to the values in `src/styles/tokens.css` through its
  `customCss` option, so the wiki matches the rest of the site.

## Deployment

The site is meant to be built on every PR and deployed to GitHub Pages on
pushes to `main`. The workflow is not part of this repository yet. Site URL
and base path are set in `astro.config.mjs` and can be overridden with the
`SITE_URL` and `BASE_PATH` environment variables (for example from the
`actions/configure-pages` outputs).
