/** Everything written on the desk home page, for both the computer and the phone. */
export const contact = {
  email: 'mailto:alex.s.georgiev@gmail.com',
  linkedin: 'https://www.linkedin.com/in/alexandersg-',
  github: 'https://github.com/alexsg2',
};

export type ProjectId = 'recipes' | 'website' | 'lost' | 'old' | 'sister' | 'musentence';
export type GameId = 'smf' | 'sudoku';

export interface WorkLink {
  label: 'Code' | 'Live site' | 'Devpost';
  href: string;
}

/** What a project and a game I made have in common. */
export interface Work {
  title: string;
  type: 'Personal' | 'School';
  /** Leave it out while it is still in progress, and it gets a ribbon. */
  year?: string;
  tools: string[];
  links: WorkLink[];
}

export interface DeskProject extends Work {
  id: ProjectId;
  /** The short version, for the cards on a phone. */
  summary: string;
  description: string;
}

/** Newest first. Games go in `games`. */
export const deskProjects: DeskProject[] = [
  {
    id: 'recipes',
    title: 'Recipe Website',
    type: 'Personal',
    summary: 'Save recipes from anywhere, plan the week, and turn it all into one shopping list.',
    description:
      'Save recipes from anywhere, plan the week, and turn it all into one shopping list you can send. Accounts are next, then importing a recipe straight from a link.',
    tools: ['React', 'TypeScript', 'Tailwind CSS'],
    links: [],
  },
  {
    id: 'website',
    title: 'Personal Website v2',
    type: 'Personal',
    year: '2026',
    summary: 'A redesigned portfolio built with Next.js, TypeScript, and Tailwind CSS.',
    description:
      'A full rebuild of my first site with Next.js, TypeScript and Tailwind. I went for warmer colors, better type and more breathing room, with a project gallery you can filter. This desk is where it goes next.',
    tools: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    links: [
      { label: 'Code', href: 'https://github.com/alexsg2/Personal-Website' },
      { label: 'Live site', href: 'https://alexsg2.github.io/Personal-Website' },
    ],
  },
  {
    id: 'lost',
    title: 'VT Lost and Found',
    type: 'School',
    year: '2023',
    summary: 'An AI-powered lost item reporting platform built at VTHacks 11.',
    description:
      'Built at VTHacks 11. Snap a photo of something you found and Google Vision works out what it is, then files it with your contact details so the owner can get it back.',
    tools: ['Flask', 'MongoDB', 'React', 'Google Vision', 'Python'],
    links: [
      { label: 'Code', href: 'https://github.com/alexsg2/VTHacks11-Lost-and-Found' },
      { label: 'Devpost', href: 'https://devpost.com/software/vt-lost-and-found' },
    ],
  },
  {
    id: 'old',
    title: 'Old Personal Website',
    type: 'Personal',
    year: '2023',
    summary: 'My first portfolio site, and where I learned React and web development.',
    description:
      'My first portfolio. It was basic, but it taught me how to organize components, routing and a whole React project, and it led straight to the next one.',
    tools: ['JavaScript', 'React', 'HTML', 'CSS'],
    links: [{ label: 'Code', href: 'https://github.com/alexsg2/Old-Personal-Website' }],
  },
  {
    id: 'sister',
    title: 'Sister Circle',
    type: 'School',
    year: '2023',
    summary: 'A mobile safety app with real-time location sharing for women during social outings.',
    description:
      'A phone app for safer nights out. Make a group, share live locations, and get a notification when someone drifts too far away.',
    tools: ['React Native', 'Node.js', 'Firebase'],
    links: [
      { label: 'Code', href: 'https://github.com/Flucc/SisterCircleVT' },
      { label: 'Devpost', href: 'https://devpost.com/software/hangout-helper' },
    ],
  },
  {
    id: 'musentence',
    title: 'MuSentence',
    type: 'School',
    year: '2022',
    summary: 'A music discovery platform that recommends songs based on the sentiment of a sentence.',
    description:
      'Type a sentence and it finds songs that match the mood. Python reads the sentiment, Django passes it along, and React shows the album covers.',
    tools: ['Python', 'Django', 'React'],
    links: [
      { label: 'Code', href: 'https://github.com/Flucc/MUSENTENCE' },
      { label: 'Devpost', href: 'https://devpost.com/software/musentence' },
    ],
  },
];

