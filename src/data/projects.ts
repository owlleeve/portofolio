import type { Project } from '../types'

/**
 * Project content.
 *
 * Only verified information is included. Entries without a confirmed stack or
 * repository render explicit placeholders instead of invented details.
 * Update tags, links, and notes here as the case studies are documented.
 */
export const projects: Project[] = [
  {
    id: 'pavana',
    index: '01',
    name: 'Pavana',
    category: 'Sustainability · Civic Tech',
    year: '2026',
    description:
      'Wildfire-smoke and air-quality awareness for Indonesia — turning satellite hotspots, wind, and PM2.5 forecasts into a location-specific answer about the air around you.',
    tags: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Fastify'],
    links: [
      {
        label: 'Repository',
        href: 'https://github.com/myudak/pavana',
        kind: 'repository',
      },
      {
        label: 'Live demo',
        href: 'https://app.pavana.myudak.com',
        kind: 'demo',
      },
    ],
    artwork: 'drift',
    featured: true,
  },
  {
    id: 'tandaiu',
    index: '02',
    name: 'TandaIU',
    category: 'Mobile Application',
    year: '2026',
    description:
      'A practicum attendance application for assistants and students, covering live sessions, attendance records, permit requests, and post-session reviews.',
    tags: ['React Native', 'Expo', 'TypeScript', 'Firebase', 'Expo Router'],
    links: [
      {
        label: 'Repository',
        href: 'https://github.com/Sza288/TandaIU',
        kind: 'repository',
      },
    ],
    artwork: 'signal',
    featured: true,
  },
  {
    id: 'hawk-eye',
    index: '03',
    name: 'HAWK-EYE',
    category: 'OSINT · Evidence Graph',
    year: null,
    description:
      'An OSINT and evidence-graph project exploring how open-source findings can be connected into a traceable structure.',
    tags: [],
    links: [],
    artwork: 'graph',
    featured: true,
    note: 'Repository and case study to be added.',
  },
  {
    id: 'publishing-management',
    index: '04',
    name: 'Publishing Management',
    category: 'Publishing System',
    year: null,
    description: 'A system development project for publishing management.',
    tags: [],
    links: [],
    artwork: 'press',
    note: 'Case study details to be added.',
  },
  {
    id: 'skp-dpupk',
    index: '05',
    name: 'SKP-DPUPK',
    category: 'Institutional System',
    year: null,
    description:
      'A collaborative system development project connected to DPUPK UNDIP.',
    tags: [],
    links: [],
    artwork: 'grid',
    note: 'Case study details to be added.',
  },
  {
    id: 'board-game',
    index: '06',
    name: 'Board-Game',
    category: 'Collaborative Project',
    year: null,
    description: 'A collaborative project built around a board game.',
    tags: [],
    links: [],
    artwork: 'board',
    note: 'Case study details to be added.',
  },
  {
    id: 'zero-waste',
    index: '07',
    name: 'Zero-Waste',
    category: 'Sustainability',
    year: null,
    description: 'A project focused on waste reduction and sustainability.',
    tags: [],
    links: [],
    artwork: 'cycle',
    note: 'Case study details to be added.',
  },
]
