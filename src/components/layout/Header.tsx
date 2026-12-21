import { Menu, Volume2, VolumeX } from 'lucide-react'
import { site } from '../../data'
import { useLocalTime } from '../../hooks/useLocalTime'
import { scrollToTop } from '../../lib/smoothScroll'
import { StarMark } from '../ui/StarMark'

interface HeaderProps {
  soundEnabled: boolean
  onToggleSound: () => void
  onOpenMenu: () => void
}

export function Header({
  soundEnabled,
  onToggleSound,
  onOpenMenu,
}: HeaderProps) {
  const time = useLocalTime()

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-[100] bg-gradient-to-b from-void/95 via-void/55 to-transparent">
      <div className="shell pointer-events-auto flex items-center justify-between gap-4 py-4 sm:py-5">
        <button
          type="button"
          onClick={scrollToTop}
          className="group flex items-center gap-2.5 text-left"
          aria-label="Olivia Oktaviani — back to top"
        >
          <StarMark className="h-3 w-3 text-lime transition-transform duration-700 group-hover:rotate-90" />
          <span className="flex flex-col leading-none">
            <span className="text-[13px] font-medium uppercase tracking-[0.14em] text-chalk sm:text-[14px]">
              {site.name}
            </span>
            <span className="mt-1 font-mono text-[7.5px] uppercase tracking-[0.26em] text-dim">
              Portfolio / 2026
            </span>
          </span>
        </button>

        <div className="flex items-center gap-4 sm:gap-6">
          <span className="hidden font-mono text-[8.5px] uppercase tracking-[0.2em] text-dim md:inline">
            Semarang, ID — {time}
          </span>

          <button
            type="button"
            onClick={onToggleSound}
            aria-pressed={soundEnabled}
            aria-label={soundEnabled ? 'Mute ambient sound' : 'Enable ambient sound'}
            className="group flex items-center gap-2 font-mono text-[8.5px] uppercase tracking-[0.18em] text-dim transition-colors duration-300 hover:text-lime sm:text-[9px]"
          >
            {soundEnabled ? (
              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">
              Sound {soundEnabled ? 'on' : 'off'}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenMenu}
            className="group flex items-center gap-2.5 font-mono text-[9px] uppercase tracking-[0.2em] text-chalk transition-colors duration-300 hover:text-lime sm:text-[10px]"
            aria-label="Open menu"
          >
            <span className="hidden sm:inline">Menu</span>
            <Menu
              className="h-4 w-4 transition-transform duration-300 group-hover:rotate-180"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </header>
  )
}
