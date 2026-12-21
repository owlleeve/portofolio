import { useEffect, useLayoutEffect, useRef } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { site } from '../data'
import { useLocalTime } from '../hooks/useLocalTime'
import { useReducedMotion } from '../hooks/useMediaQuery'
import { gsap } from '../lib/gsap'
import { scrollToSection } from '../lib/smoothScroll'
import { Marquee } from '../components/ui/Marquee'
import { StarMark } from '../components/ui/StarMark'

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const orbRef = useRef<HTMLDivElement>(null)
  const time = useLocalTime()
  const reducedMotion = useReducedMotion()

  useLayoutEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const media = gsap.matchMedia()

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const timeline = gsap.timeline({ defaults: { ease: 'expo.out' } })

      timeline
        .from('[data-hero-orb]', {
          scale: 0.82,
          autoAlpha: 0,
          duration: 1.7,
          ease: 'power3.out',
        })
        .from(
          '[data-hero-line]',
          { yPercent: 118, duration: 1.35 },
          0.08,
        )
        .from(
          '[data-hero-fade]',
          { y: 20, autoAlpha: 0, duration: 0.9, stagger: 0.075 },
          0.42,
        )

      gsap.to('[data-hero-orb]', {
        yPercent: 16,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.8,
        },
      })

      gsap.to('[data-hero-name]', {
        yPercent: -7,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      })
    })

    return () => media.revert()
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    const orb = orbRef.current
    if (!section || !orb || reducedMotion) return

    const xTo = gsap.quickTo(orb, 'x', { duration: 1.1, ease: 'power3.out' })
    const yTo = gsap.quickTo(orb, 'y', { duration: 1.1, ease: 'power3.out' })

    const onMove = (event: PointerEvent) => {
      const rect = section.getBoundingClientRect()
      xTo((event.clientX - rect.width / 2) * 0.035)
      yTo((event.clientY - rect.height / 2) * 0.035)
    }

    const onLeave = () => {
      xTo(0)
      yTo(0)
    }

    section.addEventListener('pointermove', onMove)
    section.addEventListener('pointerleave', onLeave)

    return () => {
      section.removeEventListener('pointermove', onMove)
      section.removeEventListener('pointerleave', onLeave)
      gsap.killTweensOf(orb)
    }
  }, [reducedMotion])

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] flex-col overflow-hidden pt-24 sm:pt-28"
    >
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_45%,rgba(196,243,106,0.08)_0%,rgba(196,243,106,0.015)_38%,transparent_68%)]"
      />

      <div className="shell relative z-10 flex flex-1 flex-col">
        <div
          data-hero-fade
          className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-white/10 pb-3 font-mono text-[8.5px] uppercase tracking-[0.22em] text-dim sm:text-[9.5px]"
        >
          <span className="flex items-center gap-2.5">
            <StarMark className="h-2.5 w-2.5 text-lime" />
            Portfolio / 2026
          </span>
          <span className="hidden md:inline">
            Semarang, Indonesia — 06.97°S / 110.42°E
          </span>
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-lime" />
            Open to opportunities
          </span>
        </div>

        <div className="relative flex flex-1 flex-col justify-center py-10 sm:py-14">
          <div
            ref={orbRef}
            data-hero-orb
            aria-hidden="true"
            className="pointer-events-none absolute -right-[16vw] top-1/2 h-[78vw] w-[78vw] -translate-y-1/2 sm:-right-[8vw] sm:h-[58vw] sm:w-[58vw] md:right-[1vw] md:h-[44vw] md:w-[44vw] md:max-h-[640px] md:max-w-[640px]"
          >
            <span className="absolute inset-0 rounded-full border border-white/[0.07]" />
            <span className="absolute inset-[11%] rounded-full border border-dashed border-lime/20 motion-safe:animate-[spin_38s_linear_infinite]" />
            <span className="absolute inset-[27%] rounded-full border border-white/[0.09]" />
            <span className="absolute inset-[38%] rounded-full border border-dashed border-white/[0.08] motion-safe:animate-[spin_26s_linear_infinite_reverse]" />
            <span className="absolute inset-[44%] rounded-full bg-lime/[0.07] blur-2xl" />
            <span className="absolute inset-[47%] rounded-full bg-lime shadow-[0_0_90px_rgba(196,243,106,0.5)]" />
            <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime shadow-[0_0_18px_rgba(196,243,106,0.8)]" />
            <span className="absolute bottom-[11%] right-[11%] h-1.5 w-1.5 rounded-full bg-chalk/50" />
            <span className="absolute inset-0 grid place-items-center">
              <StarMark className="h-8 w-8 text-void sm:h-10 sm:w-10" />
            </span>
          </div>

          <div className="relative">
            <div data-hero-fade className="mb-5 flex items-center gap-3 font-mono text-[8.5px] uppercase tracking-[0.24em] text-lime sm:mb-7 sm:text-[9.5px]">
              <span className="h-px w-8 bg-lime" />
              Identity / 01
            </div>

            <h1
              id="hero-title"
              data-hero-name
              className="text-[clamp(2.6rem,10.5vw,8.4rem)] font-medium uppercase leading-[0.85] tracking-[-0.06em] text-chalk"
            >
              <span className="sr-only">Olivia Oktaviani</span>
              <span aria-hidden="true" className="block">
                <span className="block overflow-hidden pb-[0.08em]">
                  <span data-hero-line className="block">
                    Olivia
                  </span>
                </span>
                <span className="block overflow-hidden pb-[0.08em]">
                  <span data-hero-line className="block sm:inline">
                    <span className="text-outline">Oktaviani</span>
                    <StarMark className="ml-2 inline-block h-[0.16em] w-[0.16em] translate-y-[-0.55em] text-lime sm:hidden" />
                  </span>
                  <StarMark className="ml-2 hidden h-[0.16em] w-[0.16em] translate-y-[-0.55em] text-lime sm:ml-4 sm:inline-block" />
                </span>
              </span>
            </h1>

            <div
              data-hero-fade
              className="mt-7 grid gap-5 border-t border-white/12 pt-5 sm:mt-9 sm:grid-cols-12 sm:items-start sm:gap-6"
            >
              <p className="max-w-md text-[14px] leading-relaxed text-smoke sm:text-[15px] sm:col-span-5">
                {site.heroDescription}
              </p>

              <div className="flex flex-col gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-dim sm:col-span-3 sm:col-start-7">
                <span className="flex items-center justify-between gap-4 border-b border-white/[0.07] pb-1.5 sm:block sm:border-0 sm:pb-0">
                  <span className="text-white/25">Role</span>
                  <span className="text-right text-smoke sm:mt-1.5 sm:block sm:text-left">{site.role}</span>
                </span>
                <span className="flex items-center justify-between gap-4 sm:block">
                  <span className="text-white/25">Based in</span>
                  <span className="text-smoke sm:mt-1.5 sm:block">{site.location}</span>
                </span>
              </div>

              <div className="sm:col-span-2 sm:col-start-11 sm:text-right">
                <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-dim">
                  {time} / WIB
                </span>
                <button
                  type="button"
                  onClick={() => scrollToSection('works')}
                  className="group mt-2 inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-chalk transition-colors hover:text-lime sm:mt-3"
                >
                  Works
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div
          data-hero-fade
          className="flex items-center justify-between gap-4 border-t border-white/10 py-4 font-mono text-[8.5px] uppercase tracking-[0.18em] text-dim sm:py-5"
        >
          <button
            type="button"
            onClick={() => scrollToSection('works')}
            className="group flex items-center gap-3 transition-colors hover:text-chalk"
          >
            <span className="grid h-8 w-8 place-items-center rounded-full border border-white/15 transition-colors group-hover:border-lime/60 group-hover:text-lime">
              <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true" />
            </span>
            Scroll to explore
          </button>

          <span className="hidden items-center gap-2 sm:flex">
            <StarMark className="h-2 w-2 text-lime" />
            Informatics / UNDIP
          </span>

          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-lime" />
            Semarang, ID
          </span>
        </div>
      </div>

      <Marquee
        items={[
          'Informatics student',
          'Software developer',
          'Web & application',
          'System integration',
          'Semarang, Indonesia',
          'Open to opportunities',
        ]}
        className="relative z-10"
        speed={34}
      />
    </section>
  )
}
