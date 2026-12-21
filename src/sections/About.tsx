import { GraduationCap, MapPin, Sparkles } from 'lucide-react'
import { site } from '../data'
import { Reveal } from '../components/ui/Reveal'
import { PastelPlanet } from '../components/ui/SpaceDecor'
import { StarMark } from '../components/ui/StarMark'

const FOCUS_STYLES = [
  'bg-lavender-soft/80 border-lavender/50',
  'bg-pink-soft/80 border-pink/50',
  'bg-mint-soft/80 border-mint/60',
]

export function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-cream py-16 sm:py-24 lg:py-28"
    >
      {/* Soft pastel backdrop glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/4 h-80 w-80 rounded-full bg-lavender/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-12 h-72 w-72 rounded-full bg-peach/25 blur-3xl"
      />

      <div className="shell relative z-10">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial story column */}
          <div className="lg:col-span-7">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full bg-pink-soft px-3.5 py-1 text-xs font-bold text-plum">
                <StarMark className="h-3 w-3 text-pink" />
                <span>About Me</span>
              </div>

              <h2 className="mt-3 font-display text-[clamp(2.25rem,5vw,3.4rem)] font-bold leading-[1.06] tracking-[-0.025em] text-plum">
                A little story about me!
              </h2>

              <p className="mt-5 max-w-[56ch] text-base leading-[1.75] text-plum-soft sm:text-[17px]">
                {site.about}
              </p>

              <p className="mt-4 max-w-[50ch] font-display text-lg font-medium text-plum sm:text-xl">
                “{site.aboutStatement}”
              </p>
            </Reveal>

            {/* Quick editorial info pills matching reference */}
            <Reveal delay={0.1}>
              <div className="mt-7 grid gap-3 sm:grid-cols-3">
                <div className="pastel-surface flex items-center gap-3.5 rounded-3xl px-4 py-3.5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-butter-soft text-plum">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-bold text-plum">UNDIP</p>
                    <p className="truncate text-xs font-semibold text-plum-muted">
                      Informatics
                    </p>
                  </div>
                </div>

                <div className="pastel-surface flex items-center gap-3.5 rounded-3xl px-4 py-3.5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-pink-soft text-plum">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-bold text-plum">
                      Located in
                    </p>
                    <p className="truncate text-xs font-semibold text-plum-muted">
                      Semarang, ID
                    </p>
                  </div>
                </div>

                <div className="pastel-surface flex items-center gap-3.5 rounded-3xl px-4 py-3.5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-mint-soft text-plum">
                    <Sparkles className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-bold text-plum">
                      Availability
                    </p>
                    <p className="truncate text-xs font-semibold text-plum-muted">
                      {site.availability}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Focus areas - asymmetrical colorful cards */}
            <Reveal delay={0.16}>
              <div className="mt-6 grid gap-3.5 sm:grid-cols-3">
                {site.focus.map((item, idx) => (
                  <div
                    key={item.title}
                    className={`rounded-3xl border p-4 transition-transform duration-200 hover:-translate-y-1 ${FOCUS_STYLES[idx % FOCUS_STYLES.length]}`}
                  >
                    <h3 className="font-display text-[15px] font-semibold leading-snug text-plum">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed font-medium text-plum-soft">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right column: Floating Astronaut Olivia */}
          <div className="relative mx-auto w-full max-w-[360px] sm:max-w-[420px] lg:col-span-5 lg:max-w-none">
            <Reveal delay={0.12}>
              <div className="relative">
                {/* Soft pastel orbital swoosh */}
                <svg
                  viewBox="0 0 420 420"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-4 h-[calc(100%+2rem)] w-[calc(100%+2rem)]"
                >
                  <ellipse
                    cx="210"
                    cy="215"
                    rx="185"
                    ry="95"
                    transform="rotate(-24 210 215)"
                    stroke="#C8B6F0"
                    strokeWidth="2.5"
                    strokeDasharray="6 8"
                    opacity="0.7"
                  />
                </svg>

                <div className="animate-float-delayed pointer-events-none absolute left-2 top-4 z-20">
                  <PastelPlanet palette="mint" ring ringTilt={-22} className="h-12 w-12 sm:h-14 sm:w-14" />
                </div>

                <div className="animate-float-slow pointer-events-none absolute bottom-8 right-2 z-20">
                  <PastelPlanet palette="pink" className="h-11 w-11 sm:h-14 sm:w-14" />
                </div>

                <StarMark className="animate-twinkle pointer-events-none absolute right-10 top-6 z-20 h-5 w-5 text-butter" />
                <StarMark className="animate-twinkle-delayed pointer-events-none absolute bottom-12 left-8 z-20 h-4 w-4 text-lavender" />

                <div className="animate-float-slow relative z-10 aspect-square w-full">
                  <img
                    src="/illustrations/about-astronaut.jpg"
                    alt="Illustration of Olivia as a cheerful astronaut floating in pastel outer space"
                    className="illustration-blend h-full w-full object-contain select-none"
                    loading="lazy"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
