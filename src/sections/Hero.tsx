import { useLayoutEffect, useRef } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { projects, site } from '../data'
import { gsap } from '../lib/gsap'
import { scrollToSection } from '../lib/smoothScroll'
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
    })

    return () => media.revert()
  }, [])

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative overflow-hidden bg-cream pb-16 pt-28 sm:pb-24 sm:pt-32 lg:pb-28 lg:pt-36"
    >
      {/* Subtle star-chart dot field fading out downward */}
      <div
        aria-hidden="true"
        className="observatory-dots pointer-events-none absolute inset-x-0 top-0 h-[460px] [mask-image:linear-gradient(to_bottom,black_30%,transparent_100%)]"
      />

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

            <h1
              data-hero-stagger
              className="mt-4 font-display text-[clamp(2.9rem,7vw,4.7rem)] font-semibold leading-[1.01] tracking-[-0.03em] text-plum"
            >
              Olivia
              <br />
              Oktaviani
            </h1>

            <p
              data-hero-stagger
              className="mt-4 text-base font-semibold text-plum sm:text-lg"
            >
              {site.role}
            </p>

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
                className="btn-plum px-6 py-3.5 text-sm sm:px-7 sm:text-[15px]"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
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
              <span>{site.location}</span>
              <span aria-hidden="true">·</span>
              <span>{projects.length} Selected Projects</span>
            </div>
          </div>

          {/* Right column: Arched Celestial Observatory Window grounding the Hero Owl */}
          <div
            data-hero-stage
            className="mx-auto w-full max-w-[400px] sm:max-w-[440px] lg:col-span-6 lg:max-w-[470px]"
          >
            <div className="celestial-window relative overflow-hidden rounded-t-[13rem] rounded-b-[2rem] px-6 pb-6 pt-12 sm:px-9 sm:pb-7 sm:pt-14">
              {/* Astronomical orbital rings drawn inside the window behind the owl */}
              <svg
                viewBox="0 0 440 380"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-80"
              >
                <circle
                  cx="220"
                  cy="190"
                  r="152"
                  stroke="#C8B6F0"
                  strokeWidth="1.25"
                  strokeDasharray="4 6"
                />
                <ellipse
                  cx="220"
                  cy="225"
                  rx="185"
                  ry="68"
                  transform="rotate(-12 220 225)"
                  stroke="#F5B8C8"
                  strokeWidth="1.25"
                  opacity="0.7"
                />
                <circle cx="96" cy="96" r="4" fill="#FFE59A" />
                <circle cx="348" cy="118" r="3" fill="#F5B8C8" />
                <circle cx="332" cy="76" r="2" fill="#C8B6F0" />
              </svg>

              {/* Soft ambient warm backlight behind mascot */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[48%] h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cream-soft/90 blur-2xl"
              />

              {/* Grounded Cosmic Owl illustration */}
              <div className="relative z-10 mx-auto flex flex-col items-center pt-4">
                <img
                  src="/illustrations/owl-hero.png"
                  alt="owlleeve cosmic owl mascot typing on a pastel lavender laptop with a pink orbital ring"
                  className="animate-float-gentle relative z-10 w-[86%] max-w-[340px] object-contain select-none"
                  loading="eager"
                />
                {/* Soft grounded contact shadow integrating owl onto the window floor */}
                <div
                  aria-hidden="true"
                  className="owl-ground-shadow -mt-4 h-7 w-[72%] rounded-full"
                />
              </div>

              {/* Quiet observatory plate caption */}
              <div className="relative z-10 mt-5 flex items-center justify-between border-t border-plum/10 pt-3.5 font-mono text-[10.5px] tracking-[0.06em] text-plum-muted">
                <span>FIG. 01 · OWLLEEVE AT DESK</span>
                <span>07°S · 110°E</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
