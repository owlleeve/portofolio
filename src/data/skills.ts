import type { SkillGroup } from '../types'

/**
 * Skills are limited to tools and technologies that appear in Olivia's
 * stated experience and project work. Add new groups only when relevant.
 */
export const skillGroups: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    note: 'The languages I reach for most.',
    skills: ['JavaScript', 'TypeScript'],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    note: 'Interfaces for web and mobile.',
    skills: ['React', 'React Native', 'Expo', 'Vite', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    title: 'Backend & Data',
    note: 'Making data and systems work together.',
    skills: ['Firebase', 'Firestore', 'Backend Development', 'System Integration'],
  },
  {
    id: 'practice',
    title: 'Tools & Practice',
    note: 'How the work gets shipped and documented.',
    skills: ['Git', 'GitHub', 'Software Testing', 'Technical Documentation'],
  },
]
