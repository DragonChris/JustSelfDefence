// @ts-check
import { defineConfig } from 'astro/config';

/** Deploy path. '' now the site is served from its own domain (was '/JustSelfDefence' on github.io). */
const base = '';

export default defineConfig({
  // Hosted on GitHub Pages with the custom domain www.justselfdefence.co.uk.
  site: 'https://www.justselfdefence.co.uk',
  base: base || undefined,
  trailingSlash: 'never',
  build: { format: 'file' },
  // Old HubSpot addresses → new ones (from the migration plan).
  redirects: {
    '/en-gb': `${base}/`,
    '/one-day-course-2027': `${base}/one-day-course`,
    '/switch/workshop': `${base}/the-switch`,
    '/hamara': `${base}/host`,
    '/teenager-self-protection-course-just-self-defence': `${base}/teens-and-schools`,
    '/training': `${base}/courses`,
    '/host-pack-access': `${base}/host`,
    '/just-self-defence-blog': `${base}/`,
    // '/en-gb/' (with the slash) is handled by public/en-gb/index.html.
  },
});
