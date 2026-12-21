import { useLayoutEffect, useRef } from 'react'
import { gsap } from '../../lib/gsap'
import { StarMark } from './StarMark'

interface SectionHeadingProps {
  index: string
  title: string
  meta: string
  id?: string
  large?: boolean
  right?: string
}

export function SectionHeading({
  index,
  title,
  meta,
  id,
  large = false,
  right = 'Olivia Oktaviani',
}: SectionHeadingProps) {
  const titleRef = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    const element = titleRef.current
    if (!element) return

    const media = gsap.matchMedia()

    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        element,
        { yPercent: 108 },
        {
          yPercent: 0,
          duration: 1.3,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 94%',
            once: true,
          },
        },
      )
    })

    return () => media.revert()
  }, [])

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-white/12 pt-4 font-mono text-[9px] uppercase tracking-[0.24em] text-dim sm:text-[10px]">
        <span className="flex items-center gap-3">
          <span className="text-lime">({index})</span>
          <span>{meta}</span>
        </span>
        <span className="hidden items-center gap-2.5 sm:flex">
          {right}
          <StarMark className="h-2.5 w-2.5 text-lime" />
        </span>
      </div>

      <h2
        id={id}
        className="mt-5 overflow-hidden pb-[0.08em] sm:mt-7"
      >
        <span
          ref={titleRef}
          className={`block font-medium uppercase leading-[0.84] tracking-[-0.05em] text-chalk ${
            large
              ? 'text-[clamp(3.2rem,10vw,10rem)]'
              : 'text-[clamp(2.7rem,8.4vw,8rem)]'
          }`}
        >
          {title}
        </span>
      </h2>
    </div>
  )
}
