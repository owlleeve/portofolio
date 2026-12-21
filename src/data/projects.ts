import type { Project } from '../types'

/**
 * Verified project entries aligned with Olivia_Oktaviani_CV-1.pdf.
 * All four are collaborative team projects with Olivia's specific contributions listed accurately.
 */
export const projects: Project[] = [
  {
    id: 'tandaiu',
    index: '01',
    name: 'TandaIU',
    subtitle: 'Practical Attendance Management Application',
    category: 'Mobile Application',
    year: '2026',
    teamProject: true,
    description:
      'A team-built practical attendance management mobile application for assistants and students, supporting structured session workflows and reliable check-in validation.',
    contributions: [
      'Implemented local attendance state management for assistant and student practical-session workflows.',
      'Developed validation logic for session management and check-in processes, including handling invalid transitions and duplicate attendance.',
    ],
    tags: ['React Native', 'Expo', 'TypeScript', 'Firebase'],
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
    links: [],
    artwork: 'grid',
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
      'A team-developed interactive 3D car racing game built from the ground up with OpenGL and FreeGLUT.',
    contributions: [
      'Developed interactive 3D racing gameplay featuring vehicle controls, day and night modes, first-person and third-person camera views, checkpoints, and lap time tracking.',
    ],
    tags: ['C++', 'OpenGL', 'FreeGLUT'],
    links: [],
    artwork: 'board',
    featured: true,
  },
  {
    id: 'bpi-2017-analyzer',
    index: '04',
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
    links: [],
    artwork: 'graph',
  },
]
