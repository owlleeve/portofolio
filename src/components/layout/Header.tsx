import { useEffect, useState } from 'react'
import { Menu, Volume2, VolumeX } from 'lucide-react'
import { site } from '../../data'
import { scrollToSection, scrollToTop } from '../../lib/smoothScroll'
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
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const desktopLinks = site.nav.filter((item) => item.id !== 'contact')

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-cream/90 py-3 shadow-[0_8px_28px_-14px_rgba(56,44,67,0.16)] backdrop-blur-md'
          : 'bg-transparent py-4 sm:py-5'
      }`}
    >
      <div className="shell flex items-center justify-between gap-4">
        <a
          href="#top"
          onClick={(event) => {
            event.preventDefault()
            scrollToTop()
          }}
          className="group inline-flex items-center gap-1.5 font-display text-[1.45rem] font-bold tracking-[-0.02em] text-plum transition-transform duration-200 hover:scale-[1.02]"
        >
          <span>Olivia</span>
          <StarMark className="h-4 w-4 text-butter drop-shadow-[0_1px_1px_rgba(56,44,67,0.22)] transition-transform duration-300 group-hover:rotate-45" />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {desktopLinks.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={(event) => {
                event.preventDefault()
                scrollToSection(item.id)
              }}
              className="rounded-full px-4 py-2 text-[15px] font-semibold text-plum/80 transition-all duration-200 hover:bg-lavender-soft/80 hover:text-plum"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute ambient sound' : 'Play ambient sound'}
            aria-pressed={soundEnabled}
            title={soundEnabled ? 'Ambient sound: On' : 'Ambient sound: Off'}
            className={`grid h-10 w-10 place-items-center rounded-full border transition-all duration-200 ${
              soundEnabled
                ? 'border-lavender bg-lavender-soft text-plum shadow-sm'
                : 'border-plum/10 bg-cream-soft/90 text-plum/65 hover:border-lavender hover:text-plum'
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="h-4 w-4" aria-hidden="true" />
            ) : (
              <VolumeX className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <a
            href="#contact"
            onClick={(event) => {
              event.preventDefault()
              scrollToSection('contact')
            }}
            className="btn-plum hidden px-5 py-2.5 text-[14px] md:inline-flex"
          >
            <span>Contact</span>
            <StarMark className="h-3.5 w-3.5 text-butter" />
          </a>

          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Open navigation menu"
            className="grid h-10 w-10 place-items-center rounded-full border border-plum/12 bg-cream-soft text-plum shadow-sm transition-colors hover:bg-lavender-soft md:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  )
}
