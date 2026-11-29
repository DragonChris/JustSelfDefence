/**
 * Full class-by-class agendas shown on each course page (the "Course details" link on course cards).
 * Source: Chris's Google Docs "JSD 10hr Class Agenda 27", "Level 2 Course Agenda 27" and
 * "4hr Essential Self Defence agenda" (November 2026). Update here when those docs change.
 */
import type { CourseSlug } from './courses';

export type AgendaItem = string | { text: string; sub: string[] };

export interface AgendaBlock {
  title: string;
  /** Optional short label above the title, e.g. "Hour 1". */
  label?: string;
  items: AgendaItem[];
  /** Shown after the items, e.g. a break. */
  after?: { note: string; items: AgendaItem[] };
}

export interface CourseAgenda {
  title: string;
  intro?: string;
  blocks: AgendaBlock[];
  extras?: { title: string; intro: string; items: string[]; outro?: string }[];
}

const level1: CourseAgenda = {
  title: 'Class agenda 2027',
  blocks: [
    {
      title: 'Class 1',
      items: [
        'Assessing your body language',
        'Awareness Perception: walk and scan',
        'How to stand',
        'Footwork',
        'Natural high reflex cover (static)',
        'Defence Tools (1): Hands',
        'Pad work: finger strikes, palm strikes, hammer fists and combinations',
        'Combination: finger or palm strike to the face, grab, 2–3 hammer strikes to the face, knee to the groin, pull down and escape',
        'The Law on Self-Defence',
        'Defence against a bear hug',
        'Don’t Be a Victim (booklet information)',
      ],
    },
    {
      title: 'Class 2',
      items: [
        'Your guard and hand positions',
        'Target areas',
        'Striking distances',
        'Defence Tools (2): Low kicks',
        'Pad work: front kicks, snap kicks, shin and thigh kicks',
        'Hair pull from behind with an arm lock',
        'Defence against grabbing: wrist, arm and lapel',
        'Awareness at Home (booklet information)',
      ],
    },
    {
      title: 'Class 3',
      items: [
        'Defence Tools (3): Elbows and directions',
        'Cover and smother',
        'Pad work: all elbow directions',
        'Leg sweeps, hooks and trips',
        'Defence when seated',
        'Guard slap-down into a headlock and takedown',
        'Awareness in Your Car (booklet information)',
      ],
    },
    {
      title: 'Class 4',
      items: [
        'Defence Tools (4): Knees',
        'Pad work: knee strikes',
        'High and low combinations',
        'When to use a pre-emptive strike',
        'Close-range defence: headbutting, biting, gouging, scratching and takedowns',
        'Defence against chokeholds and headlocks',
        'Awareness on Holiday (booklet information)',
      ],
    },
    {
      title: 'Class 5',
      items: [
        'The Four Phases of Just Self Defence',
        'Flanking using the V-line and head-twist pull-down',
        'Human Target: experiencing what it feels like to be hit for real',
        'Defence against multiple attackers',
        'Defence against a chokehold on the ground',
      ],
    },
    {
      title: 'Class 6',
      items: [
        'The Law on Weapons: what is and is not legal to carry (never say, “It’s for self-defence”)',
        'Empty Your Bag: weapons you didn’t know you had',
        'Use Anything at Hand: understanding reasonable force',
        'Distraction, with and without objects',
        'Defence against a baton attack',
      ],
    },
    {
      title: 'Class 7',
      items: [
        'Fear (booklet information)',
        'Your Switch (this can be upsetting for some). Online courses available soon.',
        'Defence against an attacker on top of you',
        'Escape Through the Door game: responding to an attack when sitting, standing or sunbathing',
      ],
    },
    {
      title: 'Class 8',
      items: [
        'Tactical communication',
        'The Three Phases of Escalation',
        'Threat levels',
        'Assessing your attacker',
        'Before, During and After an Attack',
        'Using what suits your natural ability',
      ],
    },
    {
      title: 'Class 9',
      items: [
        'Types of knives, blades and edge weapons',
        'How quickly a knife attack can happen',
        'Where an attacker may conceal a knife',
        'Directions of a knife attack and the main areas of the body',
        'Tactical defence against knife attacks',
      ],
    },
    {
      title: 'Class 10',
      items: ['Scenario training: indoors and outdoors', 'Course certificates'],
    },
  ],
};

