/**
 * Site-wide facts and integration settings.
 * Change contact details, links and integrations here, not in pages.
 */

export const site = {
  name: 'Just Self Defence',
  tagline:
    'Practical self-defence classes in Leeds for adults and teens, taught by Chris Renton since 2005.',
  email: 'justselfdefence@gmail.com',
  phone: { display: '07770 808979', href: 'tel:+447770808979', hours: 'Calls answered 8am–7pm' },
  /** Leave empty until the real page URL is confirmed; the link is hidden while empty. */
  facebookUrl: '',
  memberships: 'Member of ASMAA · Life member of the Self Defence Federation',
  replyTime: 'Chris replies within [2 working days].',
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
 * Bookwhen: the single source of truth for dates, places and payments.
 * - `timetableUrl` is Bookwhen's public schedule.
 * - `embedUrl` is Bookwhen's iframe-friendly schedule (their normal pages refuse to be framed).
 */
export const bookwhen = {
  account: 'justselfdefence',
  timetableUrl: 'https://bookwhen.com/justselfdefence',
  embedUrl: 'https://bookwhen.com/justselfdefence/iframe',
  eventUrl: (eventId: string) => `https://bookwhen.com/justselfdefence/e/${eventId}`,
  /**
   * Optional: URL of the places Worker (see worker/README.md). When set, place counts on the
   * site refresh in the visitor's browser every few minutes instead of only at each rebuild.
   * e.g. 'https://jsd-places.<your-subdomain>.workers.dev'
   */
  livePlacesUrl: '',
  /** At or below this many places, the card says "Only N places left". */
  lowPlaces: 4,
} as const;

/**
 * Enquiry form endpoint (e.g. Tally, Formspree or Netlify Forms).
 * While empty, the form opens the visitor's email app with their message filled in,
 * so enquiries still reach Chris.
 */
export const enquiryFormEndpoint = '';

/** Ebook checkout links. Empty = button shows "coming soon" instead of a dead link. */
export const shop = {
  ebookPrice: '£4.99',
  paperbackPrice: '£8.99',
  payhipUrl: '',
  amazonUrl: '',
} as const;
