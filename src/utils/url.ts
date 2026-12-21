/**
 * Prefix a site-internal path with the configured `base`, so links keep
 * working when the site is served from a sub-path (GitHub Pages project URL).
 *
 * withBase('/')            -> '/website/'
 * withBase('/blog/hello/') -> '/website/blog/hello/'
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const suffix = path.replace(/^\/+/, '');
  return `${base}/${suffix}`;
}
