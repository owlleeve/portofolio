import { useEffect, useRef } from 'react'
import { ArrowUpRight, Clock, Volume2, VolumeX, X } from 'lucide-react'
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
      className="fixed inset-0 z-[100] flex flex-col justify-between overflow-y-auto bg-cream/98 p-6 backdrop-blur-xl"
    >
      {/* Ambient soft blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -right-24 -top-24 h-72 w-72 rounded-full bg-lavender/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -bottom-24 -left-24 h-72 w-72 rounded-full bg-pink/35 blur-3xl"
      />

      <div className="relative z-10 flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 font-display text-2xl font-bold text-plum">
          Olivia
          <StarMark className="h-4 w-4 text-butter" />
        </span>

        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="grid h-11 w-11 place-items-center rounded-full border border-plum/12 bg-cream-soft text-plum shadow-sm transition-colors hover:bg-pink-soft"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <nav aria-label="Mobile menu" className="relative z-10 my-8 flex flex-col gap-3">
        {site.nav.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            className="pastel-surface group flex items-center justify-between rounded-3xl px-6 py-4 text-left transition-transform duration-200 active:scale-[0.98]"
          >
            <span className="flex items-center gap-3.5">
              <span
                className={`h-3.5 w-3.5 rounded-full ${ACCENT_DOTS[idx % ACCENT_DOTS.length]} ring-4 ring-cream`}
              />
              <span className="font-display text-2xl font-semibold text-plum">
                {item.label}
              </span>
            </span>
            <ArrowUpRight className="h-5 w-5 text-plum/45 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-plum" />
          </button>
        ))}
      </nav>

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-plum/10 bg-cream-soft/90 px-5 py-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-plum-soft">
          <Clock className="h-4 w-4 text-lavender" aria-hidden="true" />
          <span>Semarang · {localTime} WIB</span>
        </div>

        <button
          type="button"
          onClick={onToggleSound}
          className="inline-flex items-center gap-2 rounded-full bg-lavender-soft px-4 py-2 text-xs font-bold text-plum"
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
