import { useEffect, useState } from 'react'
import { Menu, Volume2, VolumeX } from 'lucide-react'
import { site } from '../../data'
import { scrollToSection, scrollToTop } from '../../lib/smoothScroll'
import { OwlLogo } from '../ui/OwlLogo'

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
          ? 'border-b border-plum/10 bg-cream/92 py-3 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent py-5'
      }`}
    >
      <div className="shell flex items-center justify-between gap-4">
        {/* Editorial observatory brand lockup */}
        <a
          href="#top"
          onClick={(event) => {
            event.preventDefault()
            scrollToTop()
          }}
          className="group inline-flex items-center gap-2.5"
        >
          <OwlLogo className="h-9 w-9 shrink-0 transition-transform duration-300 group-hover:-rotate-6" />
          <span className="flex flex-col leading-none">
            <span className="font-display text-[1.25rem] font-semibold tracking-[-0.02em] text-plum">
              owlleeve
            </span>
            <span className="mt-0.5 hidden font-mono text-[10px] tracking-[0.12em] text-plum-muted sm:block">
              SEMARANG · ID
            </span>
          </span>
        </a>

        {/* Numbered editorial navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {desktopLinks.map((item, idx) => (
            <a
              key={item.id}
              href={item.href}
              onClick={(event) => {
                event.preventDefault()
                scrollToSection(item.id)
              }}
              className="group inline-flex items-baseline gap-1.5 text-[14px] font-medium text-plum-soft transition-colors hover:text-plum"
            >
              <span className="font-mono text-[10px] text-plum-muted transition-colors group-hover:text-violet">
                0{idx + 1}
              </span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute ambient sound' : 'Play ambient sound'}
            aria-pressed={soundEnabled}
            title={soundEnabled ? 'Ambient sound: On' : 'Ambient sound: Off'}
            className={`grid h-9 w-9 place-items-center rounded-full border transition-colors ${
              soundEnabled
                ? 'border-lavender bg-lavender-soft text-plum'
                : 'border-plum/12 bg-cream-soft text-plum-soft hover:border-lavender hover:text-plum'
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
            className="btn-plum hidden px-5 py-2 text-[13.5px] md:inline-flex"
          >
            <span>Say Hello</span>
          </a>

          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Open navigation menu"
            className="grid h-9 w-9 place-items-center rounded-full border border-plum/12 bg-cream-soft text-plum transition-colors hover:bg-lavender-soft md:hidden"
          >
            <Menu className="h-4.5 w-4.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  )
}
