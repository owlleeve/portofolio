import { useEffect, useRef } from 'react'
import { ArrowUpRight, Volume2, VolumeX, X } from 'lucide-react'
import { site } from '../../data'
import { useLocalTime } from '../../hooks/useLocalTime'
import { StarMark } from '../ui/StarMark'

interface MenuOverlayProps {
  open: boolean
  onClose: () => void
  onNavigate: (id: string) => void
  soundEnabled: boolean
  onToggleSound: () => void
}

export function MenuOverlay({
  open,
  onClose,
  onNavigate,
  soundEnabled,
  onToggleSound,
}: MenuOverlayProps) {
  const time = useLocalTime()
  const firstLinkRef = useRef<HTMLAnchorElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!open) return

    previousFocusRef.current = document.activeElement as HTMLElement | null
    const timer = window.setTimeout(() => {
      firstLinkRef.current?.focus({ preventScroll: true })
    }, 80)

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      }
    }

    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('keydown', onKeyDown)
      previousFocusRef.current?.focus({ preventScroll: true })
    }
  }, [open, onClose])

  return (
    <div
      id="menu-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      aria-hidden={!open}
      inert={!open}
      data-lenis-prevent
      className={`fixed inset-0 z-[110] flex flex-col overflow-y-auto bg-void transition-[opacity,visibility] duration-500 ease-out ${
        open ? 'visible opacity-100' : 'invisible opacity-0'
      }`}
    >
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[20vw] top-1/2 h-[65vw] w-[65vw] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(196,243,106,0.11)_0%,rgba(196,243,106,0.02)_45%,transparent_70%)]"
      />

      <div className="relative z-10 flex min-h-full flex-col">
        <div className="shell flex items-center justify-between gap-4 py-5 sm:py-6">
          <span className="flex items-center gap-2.5 font-mono text-[9px] uppercase tracking-[0.22em] text-smoke">
            <StarMark className="h-2.5 w-2.5 text-lime" />
            Navigation
          </span>

          <button
            type="button"
            onClick={onClose}
            className="group flex items-center gap-2.5 font-mono text-[9px] uppercase tracking-[0.2em] text-chalk transition-colors hover:text-lime sm:text-[10px]"
            aria-label="Close menu"
          >
            Close
            <span className="grid h-8 w-8 place-items-center border border-white/15 transition-colors duration-300 group-hover:border-lime/60">
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </button>
        </div>

        <nav
          aria-label="Main menu"
          className="shell flex flex-1 flex-col justify-center py-10 sm:py-14"
        >
          {site.nav.map((item, index) => (
            <a
              key={item.id}
              ref={index === 0 ? firstLinkRef : undefined}
              href={item.href}
              onClick={(event) => {
                event.preventDefault()
                onNavigate(item.id)
              }}
              style={{
                transitionDelay: open ? `${120 + index * 70}ms` : '0ms',
              }}
              className={`group flex items-center gap-4 border-t border-white/12 py-4 transition-[opacity,transform] duration-500 ease-expo sm:gap-8 sm:py-5 ${
                open ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              }`}
            >
              <span className="w-8 shrink-0 font-mono text-[9px] uppercase tracking-[0.18em] text-lime sm:text-[10px]">
                0{index + 1}
              </span>
              <span className="text-[clamp(2.9rem,11vw,9rem)] font-medium uppercase leading-[0.82] tracking-[-0.055em] text-chalk transition-colors duration-300 group-hover:text-lime">
                {item.label}
              </span>
              <ArrowUpRight
                className="ml-auto h-6 w-6 shrink-0 text-dim transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-lime sm:h-9 sm:w-9"
                aria-hidden="true"
              />
            </a>
          ))}
          <div className="border-t border-white/12" />
        </nav>

        <div className="shell grid gap-6 border-t border-white/10 py-6 sm:grid-cols-12 sm:items-end sm:py-8">
          <div className="sm:col-span-4">
            <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-dim">
              Get in touch
            </p>
            <a
              href={site.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-2 text-[14px] text-chalk transition-colors hover:text-lime"
            >
              GitHub / @owlleeve
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="sm:col-span-3">
            <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-dim">
              Local time
            </p>
            <p className="mt-2 text-[14px] text-smoke">Semarang, ID — {time}</p>
          </div>

          <div className="sm:col-span-3">
            <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-dim">
              Availability
            </p>
            <p className="mt-2 flex items-center gap-2 text-[14px] text-smoke">
              <span className="h-1.5 w-1.5 rounded-full bg-lime" />
              Open to opportunities
            </p>
          </div>

          <div className="sm:col-span-2 sm:text-right">
            <button
              type="button"
              onClick={onToggleSound}
              aria-pressed={soundEnabled}
              className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-smoke transition-colors hover:text-lime"
            >
              {soundEnabled ? (
                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              Sound {soundEnabled ? 'on' : 'off'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
