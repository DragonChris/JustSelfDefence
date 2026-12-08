/**
 * Session-by-session comparison on /courses, from Chris's "JSD Course Comparison Agenda (2027)" sheet.
 * Cell values: 'Class n' / 'Classes n–m' (taught there), 'Optional' (if time and the group allow),
 * 'Partial' (introduced; covered in full on a 10 week course), 'yes' (included), null (not covered).
 * Columns are in course order: 10 Week L1, Essentials L1, 10 Week L2.
 * The Level 2 column follows the "Level 2 Course Agenda 27" (src/data/course-agendas.ts).
 */
export type Cell = string | 'yes' | null;
export interface AgendaGroup {
  title: string;
  rows: { label: string; cells: [Cell, Cell, Cell] }[];
}

export const agenda: AgendaGroup[] = [
  {
    title: 'Awareness',
    rows: [
      { label: 'Assessing your body language', cells: ['Class 1', 'yes', null] },
      { label: 'Awareness Perception walk and scan (Look, Spot, Recognise, Say)', cells: ['Class 1', 'yes', null] },
      { label: 'Threat levels and assessing your attacker', cells: ['Class 8', 'yes', 'Class 1'] },
      { label: 'Before, during and after an attack', cells: ['Class 8', 'yes', null] },
      { label: 'Booklets: Don’t Be a Victim, Home, Car, Holiday', cells: ['Classes 1–4', null, null] },
    ],
  },
  {
    title: 'Guard',
    rows: [
      { label: 'How to stand, footwork and natural high reflex cover', cells: ['Class 1', 'yes', null] },
      { label: 'Your guard, hand positions, target areas and striking distances', cells: ['Class 2', 'yes', 'Class 1'] },
      { label: 'Flanking using the V-line', cells: ['Class 5', 'yes', 'Class 4'] },
    ],
  },
  {
    title: 'Voice',
    rows: [
      { label: 'Tactical communication', cells: ['Class 8', 'yes', 'Class 6'] },
      { label: 'The Three Phases of Escalation', cells: ['Class 8', 'yes', null] },
      { label: 'The Four Ds', cells: ['Classes 2–3', 'yes', 'Classes 2–3'] },
    ],
  },
  {
    title: 'Defence',
    rows: [
      { label: 'Defence tools and pad work: hands, low kicks, elbows, knees', cells: ['Classes 1–4', 'yes', 'Classes 1–5'] },
      { label: 'Pre-emptive strikes', cells: ['Class 4', 'yes', null] },
      { label: 'Grabs: wrist, arm, lapel, hair pull, bear hug', cells: ['Classes 1–2', 'Optional', null] },
      { label: 'Defence when seated', cells: ['Class 3', 'Optional', null] },
      { label: 'Sweeps, hooks, trips and takedowns', cells: ['Classes 3–4', null, 'Class 3'] },
      { label: 'Close-range defence and chokeholds/headlocks', cells: ['Class 4', 'yes', 'Class 4'] },
      { label: 'Multiple attackers', cells: ['Class 5', 'yes', 'Class 5'] },
      { label: 'Human Target (feeling what it’s like to be hit)', cells: ['Class 5', null, null] },
      { label: 'Ground defence: chokehold on the ground, attacker on top', cells: ['Classes 5 & 7', 'Optional', 'Classes 3–4'] },
      { label: 'Law on Weapons, Empty Your Bag, Use Anything at Hand', cells: ['Class 6', 'yes', 'Classes 2 & 5–8'] },
      { label: 'Baton defence', cells: ['Class 6', 'yes', 'Class 6'] },
      { label: 'Knife awareness and tactical knife defence', cells: ['Class 9', null, 'Classes 1 & 9'] },
    ],
  },
  {
    title: 'Mindset and the law',
    rows: [
      { label: 'The Law on Self-Defence', cells: ['Class 1', 'yes', null] },
      { label: 'The Four Phases of Just Self Defence', cells: ['Class 5', 'yes', null] },
      { label: 'Fear and adrenaline, and Your Switch', cells: ['Class 7', 'Partial', 'Classes 2 & 7'] },
    ],
  },
  {
    title: 'Putting it together',
    rows: [
      { label: 'Escape Through the Door game', cells: ['Class 7', null, null] },
      { label: 'Scenario training, indoors and outdoors', cells: ['Class 10', null, 'Classes 3 & 10'] },
      { label: 'After an incident', cells: ['Class 8', 'yes', null] },
      { label: 'Certificate on completion', cells: ['Class 10', 'yes', 'Class 10'] },
    ],
  },
  {
    title: 'More at Level 2',
    rows: [
      { label: 'Analysing your defence', cells: [null, 'Optional', 'Class 2'] },
      { label: 'Finger breaks and wrist locks: when to use them', cells: [null, null, 'Class 4'] },
      { label: 'Glass attacks', cells: [null, null, 'Class 8'] },
      { label: 'First aid', cells: [null, 'yes', 'Class 9'] },
      { label: 'Rape and sexual assault: awareness and prevention', cells: [null, null, 'Class 10'] },
      { label: 'Conditioning', cells: [null, null, 'Classes 1–9'] },
    ],
  },
];

export const details: { label: string; cells: [Cell, Cell, Cell] }[] = [
  { label: 'Who it’s for', cells: ['Complete beginners', 'Beginners short on time', 'Anyone who’s completed Level 1'] },
  { label: 'Total teaching time', cells: ['10 hrs', '4 hrs', '10 hrs'] },
  { label: 'Group size', cells: ['Up to 14', 'Up to 14', 'Up to 12'] },
  { label: 'Where', cells: ['Swillington Village Hall', 'Swillington Village Hall', 'Swillington Village Hall'] },
  { label: 'Deposit to secure a place', cells: ['£10', '£10', 'None, pay £10 a class'] },
  { label: 'Catch-up classes', cells: ['yes', null, 'yes'] },
  { label: 'Leads to Level 2', cells: ['yes', 'yes', null] },
];
