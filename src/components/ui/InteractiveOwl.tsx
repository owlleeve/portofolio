import { useEffect, useState } from 'react'

export type OwlIdleMode = 'float' | 'breathe' | 'sway' | 'still'

interface InteractiveOwlProps {
  src: string
  alt: string
  messages: string[]
  idle?: OwlIdleMode
  className?: string
  imgClassName?: string
  shadowClassName?: string
  forcedMessage?: string | null
  bubblePosition?: 'top' | 'top-left' | 'top-right'
  showShadow?: boolean
}

const IDLE_CLASSES: Record<OwlIdleMode, string> = {
  float: 'owl-idle-float',
  breathe: 'owl-idle-breathe',
  sway: 'owl-idle-sway',
  still: '',
}

const BUBBLE_POSITIONS: Record<NonNullable<InteractiveOwlProps['bubblePosition']>, string> = {
  top: 'left-1/2 -translate-x-1/2',
  'top-left': 'left-2 sm:left-4',
  'top-right': 'right-2 sm:right-4',
}

export function InteractiveOwl({
  src,
  alt,
  messages,
  idle = 'still',
  className = '',
  imgClassName = 'h-auto w-full object-contain select-none',
  shadowClassName = 'owl-ground-shadow -mt-2 h-4 w-[70%] rounded-full',
  forcedMessage = null,
  bubblePosition = 'top',
  showShadow = true,
}: InteractiveOwlProps) {
  const [hovered, setHovered] = useState(false)
  const [clickCount, setClickCount] = useState<number | null>(null)
  const [bouncing, setBouncing] = useState(false)

  useEffect(() => {
    if (!bouncing) return
    const t = window.setTimeout(() => setBouncing(false), 360)
    return () => window.clearTimeout(t)
  }, [bouncing])

  // Auto-hide clicked bubble after a few seconds if not hovered
  useEffect(() => {
    if (clickCount === null || hovered) return
    const t = window.setTimeout(() => setClickCount(null), 3600)
    return () => window.clearTimeout(t)
  }, [clickCount, hovered])

  const activeMessage =
    forcedMessage ??
    (clickCount !== null
      ? messages[clickCount % messages.length]
      : hovered
        ? messages[0]
        : null)

  const handleClick = () => {
    setClickCount((prev) => (prev === null ? 0 : prev + 1))
    setBouncing(true)
  }

  return (
    <div className={`relative flex flex-col items-center ${className}`}>
      {/* Contextual speech bubble */}
      {activeMessage && (
        <div
          key={activeMessage}
          role="status"
          aria-live="polite"
          className={`owl-bubble-in pointer-events-none absolute -top-11 z-30 w-max max-w-[210px] rounded-2xl border border-plum/12 bg-cream-soft/96 px-3.5 py-1.5 text-center text-[11.5px] font-semibold leading-snug text-plum shadow-[0_10px_24px_-12px_rgba(56,44,67,0.22)] backdrop-blur-xs ${BUBBLE_POSITIONS[bubblePosition]}`}
        >
          {activeMessage}
        </div>
      )}

      <button
        type="button"
        onClick={handleClick}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        aria-label={`Interact with ${alt}`}
        className={`group relative flex w-full flex-col items-center focus:outline-none ${IDLE_CLASSES[idle]}`}
      >
        <img
          src={src}
          alt={alt}
          className={`transition-transform duration-300 ease-out group-hover:-translate-y-1 group-hover:scale-[1.03] ${
            bouncing ? 'scale-[0.95]' : ''
          } ${imgClassName}`}
          loading="lazy"
        />
        {showShadow && (
          <div
            aria-hidden="true"
            className={`transition-transform duration-300 group-hover:scale-x-90 group-hover:opacity-75 ${shadowClassName}`}
          />
        )}
      </button>
    </div>
  )
}
