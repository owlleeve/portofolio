import { useLayoutEffect, useRef } from 'react'
import { ArrowRight, MapPin } from 'lucide-react'
import { site } from '../data'
import { gsap } from '../lib/gsap'
import { scrollToSection } from '../lib/smoothScroll'
import { CloudDivider, PastelPlanet } from '../components/ui/SpaceDecor'
import { StarMark } from '../components/ui/StarMark'

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const root = sectionRef.current
    if (!root) return

    const media = gsap.matchMedia()

    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        '[data-hero-stagger]',
        { y: 22, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.85,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity,visibility',
        },
      )

      gsap.fromTo(
        '[data-hero-art]',
        { scale: 0.94, autoAlpha: 0 },
        {
          scale: 1,
          autoAlpha: 1,
          duration: 1,
          delay: 0.15,
          ease: 'power3.out',
          clearProps: 'transform,opacity,visibility',
        },
      )
    })

    return () => media.revert()
  }, [])

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative overflow-hidden bg-cream pt-24 sm:pt-28 lg:pt-32"
    >
      {/* Dreamy pastel nebula glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-12 h-72 w-72 rounded-full bg-butter/40 blur-3xl sm:h-96 sm:w-96"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-8 h-80 w-80 rounded-full bg-lavender/45 blur-3xl sm:h-[28rem] sm:w-[28rem]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 left-1/3 h-64 w-80 rounded-full bg-pink/35 blur-3xl"
      />

      <div className="shell relative z-10 pb-12 sm:pb-16 lg:pb-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left column: personal intro */}
          <div className="relative z-10 lg:col-span-6">
            <div data-hero-stagger className="inline-flex items-center gap-2 rounded-full border border-butter bg-butter-soft px-4 py-1.5 shadow-sm">
              <StarMark className="h-3.5 w-3.5 text-peach" />
              <span className="font-display text-sm font-semibold text-plum">
                Hi, I&apos;m
              </span>
            </div>

            <h1
              data-hero-stagger
              className="mt-4 font-display text-[clamp(2.9rem,8vw,4.9rem)] font-bold leading-[0.98] tracking-[-0.03em] text-plum"
            >
              Olivia
              <br />
              Oktaviani
            </h1>

            <p
              data-hero-stagger
              className="mt-4 inline-flex flex-wrap items-center gap-2 text-lg font-extrabold text-plum sm:text-xl"
            >
              <span>{site.role}</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-mint-soft px-3 py-0.5 text-xs font-bold text-plum-soft">
                <MapPin className="h-3 w-3 text-plum/70" aria-hidden="true" />
                Semarang, ID
              </span>
            </p>

            <p
              data-hero-stagger
              className="mt-4 max-w-[44ch] text-base leading-relaxed text-plum-soft sm:text-[17px]"
            >
              {site.heroDescription}
            </p>

            <div
              data-hero-stagger
              className="mt-7 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={() => scrollToSection('works')}
                className="btn-plum px-6 py-3.5 text-[15px] sm:px-7"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('about')}
                className="btn-lavender px-5 py-3.5 text-[15px]"
              >
                <span>About Me</span>
              </button>
            </div>

            <div
              data-hero-stagger
              className="mt-7 inline-flex items-center gap-2 rounded-full border border-plum/10 bg-cream-soft/90 px-4 py-2 text-xs font-bold text-plum-soft shadow-sm"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-mint ring-2 ring-mint/30" />
              </span>
              <span>{site.availability}</span>
            </div>
          </div>

          {/* Right column: Olivia character + pastel orbit stage */}
          <div
            data-hero-art
            className="relative mx-auto w-full max-w-[430px] sm:max-w-[500px] lg:col-span-6 lg:max-w-none"
          >
            {/* Large decorative tilted orbit behind character */}
            <svg
              viewBox="0 0 560 440"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 h-[calc(100%+2rem)] w-[calc(100%+2rem)]"
            >
              <ellipse
                cx="285"
                cy="225"
                rx="252"
                ry="118"
                transform="rotate(-14 285 225)"
                stroke="#C8B6F0"
                strokeWidth="2.5"
                strokeDasharray="7 8"
                opacity="0.72"
              />
              <ellipse
                cx="285"
                cy="225"
                rx="212"
                ry="92"
                transform="rotate(9 285 225)"
                stroke="#F5B8C8"
                strokeWidth="2"
                opacity="0.52"
              />
            </svg>

            {/* Floating mini planets around the orbit */}
            <div className="animate-float-slow pointer-events-none absolute -left-2 top-6 z-20 sm:left-2 sm:top-10">
              <PastelPlanet palette="lavender" ring ringTilt={-20} className="h-12 w-12 sm:h-16 sm:w-16" />
            </div>

            <div className="animate-float-delayed pointer-events-none absolute right-2 top-2 z-20 sm:right-6 sm:top-4">
              <PastelPlanet palette="butter" className="h-11 w-11 sm:h-14 sm:w-14" />
            </div>

            <div className="animate-float-gentle pointer-events-none absolute bottom-10 -left-1 z-20 sm:bottom-12 sm:left-4">
              <PastelPlanet palette="peach" className="h-9 w-9 sm:h-11 sm:w-11" />
            </div>

            <div className="animate-float-slow pointer-events-none absolute bottom-16 right-0 z-20 sm:right-2">
              <PastelPlanet palette="mint" ring ringTilt={16} className="h-10 w-10 sm:h-12 sm:w-12" />
            </div>

            {/* Twinkling stars */}
            <StarMark className="animate-twinkle pointer-events-none absolute left-14 top-2 z-20 h-5 w-5 text-butter" />
            <StarMark className="animate-twinkle-delayed pointer-events-none absolute right-14 bottom-6 z-20 h-4 w-4 text-pink" />
            <StarMark className="animate-twinkle pointer-events-none absolute right-1/3 top-0 z-20 h-3.5 w-3.5 text-lavender" />

            {/* Main character illustration */}
            <div className="animate-float-gentle relative z-10 mx-auto aspect-square w-full max-w-[460px]">
              <img
                src="/illustrations/hero-olivia.jpg"
                alt="Illustration of Olivia Oktaviani working on her lavender laptop with a sleeping cat surrounded by pastel planets"
                className="illustration-blend h-full w-full object-contain select-none"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </div>

      <CloudDivider />
    </section>
  )
}
