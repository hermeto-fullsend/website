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
