import { useEffect, useLayoutEffect, useRef } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { projects, site } from '../data'
import { useReducedMotion } from '../hooks/useMediaQuery'
import { gsap } from '../lib/gsap'
import { scrollToSection } from '../lib/smoothScroll'
import { InteractiveOwl } from '../components/ui/InteractiveOwl'
import {
  DoodleSparkBurst,
  HandDrawnUnderline,
  MiniCodeWindow,
  StickerTag,
} from '../components/ui/EditorialDecor'
import { PastelPlanet } from '../components/ui/SpaceDecor'
import { StarMark } from '../components/ui/StarMark'

const HERO_OWL_MESSAGES = [
  'Welcome to my observatory ✦',
  'Currently coding in Semarang!',
  'Scroll down to explore the orbit',
]

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const owlLayerRef = useRef<HTMLDivElement>(null)
  const orbitLayerRef = useRef<HTMLDivElement>(null)
  const starsLayerRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()

  // Entrance & scroll parallax
  useLayoutEffect(() => {
    const root = sectionRef.current
    if (!root) return

    const media = gsap.matchMedia()

    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        '[data-hero-stagger]',
        { y: 16, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.7,
          stagger: 0.07,
          ease: 'power2.out',
          clearProps: 'transform,opacity,visibility',
        },
      )

      gsap.fromTo(
        '[data-hero-stage]',
        { y: 14, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.85,
          delay: 0.1,
          ease: 'power2.out',
          clearProps: 'transform,opacity,visibility',
        },
      )

      // Gentle scroll depth parallax on the observatory window
      if (stageRef.current) {
        gsap.to(stageRef.current, {
          y: -28,
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
        })
      }

      if (starsLayerRef.current) {
        gsap.to(starsLayerRef.current, {
          y: -46,
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: 'bottom top',
            scrub: 1,
          },
        })
      }
    })

    return () => media.revert()
  }, [])

  // Smooth pointer-reactive parallax on desktop
  useEffect(() => {
    if (reducedMotion) return
    const section = sectionRef.current
    const owlLayer = owlLayerRef.current
    const orbitLayer = orbitLayerRef.current
    if (!section || !owlLayer || !orbitLayer) return

    const finePointer = window.matchMedia('(pointer: fine)').matches
    if (!finePointer) return

    const owlX = gsap.quickTo(owlLayer, 'x', { duration: 0.65, ease: 'power3.out' })
    const owlY = gsap.quickTo(owlLayer, 'y', { duration: 0.65, ease: 'power3.out' })
    const owlRot = gsap.quickTo(owlLayer, 'rotation', { duration: 0.7, ease: 'power3.out' })
    const orbitX = gsap.quickTo(orbitLayer, 'x', { duration: 0.9, ease: 'power3.out' })
    const orbitY = gsap.quickTo(orbitLayer, 'y', { duration: 0.9, ease: 'power3.out' })

    const onMove = (event: PointerEvent) => {
      const rect = section.getBoundingClientRect()
      const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2
      const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2
      owlX(nx * 12)
      owlY(ny * 9)
      owlRot(nx * 2.2)
      orbitX(-nx * 10)
      orbitY(-ny * 8)
    }

    const onLeave = () => {
      owlX(0)
      owlY(0)
      owlRot(0)
      orbitX(0)
      orbitY(0)
    }

    section.addEventListener('pointermove', onMove, { passive: true })
    section.addEventListener('pointerleave', onLeave)

    return () => {
      section.removeEventListener('pointermove', onMove)
      section.removeEventListener('pointerleave', onLeave)
    }
  }, [reducedMotion])

  return (
    <section
      id="top"
      ref={sectionRef}
      className="bg-atmo-hero relative overflow-hidden pb-12 pt-24 sm:pb-16 sm:pt-28 lg:pb-20 lg:pt-32"
    >
      {/* Subtle star-chart dot field with ambient stars */}
      <div
        aria-hidden="true"
        className="observatory-dots pointer-events-none absolute inset-x-0 top-0 h-[480px] [mask-image:linear-gradient(to_bottom,black_30%,transparent_100%)]"
      />

      {/* Organic pastel cloud silhouette bottom-left for depth */}
      <svg
        viewBox="0 0 420 180"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 -left-16 w-[320px] opacity-65 sm:w-[420px]"
      >
        <path
          d="M 10 175 C 10 120, 62 86, 118 102 C 142 54, 214 44, 252 86 C 288 64, 356 76, 376 124 C 402 126, 418 148, 418 175 Z"
          fill="#F2ECFC"
        />
      </svg>

      {/* Ambient parallax stars layer */}
      <div
        ref={starsLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mx-auto max-w-[1360px]"
      >
        <StarMark className="animate-star-pulse absolute left-[7%] top-32 h-3.5 w-3.5 text-butter" />
        <StarMark className="animate-star-pulse-alt absolute left-[46%] top-28 h-3 w-3 text-pink" />
        <StarMark className="animate-star-pulse absolute right-[6%] top-44 h-4 w-4 text-lavender" />
      </div>

      <div className="shell relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left column: personal portfolio typography */}
          <div className="lg:col-span-6">
            <p
              data-hero-stagger
              className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-plum-muted"
            >
              <StarMark className="h-3 w-3 text-pink" />
              <span>Personal Portfolio · owlleeve</span>
            </p>

            <div data-hero-stagger className="relative mt-4 inline-block">
              <h1 className="font-display text-[clamp(2.9rem,7vw,4.7rem)] font-semibold leading-[1.01] tracking-[-0.03em] text-plum">
                Olivia
                <br />
                <span className="relative inline-block">
                  Oktaviani
                  <HandDrawnUnderline className="mt-1 w-full max-w-[230px] text-pink" />
                </span>
              </h1>
              <DoodleSparkBurst className="pointer-events-none absolute -right-9 -top-3 hidden h-8 w-8 text-butter sm:block" />
            </div>

            <div
              data-hero-stagger
              className="mt-3 flex flex-wrap items-center gap-2.5"
            >
              <p className="text-base font-semibold text-plum sm:text-lg">
                {site.role}
              </p>
              <StickerTag tilt="rotate-2" className="bg-lavender-soft text-plum">
                <StarMark className="h-2.5 w-2.5 text-violet" />
                Semarang, ID
              </StickerTag>
            </div>

            <p
              data-hero-stagger
              className="mt-3.5 max-w-[45ch] text-[15.5px] leading-[1.75] text-plum-soft sm:text-base"
            >
              {site.heroDescription}
            </p>

            {/* Primary & editorial secondary actions */}
            <div
              data-hero-stagger
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={() => scrollToSection('works')}
                className="btn-plum group px-6 py-3.5 text-sm sm:px-7 sm:text-[15px]"
              >
                <span>Explore My Work</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>

              <a
                href={site.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 border-b border-plum/25 pb-1 text-sm font-semibold text-plum transition-colors hover:border-plum"
              >
                <span>GitHub</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>

            {/* Quiet portfolio metadata bar */}
            <div
              data-hero-stagger
              className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-plum/10 pt-5 text-xs font-medium text-plum-muted"
            >
              <span className="inline-flex items-center gap-2 text-plum-soft">
                <span className="h-2 w-2 rounded-full bg-mint" aria-hidden="true" />
                {site.availability}
              </span>
              <span aria-hidden="true">·</span>
              <span>{site.educationPeriod}</span>
              <span aria-hidden="true">·</span>
              <span>{projects.length} Featured Team Projects</span>
            </div>
          </div>

          {/* Right column: Interactive Arched Celestial Observatory Window with overlapping UI accents */}
          <div
            ref={stageRef}
            data-hero-stage
            className="relative mx-auto w-full max-w-[400px] sm:max-w-[440px] lg:col-span-6 lg:max-w-[475px]"
          >
            {/* Overlapping Mini Code Window breaking top-left frame edge */}
            <MiniCodeWindow
              filename="owlleeve.tsx"
              lines={[
                { key: 'focus', value: "'full-stack & QA'" },
                { key: 'stack', value: "['React', 'Next.js', 'TS']", tone: 'font-semibold text-plum-soft' },
              ]}
              className="absolute -left-4 top-6 z-30 hidden -rotate-3 sm:block lg:-left-8"
            />

            {/* Overlapping Floating Tech Tag Cluster bottom-right */}
            <div className="absolute -right-2 bottom-12 z-30 hidden flex-col items-end gap-1.5 sm:flex lg:-right-5">
              <StickerTag tilt="rotate-2" className="bg-butter-soft text-plum">
                <span className="h-1.5 w-1.5 rounded-full bg-mint" />
                {site.availability}
              </StickerTag>
              <div className="flex gap-1.5">
                <span className="rounded-full border border-plum/12 bg-cream-soft/95 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-plum shadow-xs">
                  React
                </span>
                <span className="rounded-full border border-plum/12 bg-pink-soft/95 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-plum shadow-xs">
                  Expo
                </span>
                <span className="rounded-full border border-plum/12 bg-mint-soft/95 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-plum shadow-xs">
                  Firebase
                </span>
              </div>
            </div>

            <div className="celestial-window relative overflow-hidden rounded-t-[13rem] rounded-b-[2rem] px-6 pb-6 pt-14 sm:px-9 sm:pb-7 sm:pt-16">
              {/* Pointer-reactive orbital layer with rotating mini planets */}
              <div
                ref={orbitLayerRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
              >
                {/* Outer slow rotating orbit with tiny butter planet */}
                <div className="animate-orbit-slow absolute left-1/2 top-[46%] h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-lavender/75 sm:h-[330px] sm:w-[330px]">
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <PastelPlanet palette="butter" className="h-7 w-7" craters={false} />
                  </div>
                </div>

                {/* Inner counter-rotating orbit with tiny mint ringed planet */}
                <div className="animate-orbit-reverse absolute left-1/2 top-[46%] h-[225px] w-[225px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-pink/55 sm:h-[250px] sm:w-[250px]">
                  <div className="absolute -bottom-3.5 left-1/2 -translate-x-1/2">
                    <PastelPlanet palette="mint" ring ringTilt={-20} className="h-7 w-7" craters={false} />
                  </div>
                </div>

                <StarMark className="animate-star-pulse absolute left-11 top-20 h-3.5 w-3.5 text-butter" />
                <StarMark className="animate-star-pulse-alt absolute right-12 top-24 h-3 w-3 text-pink" />
              </div>

              {/* Warm ambient backlight behind mascot */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[48%] h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cream-soft/90 blur-2xl"
              />

              {/* Pointer-reactive Interactive Hero Cosmic Owl (single focal mascot) */}
              <div ref={owlLayerRef} className="relative z-10 mx-auto pt-4">
                <InteractiveOwl
                  src="/illustrations/owl-hero.png"
                  alt="owlleeve cosmic owl mascot typing on a pastel lavender laptop with a pink orbital ring"
                  messages={HERO_OWL_MESSAGES}
                  idle="float"
                  imgClassName="w-[84%] max-w-[330px] object-contain select-none"
                  shadowClassName="owl-ground-shadow -mt-3 h-7 w-[70%] rounded-full"
                />
              </div>

              {/* Observatory plate caption */}
              <div className="relative z-10 mt-5 flex items-center justify-between border-t border-plum/10 pt-3.5 font-mono text-[10.5px] tracking-[0.06em] text-plum-muted">
                <span>FIG. 01 · OWLLEEVE AT DESK</span>
                <span>HOVER OR CLICK OWL ✦</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
