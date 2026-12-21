import { useLayoutEffect, useRef } from 'react'
import { gsap } from '../../lib/gsap'
import { StarMark } from './StarMark'

interface MarqueeProps {
  items: string[]
  className?: string
  speed?: number
  large?: boolean
}

export function Marquee({
  items,
  className = '',
  speed = 30,
  large = false,
}: MarqueeProps) {
  const trackRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const track = trackRef.current
    if (!track) return

    const media = gsap.matchMedia()

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const tween = gsap.to(track, {
        xPercent: -50,
        duration: speed,
        ease: 'none',
        repeat: -1,
      })

      const slow = () => gsap.to(tween, { timeScale: 0.3, duration: 0.6 })
      const restore = () => gsap.to(tween, { timeScale: 1, duration: 0.6 })

      track.addEventListener('mouseenter', slow)
      track.addEventListener('mouseleave', restore)

      return () => {
        track.removeEventListener('mouseenter', slow)
        track.removeEventListener('mouseleave', restore)
      }
    })

    return () => media.revert()
  }, [speed])

  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden border-y border-white/10 bg-void py-3.5 sm:py-4 ${className}`}
    >
      <div ref={trackRef} className="flex w-max items-center">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {items.map((item) => (
              <span key={item} className="flex items-center">
                <span
                  className={`whitespace-nowrap px-4 font-mono uppercase tracking-[0.2em] text-smoke sm:px-6 ${
                    large ? 'text-[11px] sm:text-[13px]' : 'text-[9px] sm:text-[10px]'
                  }`}
                >
                  {item}
                </span>
                <StarMark className="h-2 w-2 shrink-0 text-lime" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
