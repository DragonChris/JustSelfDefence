/**
 * Makes the PDF copies of the policy pages (public/documents/*.pdf) from the built site.
 * Run after a build, then build again so the PDFs are included:
 *
 *   npm run build && node scripts/policy-pdfs.mjs && npm run build
 *
 * Starts `astro preview`, prints each policy page with its print styles, and stops the preview.
 */
import { spawn } from 'node:child_process';
import { mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';

// Playwright isn't a site dependency; use the copy installed on this machine.
const { chromium } = createRequire(import.meta.url)('playwright');

const PORT = 4329;
const BASE = `http://localhost:${PORT}`;
/** Where links inside the PDFs point (not the local preview server). */
const LIVE = 'https://www.justselfdefence.co.uk';
const pages = [
  ['/safeguarding-policy', 'public/documents/jsd-safeguarding-policy.pdf'],
  ['/booking-terms', 'public/documents/jsd-booking-terms.pdf'],
  ['/privacy-policy', 'public/documents/jsd-privacy-policy.pdf'],
  ['/health-information', 'public/documents/jsd-health-information.pdf'],
];

const preview = spawn('npx', ['astro', 'preview', '--port', String(PORT)], { stdio: 'ignore' });
const stop = () => preview.kill();

try {
  // Wait for the preview server.
  for (let i = 0; ; i++) {
    try {
      const res = await fetch(`${BASE}/`);
      if (res.ok) break;
    } catch {}
    if (i > 60) throw new Error('astro preview did not start');
    await new Promise((r) => setTimeout(r, 500));
  }

  await mkdir('public/documents', { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage();
  for (const [path, out] of pages) {
    await page.goto(`${BASE}${path}`, { waitUntil: 'networkidle' });
    await page.emulateMedia({ media: 'print' });
    // Point links to site pages at the live site, not the local preview.
    await page.evaluate(([base, live]) => {
      for (const a of document.querySelectorAll('a[href]')) {
        if (a.href.startsWith(base)) a.href = live + a.href.slice(base.length);
      }
    }, [BASE, LIVE]);
    await page.pdf({
      path: out,
      format: 'A4',
      printBackground: true,
      margin: { top: '18mm', bottom: '20mm', left: '18mm', right: '18mm' },
      displayHeaderFooter: true,
      headerTemplate: '<span></span>',
      footerTemplate:
        '<div style="width:100%;font-size:8pt;color:#555;padding:0 18mm;display:flex;justify-content:space-between;font-family:Arial,sans-serif"><span>Just Self Defence · justselfdefence@gmail.com</span><span>Page <span class="pageNumber"></span> of <span class="totalPages"></span></span></div>',
    });
    console.log('wrote', out);
  }
  await browser.close();
} finally {
  stop();
}
