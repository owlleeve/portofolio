import { useLayoutEffect, useRef, useState } from 'react'
import { ArrowUpRight, Volume2, VolumeX } from 'lucide-react'
import { site } from '../../data'
import { gsap } from '../../lib/gsap'
import { StarMark } from './StarMark'

interface IntroProps {
  onEnter: (withSound: boolean) => void
  onExitComplete: () => void
}

export function Intro({ onEnter, onExitComplete }: IntroProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const leavingRef = useRef(false)
  const [leaving, setLeaving] = useState(false)

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return

    const media = gsap.matchMedia()

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const timeline = gsap.timeline({ defaults: { ease: 'expo.out' } })

      timeline
        .from('[data-intro-orb]', {
          scale: 0.7,
          autoAlpha: 0,
          duration: 1.4,
          ease: 'power3.out',
        })
        .from(
          '[data-intro-line]',
          { yPercent: 115, duration: 1.25, stagger: 0.1 },
          0.15,
        )
        .from(
          '[data-intro-fade]',
          { y: 18, autoAlpha: 0, duration: 0.9, stagger: 0.08 },
          0.5,
        )
        .from(
          '[data-intro-choice]',
          { y: 22, autoAlpha: 0, duration: 0.8, stagger: 0.08 },
          0.65,
        )
    })

    return () => media.revert()
  }, [])

  const enter = (withSound: boolean) => {
    if (leavingRef.current) return
    leavingRef.current = true
    setLeaving(true)
    onEnter(withSound)

    const media = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (media) {
      onExitComplete()
      return
    }

    gsap
      .timeline({ onComplete: onExitComplete })
      .to(contentRef.current, {
        y: -28,
        autoAlpha: 0,
        duration: 0.55,
        ease: 'power3.in',
      })
      .to(
        rootRef.current,
        { autoAlpha: 0, duration: 0.7, ease: 'power2.inOut' },
        0.12,
      )
  }

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[120] flex overflow-hidden bg-void"
      role="dialog"
      aria-modal="true"
      aria-label="Enter the portfolio"
      aria-busy={leaving}
    >
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[70vw] w-[70vw] max-h-[900px] max-w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(196,243,106,0.09)_0%,rgba(196,243,106,0.02)_42%,transparent_70%)]"
      />

      <div ref={contentRef} className="relative z-10 flex w-full flex-col">
        <div className="shell flex items-center justify-between gap-4 py-5 sm:py-6">
          <span data-intro-fade className="flex items-center gap-2.5 font-mono text-[9px] uppercase tracking-[0.24em] text-smoke sm:text-[10px]">
            <StarMark className="h-2.5 w-2.5 text-lime" />
            Portfolio / 2026
          </span>
          <span data-intro-fade className="font-mono text-[9px] uppercase tracking-[0.22em] text-dim sm:text-[10px]">
            Semarang, Indonesia
          </span>
        </div>

        <div className="shell flex flex-1 flex-col items-center justify-center pb-10 pt-6 text-center">
          <div data-intro-orb className="relative mb-8 h-28 w-28 sm:mb-10 sm:h-36 sm:w-36">
            <span className="absolute inset-0 rounded-full border border-white/10" />
            <span className="absolute inset-[14%] rounded-full border border-dashed border-white/15" />
            <span className="absolute inset-[30%] rounded-full bg-lime shadow-[0_0_70px_rgba(196,243,106,0.45)]" />
            <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-lime shadow-[0_0_12px_rgba(196,243,106,0.9)]" />
            <span className="absolute inset-[20%] animate-[spin_18s_linear_infinite] rounded-full border border-dashed border-lime/30" />
            <span className="absolute inset-0 grid place-items-center">
              <StarMark className="h-7 w-7 text-void sm:h-9 sm:w-9" />
            </span>
          </div>

          <p data-intro-fade className="mb-4 font-mono text-[9px] uppercase tracking-[0.3em] text-lime sm:text-[10px]">
            An interactive portfolio
          </p>

          <h1 className="w-full max-w-[1250px] text-[clamp(2.5rem,9.5vw,8.5rem)] font-medium uppercase leading-[0.83] tracking-[-0.055em]">
            <span className="sr-only">Olivia Oktaviani</span>
            <span aria-hidden="true" className="block">
              <span className="block overflow-hidden pb-[0.06em]">
                <span data-intro-line className="block">
                  Olivia
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.06em]">
                <span data-intro-line className="text-outline block">
                  Oktaviani
                </span>
              </span>
            </span>
          </h1>

          <p data-intro-fade className="mt-5 max-w-md text-[12px] uppercase tracking-[0.16em] text-smoke sm:text-[13px]">
            {site.role}
          </p>

          <div className="mt-9 flex w-full max-w-xl flex-col gap-3 sm:mt-11 sm:flex-row sm:justify-center">
            <button
              data-intro-choice
              type="button"
              onClick={() => enter(true)}
              className="group flex items-center justify-between gap-5 border border-lime/35 bg-lime/[0.06] px-5 py-4 text-left transition-colors duration-300 hover:bg-lime hover:text-void sm:min-w-[240px]"
            >
              <span className="flex items-center gap-3">
                <Volume2 className="h-4 w-4 text-lime transition-colors group-hover:text-void" aria-hidden="true" />
                <span className="font-mono text-[10px] uppercase tracking-[0.18em]">
                  Enter with sound
                </span>
              </span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </button>

            <button
              data-intro-choice
              type="button"
              onClick={() => enter(false)}
              className="group flex items-center justify-between gap-5 border border-white/12 px-5 py-4 text-left text-smoke transition-colors duration-300 hover:border-white/35 hover:text-chalk sm:min-w-[240px]"
            >
              <span className="flex items-center gap-3">
                <VolumeX className="h-4 w-4" aria-hidden="true" />
                <span className="font-mono text-[10px] uppercase tracking-[0.18em]">
                  Enter without sound
                </span>
              </span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </button>
          </div>

          <p data-intro-fade className="mt-5 font-mono text-[8.5px] uppercase tracking-[0.18em] text-dim">
            Sound is off by default and can be changed at any time
          </p>
        </div>

        <div className="shell flex items-center justify-between gap-4 border-t border-white/10 py-4 font-mono text-[8.5px] uppercase tracking-[0.18em] text-dim sm:py-5">
          <span data-intro-fade>Informatics student &amp; software developer</span>
          <span data-intro-fade className="hidden sm:inline">
            Works / About / Contact
          </span>
          <span data-intro-fade className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-lime" />
            Open to opportunities
          </span>
        </div>
      </div>
    </div>
  )
}
