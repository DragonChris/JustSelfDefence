/**
 * Site-wide facts and integration settings.
 * Change contact details, links and integrations here, not in pages.
 */

export const site = {
  name: 'Just Self Defence',
  tagline:
    'Practical self-defence courses in Yorkshire for adults and teens, taught by Chris Renton since 2005.',
  email: 'justselfdefence@gmail.com',
  /** Leave empty until the real page URL is confirmed; the link is hidden while empty. */
  facebookUrl: '',
  memberships: 'Member of ASMAA · Life member of the Self Defence Federation',
} as const;

export const venue = {
  name: 'Swillington Village Hall',
  address: 'Swillington Village Hall, Church Lane, Swillington, Leeds LS26 8DX',
  shortAddress: 'Church Lane, Swillington, Leeds LS26 8DX',
  room: 'Main hall',
  parking: 'Secure parking on site, accessed via the intercom.',
  directionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Swillington+Village+Hall+LS26+8DX',
} as const;

/**
 * Bookings: dates and tickets live in src/data/runs/ (one JSON module per course run, made with
 * the `new-course` Claude skill); payment is taken by Stripe Payment Links.
 */
export const booking = {
  /**
   * Optional: URL of the places Worker (see worker/README.md). When set, place counts on the
   * site refresh in the visitor's browser every minute instead of only at each rebuild, and
   * the Worker keeps every ticket's Stripe limit in step so a course can't be overbooked.
   * e.g. 'https://jsd-places.<your-subdomain>.workers.dev'
   */
  livePlacesUrl: '',
  /** At or below this many places, the card says "Only N places left". */
  lowPlaces: 4,
  /** Shown on event pages and the confirmation page, with a link to the full booking terms. */
  refundPolicy:
    'Deposits are refunded if you cancel more than a week before the course starts. Paid in full? You get it all back if you cancel any time before the start. Full refund if we cancel.',
} as const;

/**
 * Enquiry form endpoint: the web app URL of the Google script in enquiry-script/ (ends in /exec),
 * which emails each enquiry to Chris. Used by every enquiry form on the site.
 * While empty, the form opens the visitor's email app with their message filled in,
 * so enquiries still reach Chris.
 */
export const enquiryFormEndpoint = '';

/** The book. Sold on Amazon only. */
export const shop = {
  bookTitle: 'Getting Home Safely',
  amazonUrl: 'https://www.amazon.co.uk/dp/B0HQTFG199',
} as const;
