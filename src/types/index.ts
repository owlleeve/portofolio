export type ArtworkVariant =
  | 'signal'
  | 'grid'
  | 'board'
  | 'graph'
  | 'drift'
  | 'press'
  | 'cycle'

export type ProjectViewMode = 'spiral' | 'list'

export interface ProjectLink {
  label: string
  href: string
  kind: 'repository' | 'demo'
}

export interface ProjectPreview {
  /** Optional real screenshot path (e.g. '/projects/tandaiu.png') when available */
  src?: string
  alt: string
  caption: string
  /** Clear placeholder label shown when a real screenshot asset is not yet added */
  pendingLabel: string
}

export interface Project {
  id: string
  index: string
  name: string
  subtitle: string
  category: string
  year: string
  teamProject: boolean
  description: string
  contributions: string[]
  tags: string[]
  links: ProjectLink[]
  artwork: ArtworkVariant
  preview?: ProjectPreview
  featured?: boolean
  note?: string
}

export interface InternshipProject {
  id: string
  name: string
  summary: string
  href?: string
}

export interface InternshipExperience {
  id: string
  role: string
  organization: string
  period: string
  highlights: string[]
  selectedProjects: InternshipProject[]
}

export interface CompetitionItem {
  id: string
  event: string
  project: string
  year: string
  roleBadge?: string
  contributions: string[]
  links?: ProjectLink[]
}

export interface OrganizationItem {
  id: string
  role: string
  organization: string
  period: string
  summary: string
}

export interface SkillGroup {
  id: string
  title: string
  note: string
  skills: string[]
}

export interface CertificationItem {
  id: string
  title: string
  issuer: string
}

export interface LanguageItem {
  name: string
  level: string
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
  degree: string
  educationPeriod: string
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
