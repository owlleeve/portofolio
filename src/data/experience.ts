import type { ExperienceItem } from '../types'

/**
 * Experience content.
 *
 * Periods are intentionally null until confirmed — the UI renders a clear
 * "Dates to be confirmed" placeholder. Add real dates and responsibilities
 * here when they are available.
 */
export const experience: ExperienceItem[] = [
  {
    id: 'dpupk-internship',
    organization: 'DPUPK UNDIP',
    role: 'Intern',
    kind: 'Professional',
    description:
      'Professional internship in system development, contributing to an institutional project for DPUPK UNDIP.',
    period: null,
  },
  {
    id: 'collaborative-projects',
    organization: 'Collaborative Software Development',
    role: 'Collaborator',
    kind: 'Collaborative',
    description:
      'Team-based development of web and mobile applications, from implementation through testing and documentation.',
    period: null,
  },
  {
    id: 'undip',
    organization: 'Universitas Diponegoro',
    role: 'Informatics Undergraduate Student',
    kind: 'Academic',
    description:
      'Building a foundation in software development, web and application engineering, and structured problem solving.',
    period: 'Present',
  },
  {
    id: 'academic-projects',
    organization: 'Academic & Team Projects',
    role: 'Team Member',
    kind: 'Academic',
    description:
      'Coursework and team projects spanning application development, system integration, and technical documentation.',
    period: null,
  },
]