/** What the sticky note says about what I am making now. */
export const newest: { id: ProjectId | GameId; title: string; now: string; next: string }[] = [
  {
    id: 'smf',
    title: 'Space Mining Factory',
    now: "a short version that's quick to pick up.",
    next: 'watch my family play it and see where they get stuck.',
  },
  {
    id: 'recipes',
    title: 'Recipe Website',
    now: 'accounts, so your recipes follow you to any device.',
    next: 'importing a recipe straight from a link.',
  },
];

export const about = {
  story: [
    'Hello, my name is Alex. I am a Full Stack Software Engineer specializing in building web applications across React, Node.js, .NET, and SQL.',
    "I graduated from Virginia Tech with a B.S. in Computer Science and a minor in Human-Computer Interaction. Since then I've been working at CoStar Group building and maintaining production systems across the full stack.",
    "Outside of work I'm always building something. I like taking ideas and turning them into real projects, whether it's a game, a tool, or just something I want to learn. This site is where I keep all of that and share what I've been working on.",
  ],
  currently: ['Full Stack Software Engineer @ CoStar Group', 'B.S. Computer Science, Virginia Tech\u00a0’24'],
};

export type TripPhoto = 'beach' | 'camp' | 'city' | 'plane';

/** The board on the wall. The places are examples until I write in my own. */
export const travel: {
  /** Set to true once the places below are real. Until then the board is only decoration. */
  shown: boolean;
  /** The dot on the map that everything starts from. */
  start: { name: string; at: [number, number] };
  places: {
    name: string;
    when: string;
    note: string;
    /** A picture from components/desk/tripPhotos.ts. */
    photo: TripPhoto;
    /** Latitude and longitude, for the pin. */
    at: [number, number];
  }[];
  next: string;
} = {
  shown: false,
  start: { name: 'Virginia Tech', at: [37.23, -80.42] },
  places: [
    { name: 'Your beach trip', when: 'Month and year', note: 'A line or two about what made it a good one goes here.', photo: 'beach', at: [21, -157] },
    { name: 'Your city trip', when: 'Month and year', note: 'The best thing you ate, or the street you still think about.', photo: 'city', at: [48.8, 2.3] },
    { name: 'Your camping trip', when: 'Month and year', note: 'Which trail it was, and whether you would do it again.', photo: 'camp', at: [51, -116] },
    { name: 'Your longest flight', when: 'Month and year', note: 'Where you were headed and why.', photo: 'plane', at: [35.7, 139.7] },
  ],
  next: 'Where you are going next goes here.',
};

export interface MyGame extends Work {
  id: GameId;
  description: string;
}

/** The small console on the desk shows the first one too. */
export const games: MyGame[] = [
  {
    id: 'smf',
    title: 'Space Mining Factory',
    type: 'Personal',
    description: 'A top-down 3D game. Mine ore, build belts, fill orders and reach a new planet.',
    tools: ['Unity', 'C#'],
    links: [],
  },
  {
    id: 'sudoku',
    title: 'Sudoku',
    type: 'Personal',
    year: '2023',
    description: 'A new board every time, with adjustable difficulty and a solver I wrote myself.',
    tools: ['Java', 'React', 'Node.js'],
    links: [{ label: 'Code', href: 'https://github.com/alexsg2/Sudoku' }],
  },
];

/** The project pictures are CC BY 4.0, so this credit has to stay on the site. */
export const pictureCredit = {
  source: 'https://www.streamlinehq.com/icons/ultimate-colos-free',
  license: 'https://creativecommons.org/licenses/by/4.0/',
};
