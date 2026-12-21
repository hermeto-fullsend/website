# Hermeto website

Source for the website of [Hermeto](https://github.com/hermetoproject/hermeto),
a CLI tool that prefetches project dependencies for hermetic container builds.

The site is built with [Astro](https://astro.build/) as a fully static site
and is meant to be served from GitHub Pages.

This repository is maintained with the help of [Fullsend](https://github.com/fullsend-ai/fullsend)
agents. See [AGENTS.md](AGENTS.md) for the project layout and conventions.

## Local development

Requirements: Node.js 22.23.4 or newer (see `.nvmrc`) and npm.

| Command           | Action                                                     |
| ----------------- | ---------------------------------------------------------- |
| `npm ci`          | Install the exact dependency versions from the lockfile    |
| `npm run dev`     | Start the dev server at `http://localhost:4321/website/`   |
| `npm run build`   | Build the static site into `dist/`                         |
| `npm run preview` | Serve the built `dist/` locally to check it before deploy  |

```sh
npm ci
npm run dev
```

## Configuration

- **Docs URL, GitHub and other links**: `src/config.ts`. The docs URL is not
  final yet; change `DOCS_URL` there and every link follows.
- **Site URL and base path**: `astro.config.mjs`. The defaults target the
  GitHub Pages project URL (`https://hermeto-fullsend.github.io/website/`).
  Override them at build time with the `SITE_URL` and `BASE_PATH` environment
  variables, for example `BASE_PATH=/ npm run build` for a custom domain.

## Adding a wiki page

The wiki at `/wiki/` is built with [Starlight](https://starlight.astro.build/).
It complements the Hermeto documentation (`DOCS_URL` in `src/config.ts`) and
does not replace it: usage, installation and configuration belong in the docs.

1. Create a Markdown (`.md`) or MDX (`.mdx`) file in `src/content/docs/wiki/`.
   The file path becomes the URL: `src/content/docs/wiki/build-tips.md` is
   served at `/wiki/build-tips/`. Subdirectories become sidebar groups.
2. Start the file with frontmatter. `title` is required and is used as the page
   heading and the sidebar label; `description` is optional:

   ```md
   ---
   title: Build tips
   description: One sentence about the page.
   ---

   Page content in Markdown.
   ```

3. Run `npm run dev` and open `http://localhost:4321/website/wiki/`. The
   sidebar is generated from the directory, so the new page appears without
   any config change. Search results come from `npm run build` and show up
   in `npm run preview`.

Links must keep working under the base path (`/website/`). In Markdown, link
to other wiki pages with relative URLs, which resolve from the page's own URL:
`build-tips/` from the wiki home (`/wiki/`), `../build-tips/` from any other
page such as `/wiki/other-page/`. In MDX,
you can also import `withBase()` from `src/utils/url.ts` and the external links
from `src/config.ts`, as `src/content/docs/wiki/index.mdx` does. See the
[Starlight docs](https://starlight.astro.build/guides/authoring-content/) for
asides, code blocks and other Markdown features.
