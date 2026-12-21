import type { SiteConfig } from '../types'

export const site: SiteConfig = {
  name: 'Olivia Oktaviani',
  role: 'Informatics Undergraduate @ UNDIP',
  location: 'Semarang, Indonesia',
  university: 'Universitas Diponegoro (Undip)',
  degree: "Bachelor's Degree in Informatics",
  educationPeriod: 'Jul 2024 – Expected Jul 2028',
  availability: 'Open to opportunities',
  heroDescription:
    'Informatics undergraduate with hands-on experience in frontend and backend development, system integration, and software testing — interested in building reliable, user-focused software solutions.',
  about:
    'Informatics undergraduate at Universitas Diponegoro with hands-on experience in frontend and backend development, system integration, and software testing through an internship and collaborative projects.',
  aboutStatement:
    'Interested in building reliable and user-focused software solutions.',
  focus: [
    {
      title: 'Frontend & Backend Development',
      description:
        'Building responsive interfaces and server-side workflows across web and mobile applications.',
    },
    {
      title: 'System Integration',
      description:
        'Connecting frontend state, REST APIs, and databases into cohesive end-to-end systems.',
    },
    {
      title: 'Software Testing & Quality',
      description:
        'Validating workflows, edge cases, and pre-release behavior for dependable user experiences.',
    },
  ],
  contactIntro:
    'Have a project, internship opportunity, or collaboration in mind? Feel free to reach out via email or explore my work on GitHub.',
  contactNote: 'Based in Semarang, Indonesia · Available for software development opportunities.',
  links: {
    github: 'https://github.com/owlleeve',
    linkedin: null,
    email: 'oliviaoktaviani10@gmail.com',
  },
  nav: [
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Projects', href: '#works', id: 'works' },
    { label: 'Experience', href: '#experience', id: 'experience' },
    { label: 'Skills', href: '#skills', id: 'skills' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ],
}
