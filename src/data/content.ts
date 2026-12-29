/** Shared brochure copy used on more than one page. */

export interface Faq {
  q: string;
  a: string;
}

export const phases = [
  { n: '01', name: 'Awareness', text: 'Spot trouble early, read the signs and stay out of it before it starts.' },
  { n: '02', name: 'Guard', text: 'Protect your space with a simple, strong guard when someone closes in.' },
  { n: '03', name: 'Voice', text: 'Use your words, tone and body language to stop a situation escalating.' },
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
  'Life member of the Self Defence Federation since 2006',
  'ASMAA member',
  'DBS-checked and fully insured',
  'UK Martial Arts Show Hall of Fame: Top Martial Artist 2025, Top Instructor Award 2026',
  'Black Belt Hall of Fame 2026',
] as const;

export const homeFaqs: Faq[] = [
  {
    q: 'Do I need to be fit or have any experience?',
    a: 'No. Level 1 courses are built for complete beginners. You work at your own pace and nobody is thrown in at the deep end.',
  },
  {
    q: 'Which Level 1 course should I choose?',
    a: 'Both cover all four phases. The 10 Week Course gives you time to practise between classes. The Essentials Course covers the basics in one 4-hour day.',
  },
  { q: 'What if I miss a class?', a: 'Join a catch-up class. Anyone who has done a Level 1 course can join any class on a 10 Week Course at a discounted price.' },
  {
    q: 'How old do you have to be?',
    a: '16 years old to attend on their own. If younger, they must be with a participating adult.',
  },
  { q: 'What should I wear?', a: 'Comfortable clothes you can move in that you don’t mind getting torn, and trainers.' },
];

export const hostFaqs: Faq[] = [
  { q: 'Do I need any martial arts experience?', a: 'No. Chris teaches the course. You organise the venue, promotion and bookings.' },
  { q: 'What course can I host?', a: 'A beginner-friendly self-defence course, typically 4 hours. Get in touch to talk about other course options.' },
  { q: 'Who handles bookings and payments?', a: 'You do. You set the ticket price, take bookings and payments through your own booking page, and look after participant details and enquiries. People book with you, so your own booking and refund terms apply.' },
  { q: 'How many people can come?', a: 'We recommend 8 to 16 participants. The maximum is 16.' },
  { q: 'How old do participants need to be?', a: '16 or over, or 12 and over with a parent or guardian taking part.' },
  { q: 'Can I raise money for a charity?', a: 'Yes. You keep what’s left after the instructor fee and your other costs, so it can go to your cause.' },
  { q: 'Do you travel outside West Yorkshire?', a: 'Courses run mainly in West Yorkshire. Elsewhere may be possible, but extra travel or accommodation costs may apply.' },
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
  { value: 'switch', label: 'The Switch: register interest' },
  { value: 'switch-workshop', label: 'The Switch: book a workshop' },
  { value: 'booking', label: 'A booking question' },
  { value: 'dates', label: 'Tell me about new dates' },
  { value: 'other', label: 'Something else' },
] as const;

export type EnquiryInterest = (typeof enquiryInterests)[number]['value'];
