/**
 * Prefix site paths with the deploy base (e.g. "/JustSelfDefence" on GitHub Pages).
 * External links, mailto:/tel: and #anchors pass through unchanged.
 */
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const url = (path: string): string => {
  if (!path.startsWith('/') || path.startsWith('//')) return path;
  // Already prefixed (e.g. a component calling url() on an href a page already passed through url()).
  if (base && (path === base || path.startsWith(`${base}/`) || path.startsWith(`${base}#`) || path.startsWith(`${base}?`))) return path;
  return `${base}${path}`;
};

/** Current path without the base or a trailing .html, for "active page" checks. */
export const stripBase = (pathname: string): string =>
  (pathname.startsWith(base) ? pathname.slice(base.length) : pathname).replace(/\.html$/, '').replace(/\/$/, '') || '/';
