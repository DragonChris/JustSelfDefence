/**
 * The public courses. Brochure facts live here; dates, places and tickets live in
 * src/data/runs/ (one module per course run); payment is by Stripe.
 * Text in [square brackets] is a fact still to confirm with Chris.
 */

import type { IconName } from '../components/icons';

export type CourseSlug = 'level-1' | 'one-day-course' | 'level-2';

export interface Fact {
  icon: IconName;
  label: string;
  value: string;
}

export interface Course {
  slug: CourseSlug;
  /** Links course runs (src/data/runs/*.json "course") to this course. */
  tag: CourseSlug;
  name: string;
  level: 'Level 1' | 'Level 2';
  /** "10 Week Course · Level 1" */
  fullName: string;
  audience: string;
  badge: string;
  summary: string;
  pageTitle: string;
  intro: string;
  highlights: string[];
  facts: Fact[];
  /** Short label on cards and the path diagram. */
  length: string;
  where: string;
  price: string;
  ticketNote?: string;
  alternative?: { title: string; text: string; href: string; label: string };
  next?: { eyebrow: string; name: string; level: string; text: string; href: string; label: string };
}

const venueName = 'Swillington Village Hall';

export const courses: Course[] = [
  {
    slug: 'level-1',
    tag: 'level-1',
    name: '10 Week Course',
    level: 'Level 1',
    fullName: '10 Week Course · Level 1',
    audience: 'Complete beginners',
    badge: 'For beginners',
    summary:
      'All four phases, one hour a week for ten consecutive weeks, with time to practise in between.',
    pageTitle: '10 Week self-defence course in Swillington',
    intro:
      'One hour a week for ten consecutive weeks. You’ll go from complete beginner to knowing exactly what to do, and what not to do, if trouble starts.',
    highlights: ['1 hr a week for 10 weeks', `Sundays 10:30, ${venueName}`, '£10 deposit · week 1 free · £90 in total'],
    length: '1 hr a week for 10 weeks',
    where: venueName,
    price: '£90 · £10 deposit, week 1 free, then £10 a week',
    ticketNote: 'One ticket covers all 10 weeks',
    facts: [
      { icon: 'users', label: 'Who it’s for', value: 'Complete beginners' },
      { icon: 'clock', label: 'Length', value: '1 hour a week for 10 consecutive weeks' },
      { icon: 'calendar', label: 'When', value: 'Sundays 10:30–11:30' },
      { icon: 'pin', label: 'Venue', value: venueName },
      { icon: 'pound', label: 'Price', value: '£90 in total. A £10 deposit secures your place for all 10 weeks. Week 1 is free, then it’s £10 a week. Deposit refundable until the week before.' },
      { icon: 'group', label: 'Group size', value: 'Up to 14' },
      { icon: 'person', label: 'Age', value: 'Under-16s with a participating adult' },
      { icon: 'shirt', label: 'What to wear', value: 'Comfortable clothes and trainers' },
    ],
    alternative: {
      title: 'Can’t do ten weeks?',
      text: 'The Essentials Course covers Level 1 in a single four-hour day.',
      href: '/one-day-course',
      label: 'Essentials Course',
    },
    next: {
      eyebrow: 'Next step',
      name: '10 Week Course',
      level: 'Level 2',
      text: 'Finished Level 1? Level 2 builds on it over another ten weeks, with catch-up classes too.',
      href: '/level-2',
      label: 'About Level 2',
    },
  },
  {
    slug: 'one-day-course',
    tag: 'one-day-course',
    name: 'Essentials Course',
    level: 'Level 1',
    fullName: 'Essentials Course · Level 1',
    audience: 'Beginners short on time',
    badge: 'For beginners',
    summary: 'All four phases in a single four-hour day. Ideal if you can’t commit to ten weeks.',
    pageTitle: 'Essentials self-defence course in one day',
    intro:
      'All four phases of Just Self Defence in a single four-hour day. Ideal if you can’t commit to ten weeks, and it counts as Level 1.',
    highlights: ['4 hours in one day', venueName, '£45 · £10 deposit secures your place'],
    length: '4 hours in one day',
    where: venueName,
    price: '£45',
    facts: [
      { icon: 'users', label: 'Who it’s for', value: 'Beginners short on time' },
      { icon: 'clock', label: 'Length', value: '4 hours in one day' },
      { icon: 'calendar', label: 'When', value: 'Coming soon' },
      { icon: 'pin', label: 'Venue', value: venueName },
      { icon: 'pound', label: 'Price', value: '£45 at Swillington Village Hall. Pay in full, or a £10 deposit secures your place and you pay the rest on the day. Prices at other venues may vary.' },
      { icon: 'group', label: 'Group size', value: 'Up to 14' },
      { icon: 'person', label: 'Age', value: 'Under-16s with a participating adult' },
      { icon: 'shirt', label: 'What to wear', value: 'Comfortable clothes and trainers' },
    ],
    alternative: {
      title: 'Prefer time to practise?',
      text: 'The 10 Week Course covers the same ground over ten one-hour sessions.',
      href: '/level-1',
      label: '10 Week Course',
    },
    next: {
      eyebrow: 'Next step',
      name: '10 Week Course',
      level: 'Level 2',
      text: 'Completed the Essentials Course? You can move straight on to Level 2.',
      href: '/level-2',
      label: 'About Level 2',
    },
  },
  {
    slug: 'level-2',
    tag: 'level-2',
    name: '10 Week Course',
    level: 'Level 2',
    fullName: '10 Week Course · Level 2',
    audience: 'Anyone who’s completed Level 1',
    badge: 'After Level 1',
    summary: 'Build on what you learned. Open to anyone who has completed a Level 1 course.',
    pageTitle: 'Level 2: the 10 Week follow-on course',
    intro:
      'Build on what you learned at Level 1 over another ten weeks, with catch-up classes if you miss one. Level 2 runs once enough people sign up.',
    highlights: ['1 hr a week for 10 weeks', venueName, '£10 a class', 'Runs once enough people sign up'],
    length: '1 hr a week for 10 weeks',
    where: venueName,
    price: '£10 a class',
    ticketNote: 'Runs once enough people sign up',
    facts: [
      { icon: 'users', label: 'Who it’s for', value: 'Anyone who’s completed any Level 1 course, including the Teenagers only course' },
      { icon: 'clock', label: 'Length', value: '1 hour a week for 10 consecutive weeks' },
      { icon: 'calendar', label: 'When', value: 'Coming soon' },
      { icon: 'pin', label: 'Venue', value: venueName },
      { icon: 'pound', label: 'Price', value: '£10 a class, paid at the start of each class. Level 2 runs once enough people sign up; if it doesn’t run, you get a full refund of anything paid.' },
      { icon: 'group', label: 'Group size', value: 'Up to 12' },
      { icon: 'person', label: 'Age', value: 'Under-16s with a participating adult' },
      { icon: 'shirt', label: 'What to wear', value: 'Comfortable clothes and trainers' },
    ],
    alternative: {
      title: 'Not done Level 1 yet?',
      text: 'Start with the 10 Week Course or the one-day Essentials Course.',
      href: '/courses',
      label: 'Compare courses',
    },
  },
];

export const getCourse = (slug: CourseSlug): Course => {
  const course = courses.find((c) => c.slug === slug);
  if (!course) throw new Error(`Unknown course: ${slug}`);
  return course;
};
