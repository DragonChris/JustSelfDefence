/** Shared brochure copy used on more than one page. */

export interface Faq {
  q: string;
  a: string;
}

export const phases = [
  { n: '01', name: 'Awareness', text: 'Spot trouble early, read the signs and stay out of it before it starts.' },
  { n: '02', name: 'Voice', text: 'Use your words, tone and body language to stop a situation escalating.' },
  { n: '03', name: 'Guard', text: 'Protect your space with a simple, strong guard when someone closes in.' },
  { n: '04', name: 'Defence', text: 'Respond physically only when you have to, then get away safely.' },
] as const;

export const teenAges = '13–17';

export const trustStats = [
  { value: '2005', label: 'Teaching since' },
  { value: '2nd Dan', label: 'Self-defence instructor' },
  { value: 'ASMAA · SDF', label: 'Association member' },
  { value: 'Insured', label: 'And DBS-checked' },
  { value: 'Hall of Fame', label: '2025 and 2026' },
] as const;

export const credentials = [
  '2nd Dan Self Defence Instructor',
  '1st Dan Chen Sao Kung Fu Instructor',
  'Qualified personal trainer · Diploma in Health and Fitness',
  'Life member of the Self Defence Federation',
  'ASMAA member',
  'DBS-checked and fully insured',
  'UK Martial Arts Show Hall of Fame: Top Martial Artist 2025, Top Instructor 2026',
] as const;

export const homeFaqs: Faq[] = [
  {
    q: 'Do I need to be fit or have any experience?',
    a: 'No. Level 1 courses are built for complete beginners. You work at your own pace and nobody is thrown in at the deep end.',
  },
  {
    q: 'Which Level 1 course should I choose?',
    a: 'Both cover all four phases. The 10 Week Course gives you time to practise between sessions. The Essentials Course covers the basics in one 4-hour day.',
  },
  { q: 'What if I miss a week?', a: 'Join a catch-up session to cover anything you missed. [Confirm cost and timing.]' },
  {
    q: 'How old do you have to be?',
    a: `[Minimum age for public courses]. Teenagers aged ${teenAges} learn on our Teenagers only course, run through schools and youth groups.`,
  },
  { q: 'What should I wear?', a: 'Comfortable clothes you can move in, and trainers. [Confirm anything else to bring.]' },
];

export const hostFaqs: Faq[] = [
  { q: 'Do I need any martial arts experience?', a: 'No. Chris teaches every session. You organise the venue and help fill the places.' },
  { q: 'Which courses can I host?', a: '[Confirm: the 10 Week Course, the Essentials Course, or both.]' },
  { q: 'What if not enough people book?', a: '[Minimum numbers and what happens: confirm]' },
  { q: 'Can I raise money for a charity?', a: 'Yes. Many hosts run a course as a fundraiser. [Confirm how the split works.]' },
];

export const safeguardingFaqs: Faq[] = [
  { q: 'Can teachers or parents watch?', a: 'Yes. Teachers stay in the room and supervise throughout, and parents are welcome to watch.' },
  {
    q: 'Is there physical contact?',
    a: 'Yes. Partner drills include pushing, shoving and pulling, so students practise against realistic pressure. It’s always controlled, with consent, and at each student’s pace.',
  },
  {
    q: 'Can teenagers join public courses?',
    a: `Yes, if they meet the requirements: under-16s must attend with a participating adult. Schools and youth groups can also book the Teenagers only course for ages ${teenAges}.`,
  },
];

/** Options for the single enquiry form. `value` is what ?interest= in a URL selects. */
export const enquiryInterests = [
  { value: 'teens', label: 'Teenagers only course' },
  { value: 'bespoke', label: 'Bespoke course' },
  { value: 'hosting', label: 'Hosting a course' },
  { value: 'booking', label: 'A booking question' },
  { value: 'dates', label: 'Tell me about new dates' },
  { value: 'other', label: 'Something else' },
] as const;

export type EnquiryInterest = (typeof enquiryInterests)[number]['value'];