const level2: CourseAgenda = {
  title: 'Level 2 class agenda 2027',
  blocks: [
    {
      title: 'Class 1',
      items: [
        'Your Guard (recap)',
        'Target Areas (recap)',
        'Pad work: hand combinations',
        'Knife scenario training and threat assessment',
        'Understanding Your Attacker (homework)',
        'Conditioning',
      ],
    },
    {
      title: 'Class 2',
      items: [
        'Analysing Your Defence',
        'Your Switch: aggression training and how to use it',
        'Pad work: knees, low kicks and front kicks',
        'Use Anything at Hand: the pen',
        'Conditioning',
      ],
    },
    {
      title: 'Class 3',
      items: ['Pad work: elbow strikes', 'Sweeps and trips', 'Floor defence and escapes', 'Outdoor scenario training', 'Conditioning'],
    },
    {
      title: 'Class 4',
      items: [
        'V-line training and flanking',
        'Pad work: combinations',
        'Close-range defence: headbutting, biting and gouging',
        'Finger breaks and wrist locks: do they work, and when to use them',
        'Defence against headlocks: standing and on the ground',
        'Conditioning',
      ],
    },
    {
      title: 'Class 5',
      items: [
        'Distraction and deception, with and without objects',
        'Pad work: combinations',
        'Use Anything at Hand: umbrella and walking stick',
        'Defence against multiple attackers',
        'Use Anything at Hand: what you have available',
        'Conditioning',
      ],
    },
    {
      title: 'Class 6',
      items: [
        'Tactical communication',
        'De-escalate and give a way out',
        'Use Anything at Hand: what’s available in this room',
        'Distraction, with and without objects',
        'Defence against a baton attack involving two attackers',
        'Conditioning',
      ],
    },
    {
      title: 'Class 7',
      items: ['Your Switch: aggression training', 'Conditioning', 'Use Anything at Hand: keys'],
    },
    {
      title: 'Class 8',
      items: ['Glass attacks', 'Use Anything at Hand: picking up and using available objects', 'Conditioning'],
    },
    {
      title: 'Class 9',
      items: [
        'Knife strategy',
        'Understanding knife-related threats and decision-making',
        'Scenario-based knife awareness and response training',
        'Help: what first aid do you know?',
        'Conditioning',
      ],
    },
    {
      title: 'Class 10',
      items: [
        'Scenario training',
        'Rape and sexual assault: awareness, prevention and personal safety',
        'Course certificate',
      ],
    },
  ],
};

const oneDay: CourseAgenda = {
  title: 'Course agenda',
  intro: 'Please arrive 15 minutes before the course starts.',
  blocks: [
    {
      label: 'Hour 1',
      title: 'The Beginning',
      items: [
        'Introduction and Health & Safety',
        'What is Just Self Defence, and why is it different?',
        'Understanding the beginning, middle and end of an incident',
        'The two ways an incident can develop: confrontation or premeditation',
        'The Four Phases of Just Self Defence: Awareness, Guard, Voice and Defence',
        'Walking with awareness, as if it were a dark night',
        'Body language: how others may perceive you',
        'Looking behind you and checking your surroundings',
        'JSD Awareness Perception: Look, Spot, Decide, Act and Say',
        'Assessing a threat: seeing or sensing danger',
        'Recognising the direction of a potential attack',
        'Target areas',
        'How to stand and position yourself',
        'Defence Tools (1): Hands',
        'Your guard and different hand positions',
        'Maintaining distance and personal space',
        'Pad work: how to strike harder using technique and intent',
        'Defence Tools (2): Low kicks, target areas and stop kicks',
        'Defence Tools (3): Elbows',
        'Defence Tools (4): Knees',
        'Elbow defence, cover and the JSD rapid elbow attack',
        'Cover and smother, including close-range responses',
      ],
    },
    {
      label: 'Hour 2',
      title: 'The Middle',
      items: [
        'Pad work: high and low combinations',
        'Close-range defence: headbutting, biting and gouging',
        'Combining different techniques to create practical responses',
        'Pad work: head control and knee-strike combinations',
        'The Four Ds: Distraction, Deception, Distance and Destruction',
        'Having a prepared answer',
        'Understanding what an attacker needs to carry out an attack: a reason and the will to act',
        {
          text: 'Tactical communication:',
          sub: ['Stop, wait and think', 'What is the issue?', 'Sympathy', 'Compliment', 'The double', 'Miscommunication'],
        },
        'Side-stepping and flanking',
        'The V-line: creating an opportunity to escape',
        'Dealing with multiple attackers',
      ],
      after: { note: 'Break', items: ['The Law on Weapons: what is and is not legal to carry'] },
    },
    {
      label: 'Hour 3',
      title: 'Your Response',
      items: [
        'The Switch: controlled aggression and mental confidence',
        'When and why to use a pre-emptive strike',
        'Understanding reaction time',
        'Choosing an appropriate target and response',
        'Human Target: experiencing what it feels like to be hit for real',
        'Putting the techniques covered so far into practice',
        'Guard slap-down, turning and choke defence',
        'Defence when seated',
        'Defence against chokeholds and headlocks',
      ],
    },
    {
      label: 'Hour 4',
      title: 'The End',
      items: [
        'Defence against a chokehold on the ground',
        'Finger breaks',
        'Defence against baton and knife attacks',
        'Understanding the importance of maintaining distance',
        'Open and concealed knives',
        'Outdoor scenario training in different weather conditions',
        'The End: what happens after an incident',
        'First aid considerations for edge-weapon injuries',
        'Understanding the mental trauma that may follow an incident',
        'If arrested: what to do and say',
        'Course review and certificates',
      ],
    },
  ],
  extras: [
    {
      title: 'Additional learning materials',
      intro:
        'You don’t need to remember everything from the course. Alongside the practical training, you will receive booklet information covering:',
      items: ['Awareness in Your Car', 'Awareness at Home', 'Awareness on Holiday', 'Don’t Be a Victim', 'Fear and Adrenaline'],
      outro: 'Plus much more.',
    },
    {
      title: 'Additional topics',
      intro: 'The following subjects may also be covered, depending on time:',
      items: [
        'Seated defence',
        'Defence against grabbing, pulling and pushing',
        'Checking your guard and hand positions',
        'Understanding your own defence',
        'Analysing your defence through video and review',
        'Car park awareness scenarios, including situations around your vehicle',
      ],
    },
  ],
};

export const courseAgendas: Record<CourseSlug, CourseAgenda> = {
  'level-1': level1,
  'level-2': level2,
  'one-day-course': oneDay,
};
