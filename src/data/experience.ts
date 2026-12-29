import type {
  CompetitionItem,
  InternshipExperience,
  OrganizationItem,
} from '../types'

export const internship: InternshipExperience = {
  id: 'dpupk-internship',
  role: 'Software Developer Intern',
  organization:
    'Directorate of Library, UNDIP Press, and Archives (DPUPK), Universitas Diponegoro',
  period: 'Jun – Sep 2026',
  highlights: [
    'Contributed to frontend and backend development across multiple web applications.',
    'Conducted application testing, website socialization, and user guidance.',
    'Created promotional videos to introduce application features and usage.',
  ],
  selectedProjects: [
    {
      id: 'skp-dpupk',
      name: 'SKP-DPUPK',
      summary:
        'Implemented the organizational structure feature of a web-based staff performance system used by library employees to record work activities, and conducted pre-release testing.',
    },
    {
      id: 'board-game',
      name: 'Board-Game',
      summary:
        'Built catalog and game detail pages for a web-based library board game lending system, featuring a bilingual interface and links to game rulebooks.',
      href: 'https://boardgames.owlleeve.com',
    },
    {
      id: 'zerolib',
      name: 'ZeroLib',
      summary:
        'Developed the UI and backend of a web-based waste-recording system for library cleaning staff, mainly the waste collection form, and conducted pre-release testing.',
    },
    {
      id: 'penerbitan-buku',
      name: 'Penerbitan Buku',
      summary:
        'Built a web-based manuscript submission and tracking system for UNDIP Press, enabling authors to monitor manuscript status from verification to publication.',
    },
  ],
}

export const competitions: CompetitionItem[] = [
  {
    id: 'gemastik-hawk-eye',
    event: 'GEMASTIK XIX – Software Development',
    project: 'HAWK-EYE (JudolGraph)',
    year: '2026',
    roleBadge: 'Universitas Diponegoro Representative',
    contributions: [
      'Participated in a team developing an OSINT platform for investigating publicly accessible online gambling ecosystems.',
      'Contributed to selecting supporting tools based on project requirements and preparing technical reports.',
    ],
  },
  {
    id: 'gemastik-lastbite',
    event: 'GEMASTIK XIX – UX Design',
    project: 'LastBite (Food Surplus Marketplace Mobile Application)',
    year: '2026',
    roleBadge: 'Universitas Diponegoro Representative',
    contributions: [
      'Contributed to designing a mobile marketplace connecting food merchants with customers to reduce food waste.',
      'Conducted user testing through questionnaires and interviews to gather feedback and evaluate the application experience.',
    ],
  },
  {
    id: 'joints-pavana',
    event: 'JOINTS UGM',
    project: 'Pavana',
    year: '2026',
    contributions: [
      'Participated in a team developing a wildfire smoke and air-quality information platform.',
      'Contributed to frontend development, backend development, system integration, and application testing.',
    ],
    links: [
      {
        label: 'Repository',
        href: 'https://github.com/myudak/pavana',
        kind: 'repository',
      },
      {
        label: 'Live Demo',
        href: 'https://app.pavana.myudak.com',
        kind: 'demo',
      },
    ],
  },
  {
    id: 'ifest-gempa',
    event: 'IFEST UNPAD',
    project: 'GEMPA',
    year: '2026',
    contributions: [
      'Developed a disaster information platform proposal integrating official sources and community reports, with location-based information, safety guidance, and AI-assisted processing.',
    ],
  },
]

export const organizations: OrganizationItem[] = [
  {
    id: 'i-console',
    role: 'Head of Fundraising Division',
    organization: 'I-Console',
    period: '2026',
    summary: 'Led fundraising activities for a student cadre development program.',
  },
  {
    id: 'section-3',
    role: 'Event Committee',
    organization: 'SECTION 3.0 · National Business Case Competition',
    period: '2025',
    summary:
      'Supported the planning and execution of a national-level business case competition.',
  },
  {
    id: 'bem-fsm-undip',
    role: 'Intern – Economy and Creative Department',
    organization: 'BEM Fakultas Sains dan Matematika, Universitas Diponegoro',
    period: '2024–2025',
    summary:
      'Organized a business development seminar involving P2MW judges, PKM participants, and P2MW awardees as speakers.',
  },
  {
    id: 'info-social',
    role: 'Master of Ceremonies',
    organization: 'INFO · Social Program',
    period: '2024',
    summary:
      'Hosted an organizational program introduction and social visit to an orphanage.',
  },
]
