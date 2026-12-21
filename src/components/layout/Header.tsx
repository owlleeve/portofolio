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
  const [activeId, setActiveId] = useState<string>('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // ScrollSpy to highlight current section in observatory nav
  useEffect(() => {
    const sectionIds = site.nav.map((item) => item.id)
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-32% 0px -48% 0px', threshold: [0.1, 0.35, 0.6] },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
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
        <a
          href="#top"
          onClick={(event) => {
            event.preventDefault()
            setActiveId('')
            scrollToTop()
          }}
          className="group inline-flex items-center gap-2.5"
        >
          <OwlLogo className="h-9 w-9 shrink-0 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105" />
          <span className="flex flex-col leading-none">
            <span className="font-display text-[1.25rem] font-semibold tracking-[-0.02em] text-plum">
              owlleeve
            </span>
            <span className="mt-0.5 hidden font-mono text-[10px] tracking-[0.12em] text-plum-muted sm:block">
              SEMARANG · ID
            </span>
          </span>
        </a>

        {/* Numbered editorial navigation with active chapter indicator */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex"
        >
          {desktopLinks.map((item, idx) => {
            const isActive = activeId === item.id

            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(event) => {
                  event.preventDefault()
                  scrollToSection(item.id)
                }}
                aria-current={isActive ? 'location' : undefined}
                className={`group relative inline-flex items-baseline gap-1.5 py-1 text-[14px] font-medium transition-colors ${
                  isActive ? 'text-plum' : 'text-plum-soft hover:text-plum'
                }`}
              >
                <span
                  className={`font-mono text-[10px] transition-colors ${
                    isActive
                      ? 'text-violet'
                      : 'text-plum-muted group-hover:text-violet'
                  }`}
                >
                  0{idx + 1}
                </span>
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[2px] origin-left rounded-full bg-gradient-to-r from-lavender to-pink transition-transform duration-300 ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute ambient sound' : 'Play ambient sound'}
            aria-pressed={soundEnabled}
            title={soundEnabled ? 'Ambient sound: On' : 'Ambient sound: Off'}
            className={`grid h-9 w-9 place-items-center rounded-full border transition-all duration-200 hover:scale-105 ${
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
