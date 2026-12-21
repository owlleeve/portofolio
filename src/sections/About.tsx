import { site } from '../data'
import { Reveal } from '../components/ui/Reveal'

const FOCUS_ACCENTS = [
  'border-t-lavender',
  'border-t-pink',
  'border-t-mint',
]

export function About() {
  return (
    <section
      id="about"
      className="relative border-t border-plum/8 bg-cream py-20 sm:py-28"
    >
      <div className="shell">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left column: Grounded storybook illustration frame (reversing Hero rhythm) */}
          <div className="order-2 lg:order-1 lg:col-span-5">
            <Reveal delay={0.08}>
              <div className="relative overflow-hidden rounded-[2rem] border border-plum/10 bg-gradient-to-b from-lavender-soft/65 via-pink-soft/35 to-cream-soft p-6 pb-5 sm:p-8 sm:pb-6">
                {/* Subtle orbital arc integrating both owls */}
                <svg
                  viewBox="0 0 400 280"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full opacity-70"
                >
                  <ellipse
                    cx="200"
                    cy="165"
                    rx="168"
                    ry="62"
                    transform="rotate(-9 200 165)"
                    stroke="#C8B6F0"
                    strokeWidth="1.25"
                    strokeDasharray="4 6"
                  />
                </svg>

                {/* Duo cosmic owls grounded together on a shared horizon */}
                <div className="relative z-10 flex items-end justify-center pt-4">
                  <div className="relative z-10 flex w-[58%] flex-col items-center">
                    <img
                      src="/illustrations/owl-about-curious.png"
                      alt="owlleeve cosmic owl mascot curiously holding a magnifying glass"
                      className="h-auto w-full max-w-[205px] object-contain select-none"
                      loading="lazy"
                    />
                    <div
                      aria-hidden="true"
                      className="owl-ground-shadow -mt-2 h-4 w-[72%] rounded-full"
                    />
                  </div>

                  <div className="relative z-20 -ml-6 flex w-[46%] flex-col items-center">
                    <img
                      src="/illustrations/owl-about-friendly.png"
                      alt="Friendly owlleeve cosmic owl mascot wearing a pink scarf"
                      className="h-auto w-full max-w-[165px] object-contain select-none"
                      loading="lazy"
                    />
                    <div
                      aria-hidden="true"
                      className="owl-ground-shadow -mt-2 h-4 w-[72%] rounded-full"
                    />
                  </div>
                </div>

                {/* Editorial field-note metadata strip */}
                <div className="relative z-10 mt-6 grid grid-cols-2 gap-3 border-t border-plum/10 pt-4 text-xs">
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-plum-muted">
                      University
                    </span>
                    <span className="mt-0.5 block font-semibold text-plum">
                      {site.university}
                    </span>
                  </div>
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-plum-muted">
                      Based in
                    </span>
                    <span className="mt-0.5 block font-semibold text-plum">
                      {site.location}
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right column: Personal storytelling */}
          <div className="order-1 lg:order-2 lg:col-span-7">
            <Reveal>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-plum-muted">
                01 / About
              </span>

              <h2 className="mt-2 font-display text-[clamp(2.15rem,4.5vw,3.15rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-plum">
                A curious builder who cares about how software feels.
              </h2>

              <p className="mt-5 max-w-[58ch] text-[15.5px] leading-[1.82] text-plum-soft">
                {site.about}
              </p>

              <blockquote className="mt-6 border-l-2 border-pink pl-4 font-display text-lg font-medium text-plum sm:text-xl">
                “{site.aboutStatement}”
              </blockquote>
            </Reveal>

            {/* 3 open editorial focus pillars */}
            <Reveal delay={0.1}>
              <div className="mt-9 grid gap-6 sm:grid-cols-3">
                {site.focus.map((item, idx) => (
                  <div
                    key={item.title}
                    className={`border-t-2 pt-3.5 ${FOCUS_ACCENTS[idx % FOCUS_ACCENTS.length]}`}
                  >
                    <span className="font-mono text-[11px] font-semibold text-plum-muted">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-1 font-display text-[15px] font-semibold leading-snug text-plum">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-plum-soft">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
