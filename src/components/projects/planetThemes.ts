import {
  BookOpen,
  CalendarCheck,
  ClipboardCheck,
  Gamepad2,
  Network,
  Recycle,
  Wind,
  type LucideIcon,
} from 'lucide-react'
import type { PlanetPalette } from '../ui/SpaceDecor'

export interface ProjectPlanetTheme {
  palette: PlanetPalette
  ring: boolean
  ringTilt: number
  icon: LucideIcon
  pillBg: string
  chipBg: string
  accentHex: string
}

const DEFAULT_THEME: ProjectPlanetTheme = {
  palette: 'lavender',
  ring: true,
  ringTilt: -18,
  icon: Wind,
  pillBg: 'bg-lavender-soft',
  chipBg: 'bg-lavender-soft/80 border-lavender/50',
  accentHex: '#C8B6F0',
}

export const PROJECT_PLANET_THEMES: Record<string, ProjectPlanetTheme> = {
  pavana: {
    palette: 'mint',
    ring: true,
    ringTilt: -16,
    icon: Wind,
    pillBg: 'bg-mint-soft',
    chipBg: 'bg-mint-soft/85 border-mint/60',
    accentHex: '#B8DDC5',
  },
  tandaiu: {
    palette: 'pink',
    ring: false,
    ringTilt: -20,
    icon: CalendarCheck,
    pillBg: 'bg-pink-soft',
    chipBg: 'bg-pink-soft/85 border-pink/60',
    accentHex: '#F5B8C8',
  },
  'hawk-eye': {
    palette: 'lavender',
    ring: true,
    ringTilt: 15,
    icon: Network,
    pillBg: 'bg-lavender-soft',
    chipBg: 'bg-lavender-soft/85 border-lavender/60',
    accentHex: '#C8B6F0',
  },
  'publishing-management': {
    palette: 'butter',
    ring: false,
    ringTilt: -14,
    icon: BookOpen,
    pillBg: 'bg-butter-soft',
    chipBg: 'bg-butter-soft/90 border-butter/70',
    accentHex: '#FFE59A',
  },
  'skp-dpupk': {
    palette: 'peach',
    ring: true,
    ringTilt: -22,
    icon: ClipboardCheck,
    pillBg: 'bg-peach-soft',
    chipBg: 'bg-peach-soft/85 border-peach/60',
    accentHex: '#FFB99E',
  },
  'board-game': {
    palette: 'lilac',
    ring: false,
    ringTilt: 18,
    icon: Gamepad2,
    pillBg: 'bg-lavender-soft',
    chipBg: 'bg-lavender-soft/85 border-lavender/60',
    accentHex: '#D9C2F5',
  },
  'zero-waste': {
    palette: 'apricot',
    ring: true,
    ringTilt: -12,
    icon: Recycle,
    pillBg: 'bg-butter-soft',
    chipBg: 'bg-peach-soft/80 border-peach/50',
    accentHex: '#FFD0A6',
  },
}

export function getPlanetTheme(projectId: string): ProjectPlanetTheme {
  return PROJECT_PLANET_THEMES[projectId] ?? DEFAULT_THEME
}
