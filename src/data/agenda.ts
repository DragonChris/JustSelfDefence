/**
 * Session-by-session comparison on /courses.
 * EXAMPLE AGENDA from the design: replace with Chris's real one.
 * Cell values: 'Session n' / 'Hour n' (taught there), 'Practised', 'Intro', 'yes', null (not covered).
 * Columns are in course order: 10 Week L1, Essentials L1, 10 Week L2.
 */
export type Cell = string | 'yes' | null;
export interface AgendaGroup {
  title: string;
  rows: { label: string; cells: [Cell, Cell, Cell] }[];
}

export const agenda: AgendaGroup[] = [
  {
    title: 'Phase 1 · Awareness',
    rows: [
      { label: 'Reading warning signs and body language', cells: ['Session 1', 'Hour 1', 'Practised'] },
      { label: 'Staying aware on the street, at night and on transport', cells: ['Session 1', 'Hour 1', null] },
      { label: 'Trusting your instincts', cells: ['Session 2', 'Hour 1', null] },
    ],
  },
  {
    title: 'Phase 2 · Voice',
    rows: [
      { label: 'Setting clear verbal boundaries', cells: ['Session 3', 'Hour 2', 'Session 1'] },
      { label: 'Confident body language', cells: ['Session 3', 'Hour 2', 'Practised'] },
      { label: 'Talking someone down', cells: ['Session 4', 'Intro', 'Session 2'] },
    ],
  },
  {
    title: 'Phase 3 · Guard',
    rows: [
      { label: 'Your basic guard', cells: ['Session 5', 'Hour 2', 'Practised'] },
      { label: 'Distance and moving off the line', cells: ['Session 5', 'Hour 3', 'Session 3'] },
      { label: 'Guarding against more than one person', cells: [null, null, 'Session 4'] },
    ],
  },
  {
    title: 'Phase 4 · Defence',
    rows: [
      { label: 'Releases from grabs', cells: ['Session 6', 'Hour 3', 'Session 5'] },
      { label: 'Simple strikes that work under stress', cells: ['Session 7', 'Hour 3', 'Session 6'] },
      { label: 'Getting up from the ground', cells: ['Session 8', null, 'Session 7'] },
      { label: 'Defending against weapons', cells: [null, null, 'Session 8'] },
      { label: 'Getting away to safety', cells: ['Session 9', 'Hour 4', 'Practised'] },
      { label: 'The law on self-defence', cells: ['Session 10', 'Hour 4', 'Session 9'] },
    ],
  },
  {
    title: 'Putting it together',
    rows: [
      { label: 'Pressure-tested scenario drills', cells: ['Session 10', 'Intro', 'Sessions 9 & 10'] },
      { label: 'Certificate on completion', cells: ['yes', 'yes', 'yes'] },
    ],
  },
];

export const details: { label: string; cells: [Cell, Cell, Cell] }[] = [
  { label: 'Who it’s for', cells: ['Complete beginners', 'Beginners short on time', 'Anyone who’s completed Level 1'] },
  { label: 'Total teaching time', cells: ['10 hrs', '4 hrs', '10 hrs'] },
  { label: 'Group size', cells: ['Up to 14', '[Up to n]', 'Up to 12'] },
  { label: 'Where', cells: ['Swillington Village Hall', 'Swillington Village Hall', 'Swillington Village Hall'] },
  { label: 'Deposit to secure a place', cells: ['£10', '[–]', '[–]'] },
  { label: 'Catch-up sessions', cells: ['yes', null, 'yes'] },
  { label: 'Leads to Level 2', cells: ['yes', 'yes', null] },
];
