import { useEffect, useRef } from 'react'
import { ArrowUpRight, Clock, Volume2, VolumeX, X } from 'lucide-react'
import { site } from '../../data'
import { useLocalTime } from '../../hooks/useLocalTime'
import { OwlLogo } from '../ui/OwlLogo'

interface MenuOverlayProps {
  open: boolean
  onClose: () => void
  onNavigate: (id: string) => void
  soundEnabled: boolean
  onToggleSound: () => void
}

const ACCENT_DOTS = [
  'bg-pink',
  'bg-lavender',
  'bg-butter',
  'bg-mint',
  'bg-peach',
]

export function MenuOverlay({
  open,
  onClose,
  onNavigate,
  soundEnabled,
  onToggleSound,
}: MenuOverlayProps) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const localTime = useLocalTime()

  useEffect(() => {
    if (!open) return

    const frame = window.requestAnimationFrame(() => {
      closeRef.current?.focus({ preventScroll: true })
    })

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Navigation menu"
      data-lenis-prevent
      className="fixed inset-0 z-[100] flex flex-col justify-between overflow-y-auto bg-cream p-6"
    >
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-2 font-display text-2xl font-semibold text-plum">
          <OwlLogo className="h-9 w-9 shrink-0" />
          <span>owlleeve</span>
        </span>

        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="grid h-10 w-10 place-items-center rounded-full border border-plum/12 bg-cream-soft text-plum transition-colors hover:bg-lavender-soft"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <nav
        aria-label="Mobile menu"
        className="my-8 divide-y divide-plum/10 border-y border-plum/10"
      >
        {site.nav.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            className="group flex w-full items-center justify-between py-4 text-left transition-colors hover:bg-cream-soft"
          >
            <span className="flex items-center gap-3.5">
              <span
                className={`h-2.5 w-2.5 rounded-full ${ACCENT_DOTS[idx % ACCENT_DOTS.length]}`}
              />
              <span className="font-display text-2xl font-semibold text-plum">
                {item.label}
              </span>
            </span>
            <ArrowUpRight className="h-5 w-5 text-plum-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-plum" />
          </button>
        ))}
      </nav>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-plum/10 pt-5">
        <div className="flex items-center gap-2 text-sm font-medium text-plum-soft">
          <Clock className="h-4 w-4 text-lavender" aria-hidden="true" />
          <span>Semarang · {localTime} WIB</span>
        </div>

        <button
          type="button"
          onClick={onToggleSound}
          className="inline-flex items-center gap-2 rounded-full border border-plum/12 bg-cream-soft px-4 py-2 text-xs font-semibold text-plum"
        >
          {soundEnabled ? (
            <>
              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
              Sound On
            </>
          ) : (
            <>
              <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
              Sound Off
            </>
          )}
        </button>
      </div>
    </div>
  )
}
