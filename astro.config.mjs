// @ts-check
import { defineConfig } from 'astro/config';

/** Deploy path on GitHub Pages. Set to '' when the site moves to its own domain. */
const base = '/JustSelfDefence';

export default defineConfig({
  // Hosted on GitHub Pages at https://dragonchris.github.io/JustSelfDefence/
  // With a custom domain later: set `site` to it and `base` above to '' (all links follow automatically).
  site: 'https://dragonchris.github.io',
  base: base || undefined,
  trailingSlash: 'never',
  build: { format: 'file' },
  // Old HubSpot addresses → new ones (from the migration plan).
  redirects: {
    '/en-gb': `${base}/`,
    '/one-day-course-2027': `${base}/one-day-course`,
    '/switch/workshop': `${base}/contact`,
    '/hamara': `${base}/host`,
  },
});
