import {
  Activity,
  BookOpen,
  Building2,
  CalendarCheck,
  Dices,
  Gamepad2,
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
  icon: Activity,
  pillBg: 'bg-lavender-soft',
  chipBg: 'bg-lavender-soft/80 border-lavender/50',
  accentHex: '#C8B6F0',
}

export const PROJECT_PLANET_THEMES: Record<string, ProjectPlanetTheme> = {
  tandaiu: {
    palette: 'pink',
    ring: true,
    ringTilt: -18,
    icon: CalendarCheck,
    pillBg: 'bg-pink-soft',
    chipBg: 'bg-pink-soft/85 border-pink/60',
    accentHex: '#F5B8C8',
  },
  ruvana: {
    palette: 'mint',
    ring: true,
    ringTilt: -14,
    icon: Building2,
    pillBg: 'bg-mint-soft',
    chipBg: 'bg-mint-soft/85 border-mint/60',
    accentHex: '#B8DDC5',
  },
  'furiosa-racing': {
    palette: 'peach',
    ring: false,
    ringTilt: 16,
    icon: Gamepad2,
    pillBg: 'bg-peach-soft',
    chipBg: 'bg-peach-soft/85 border-peach/60',
    accentHex: '#FFB99E',
  },
  'board-game': {
    palette: 'lilac',
    ring: true,
    ringTilt: 15,
    icon: Dices,
    pillBg: 'bg-lavender-soft',
    chipBg: 'bg-lavender-soft/85 border-lavender/60',
    accentHex: '#D9C2F5',
  },
  'owlleeve-journal': {
    palette: 'butter',
    ring: true,
    ringTilt: -14,
    icon: BookOpen,
    pillBg: 'bg-butter-soft',
    chipBg: 'bg-butter-soft/85 border-butter/60',
    accentHex: '#FFE59A',
  },
  'bpi-2017-analyzer': {
    palette: 'lavender',
    ring: true,
    ringTilt: 14,
    icon: Activity,
    pillBg: 'bg-lavender-soft',
    chipBg: 'bg-lavender-soft/85 border-lavender/60',
    accentHex: '#C8B6F0',
  },
}

export function getPlanetTheme(projectId: string): ProjectPlanetTheme {
  return PROJECT_PLANET_THEMES[projectId] ?? DEFAULT_THEME
}
