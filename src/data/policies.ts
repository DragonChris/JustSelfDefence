/**
 * The published policies. Each one is a Markdown page in src/pages/ (edit the wording there)
 * and a PDF copy in public/documents/ (re-made by `node scripts/policy-pdfs.mjs` after a build).
 * Footer, Safety and safeguarding page and every policy page list them from here.
 */

export interface Policy {
  title: string;
  /** Page on the site. */
  href: string;
  /** PDF copy in public/documents/. */
  pdf: string;
  summary: string;
}

export const policies: Policy[] = [
  {
    title: 'Safeguarding policy',
    href: '/safeguarding-policy',
    pdf: '/documents/jsd-safeguarding-policy.pdf',
    summary: 'How we protect children, young people and adults at risk, and how to raise a concern.',
  },
  {
    title: 'Booking terms and refunds',
    href: '/booking-terms',
    pdf: '/documents/jsd-booking-terms.pdf',
    summary: 'Deposits, payment, cancellations, refunds, catch-up classes and hosted courses.',
  },
  {
    title: 'Privacy policy',
    href: '/privacy-policy',
    pdf: '/documents/jsd-privacy-policy.pdf',
    summary: 'What personal information we collect, why, who sees it and how long we keep it.',
  },
  {
    title: 'Health information',
    href: '/health-information',
    pdf: '/documents/jsd-health-information.pdf',
    summary: 'Why we ask about health and injuries, who sees it and when it is deleted.',
  },
];

/** Straight to the refunds section of the booking terms. */
export const refundsHref = '/booking-terms#cancellations-and-refunds';
