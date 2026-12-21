import type { CertificationItem, LanguageItem, SkillGroup } from '../types'

/**
 * Technical skills, certifications, and languages strictly aligned with Olivia_Oktaviani_CV-1.pdf.
 */
export const skillGroups: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    note: 'Core languages used across coursework, web, mobile, and graphics.',
    skills: ['JavaScript', 'TypeScript', 'Python', 'PHP', 'C++', 'SQL', 'HTML5', 'CSS3'],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    note: 'Responsive web and mobile interfaces.',
    skills: ['React', 'React Native', 'Next.js', 'Expo', 'Vite', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    note: 'APIs, application logic, and service integration.',
    skills: ['Laravel', 'Node.js', 'Fastify', 'REST API', 'API Integration'],
  },
  {
    id: 'database',
    title: 'Database & Platforms',
    note: 'Data modeling, persistence, and cloud services.',
    skills: ['Firebase', 'PostgreSQL', 'SQLite', 'Prisma'],
  },
  {
    id: 'tools',
    title: 'Tools & Technologies',
    note: 'Daily engineering, containerization, and testing utilities.',
    skills: ['Git', 'GitHub', 'Visual Studio Code', 'Postman', 'Docker', 'OpenGL'],
  },
  {
    id: 'practices',
    title: 'Development Practices',
    note: 'How reliable software is tested, integrated, and documented.',
    skills: [
      'Frontend-Backend Integration',
      'Software Testing',
      'Debugging',
      'State Management',
      'Technical Documentation',
      'Responsive Web Design',
    ],
  },
]

export const certifications: CertificationItem[] = [
  {
    id: 'oracle-system-db',
    title: 'Oracle System Database',
    issuer: 'Oracle',
  },
  {
    id: 'cisco-packet-tracer',
    title: 'Computer Networking with Cisco Packet Tracer',
    issuer: 'Cisco',
  },
  {
    id: 'oracle-sql',
    title: 'Database Management Programming with SQL',
    issuer: 'Oracle',
  },
]

export const languages: LanguageItem[] = [
  { name: 'Indonesian', level: 'Native' },
  { name: 'English', level: 'Intermediate' },
]
