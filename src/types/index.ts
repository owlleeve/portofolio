export type ArtworkVariant =
  | 'drift'
  | 'signal'
  | 'graph'
  | 'press'
  | 'grid'
  | 'board'
  | 'cycle'

export type ProjectViewMode = 'spiral' | 'list'

export interface ProjectLink {
  label: string
  href: string
  kind: 'repository' | 'demo'
}

export interface Project {
  id: string
  index: string
  name: string
  category: string
  year: string | null
  description: string
  tags: string[]
  links: ProjectLink[]
  artwork: ArtworkVariant
  featured?: boolean
  note?: string
}

export interface ExperienceItem {
  id: string
  organization: string
  role: string
  description: string
  period: string | null
  kind: 'Professional' | 'Academic' | 'Collaborative'
}

export interface SkillGroup {
  id: string
  title: string
  note: string
  skills: string[]
}

export interface NavItem {
  label: string
  href: string
  id: string
}

export interface FocusItem {
  title: string
  description: string
}

export interface SiteConfig {
  name: string
  role: string
  location: string
  university: string
  availability: string
  heroDescription: string
  about: string
  aboutStatement: string
  focus: FocusItem[]
  contactIntro: string
  contactNote: string
  links: {
    github: string
    linkedin: string | null
    email: string | null
  }
  nav: NavItem[]
}
