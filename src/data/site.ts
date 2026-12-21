import type { SiteConfig } from '../types'

/**
 * Site-wide content.
 *
 * PLACEHOLDERS:
 * - links.linkedin — add the full profile URL when available.
 * - links.email    — add the real address when available.
 * Both are rendered as clearly marked, inactive placeholders until then.
 */
export const site: SiteConfig = {
  name: 'Olivia Oktaviani',
  role: 'Informatics Student @ UNDIP',
  location: 'Semarang, Indonesia',
  university: 'Universitas Diponegoro',
  availability: 'Open to opportunities',
  heroDescription:
    'Building digital experiences through software development, thoughtful design, and problem-solving.',
  about:
    "I'm an Informatics undergraduate student at Universitas Diponegoro with practical experience in web and application development through professional internship and collaborative projects. I'm familiar with frontend and backend development, system integration, software testing, and technical documentation.",
  aboutStatement:
    'I enjoy building reliable and user-oriented software solutions.',
  focus: [
    {
      title: 'Software Development',
      description: 'Turning ideas into software that holds up in the real world.',
    },
    {
      title: 'Web & Application Development',
      description: 'Building clear, considered experiences across web and mobile.',
    },
    {
      title: 'Technology & Problem Solving',
      description: 'Working through complexity until the simple answer appears.',
    },
  ],
  contactIntro:
    'Have a project in mind or an opportunity to discuss? Feel free to reach out.',
  contactNote: 'LinkedIn and email details are being updated.',
  links: {
    github: 'https://github.com/owlleeve',
    linkedin: null,
    email: null,
  },
  nav: [
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Projects', href: '#works', id: 'works' },
    { label: 'Experience', href: '#experience', id: 'experience' },
    { label: 'Skills', href: '#skills', id: 'skills' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ],
}
