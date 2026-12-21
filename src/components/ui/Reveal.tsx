import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { gsap } from '../../lib/gsap'

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  distance?: number
}

export function Reveal({
  children,
  className,
  delay = 0,
  distance = 26,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const element = ref.current
    if (!element) return

    const media = gsap.matchMedia()

    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        element,
        { y: distance, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 1,
          ease: 'power3.out',
          delay,
          scrollTrigger: {
            trigger: element,
            start: 'top 92%',
            once: true,
          },
        },
      )
    })

    return () => media.revert()
  }, [delay, distance])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
