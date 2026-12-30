import type { Project } from '../types'

/**
 * Portfolio projects — including deployed live web apps on *.owlleeve.com
 * and CV-aligned collaborative projects.
 */
export const projects: Project[] = [
  {
    id: 'tandaiu',
    index: '01',
    name: 'TandaIU',
    subtitle: 'Practical Attendance Management Application',
    category: 'Mobile & Web App',
    year: '2026',
    teamProject: true,
    description:
      'A team-built practical attendance management application for assistants and students, combining QR-code check-in, location validation, and structured session workflows.',
    contributions: [
      'Implemented local attendance state management for assistant and student practical-session workflows.',
      'Developed validation logic for session management and check-in processes, including handling invalid transitions and duplicate attendance.',
    ],
    tags: ['React Native', 'Expo', 'TypeScript', 'Firebase'],
    links: [
      {
        label: 'Live Website',
        href: 'https://tandaiu.owlleeve.com',
        kind: 'demo',
      },
      {
        label: 'Repository',
        href: 'https://github.com/Sza288/TandaIU',
        kind: 'repository',
      },
    ],
    artwork: 'signal',
    preview: {
      alt: 'TandaIU practical attendance management application interface',
      caption: 'Practical attendance management & session check-in interface',
      pendingLabel: 'App screenshot pending — drop image at public/projects/tandaiu.png',
    },
    featured: true,
  },
  {
    id: 'ruvana',
    index: '02',
    name: 'Ruvana',
    subtitle: 'Campus Facility Reservation & Damage Reporting System',
    category: 'Full-Stack Web Platform',
    year: '2026',
    teamProject: true,
    description:
      'A collaborative campus facility management platform combining room and facility reservations with structured damage reporting and tracking.',
    contributions: [
      'Contributed to the development of a campus facility management platform combining facility reservations and damage reporting.',
      'Worked on the damage reporting module, implementing report submission, status tracking, and workflow testing.',
    ],
    tags: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Prisma',
      'PostgreSQL',
      'Docker',
    ],
    links: [
      {
        label: 'Live Website',
        href: 'https://ruvana.owlleeve.com',
        kind: 'demo',
      },
    ],
    artwork: 'grid',
    preview: {
      alt: 'Ruvana campus facility reservation and damage reporting interface',
      caption: 'Campus facility reservation & damage reporting interface',
      pendingLabel: 'Web screenshot pending — drop image at public/projects/ruvana.png',
    },
    featured: true,
  },
  {
    id: 'furiosa-racing',
    index: '03',
    name: 'FuriosaRacing',
    subtitle: '3D Car Racing Game',
    category: '3D Computer Graphics',
    year: '2026',
    teamProject: true,
    description:
      'A team-developed interactive 3D car racing game originally built with OpenGL and FreeGLUT, now also playable live in the browser as a 3D WebGL circuit time-trial.',
    contributions: [
      'Developed interactive 3D racing gameplay featuring vehicle controls, day and night modes, first-person and third-person camera views, checkpoints, and lap time tracking.',
    ],
    tags: ['C++', 'OpenGL', 'FreeGLUT', 'Three.js', 'WebGL'],
    links: [
      {
        label: 'Live Website',
        href: 'https://furiosaracing.owlleeve.com',
        kind: 'demo',
      },
    ],
    artwork: 'board',
    preview: {
      alt: 'FuriosaRacing 3D car racing gameplay screenshot',
      caption: '3D circuit racing gameplay, day/night modes & lap timing',
      pendingLabel: 'Gameplay screenshot pending — drop image at public/projects/furiosa-racing.png',
    },
    featured: true,
  },
  {
    id: 'board-game',
    index: '04',
    name: 'Board-Game',
    subtitle: 'Library Board Game Catalog & Borrowing Portal',
    category: 'Web Application',
    year: '2026',
    teamProject: true,
    description:
      'A web-based library board game catalog and borrowing portal for UPT Perpustakaan Universitas Diponegoro, featuring a bilingual (EN/ID) interface, filtering, user reviews, and rulebook links.',
    contributions: [
      'Built catalog and game detail pages for a web-based library board game lending system, featuring a bilingual (EN/ID) interface and links to game rulebooks and video tutorials.',
      'Implemented multi-criteria catalog browsing by category, library floor, availability status, and popularity alongside rating and review flows.',
    ],
    tags: ['Laravel', 'Vite', 'Tailwind CSS', 'DaisyUI'],
    links: [
      {
        label: 'Live Website',
        href: 'https://boardgames.owlleeve.com',
        kind: 'demo',
      },
    ],
    artwork: 'board',
    preview: {
      alt: 'Board-Game library catalog and borrowing portal interface',
      caption: 'Bilingual library board game catalog, filters & borrowing portal',
      pendingLabel: 'Web screenshot pending — drop image at public/projects/board-game.png',
    },
    featured: true,
  },
  {
    id: 'owlleeve-journal',
    index: '05',
    name: 'Owlleeve Journal',
    subtitle: 'Personal Journal & Quiet Story Archive',
    category: 'Personal Web App',
    year: '2026',
    teamProject: false,
    description:
      'A personal journal and quiet digital archive for thoughts, stories, and memories, featuring a full-bleed editorial cover, searchable story archive, and owner publishing flow.',
    contributions: [
      'Designed and built a personal journaling web application with a cover landing page, searchable archive, and Markdown story rendering.',
      'Implemented chapter, tag, and mood filtering alongside authenticated owner access backed by Firebase.',
    ],
    tags: ['React', 'TypeScript', 'Vite', 'Firebase', 'Markdown'],
    links: [
      {
        label: 'Live Website',
        href: 'https://journal.owlleeve.com',
        kind: 'demo',
      },
    ],
    artwork: 'press',
    preview: {
      alt: 'Owlleeve Journal personal story archive interface',
      caption: 'Personal journal cover, searchable story archive & Markdown reader',
      pendingLabel: 'Web screenshot pending — drop image at public/projects/owlleeve-journal.png',
    },
    featured: true,
  },
  {
    id: 'bpi-2017-analyzer',
    index: '06',
    name: 'BPI Challenge 2017 Analyzer',
    subtitle: 'Process Mining Project',
    category: 'Data & Process Mining',
    year: '2026',
    teamProject: true,
    description:
      'A collaborative process mining project analyzing real-world business event logs from the BPI Challenge 2017 dataset.',
    contributions: [
      'Processed and analyzed BPI Challenge 2017 event logs using PM4Py to examine business process behavior through process mining techniques.',
    ],
    tags: ['Python', 'PM4Py', 'BPI Challenge 2017 Event Log'],
    links: [
      {
        label: 'Live Website',
        href: 'https://processminer.owlleeve.com',
        kind: 'demo',
      },
    ],
    artwork: 'graph',
    preview: {
      alt: 'BPI Challenge 2017 Analyzer process mining visualization with PM4Py',
      caption: 'PM4Py process mining model & event log visualization',
      pendingLabel: 'Visualization screenshot pending — drop image at public/projects/bpi-2017-analyzer.png',
    },
    featured: true,
  },
]
