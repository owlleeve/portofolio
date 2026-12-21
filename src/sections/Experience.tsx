import { experience } from '../data'
import { Reveal } from '../components/ui/Reveal'
import type { ExperienceItem } from '../types'

const KIND_STYLES: Record<
  ExperienceItem['kind'],
  { dot: string; label: string }
> = {
  Professional: {
    dot: 'bg-plum ring-pink/60',
    label: 'bg-pink-soft text-plum',
  },
  Collaborative: {
    dot: 'bg-lavender ring-lavender-soft',
    label: 'bg-lavender-soft text-plum',
  },
  Academic: {
    dot: 'bg-mint ring-mint-soft',
    label: 'bg-mint-soft text-plum',
  },
}

export function Experience() {
  return (
    <section
      id="experience"
      className="relative border-t border-plum/8 bg-cream py-20 sm:py-28"
    >
      <div className="shell">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left column: Open editorial chronological log */}
          <div className="lg:col-span-7">
            <Reveal>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-plum-muted">
                03 / Experience
              </span>
              <h2 className="mt-1.5 font-display text-[clamp(2.15rem,4.5vw,3.15rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-plum">
                Learning &amp; Growth Log
              </h2>
              <p className="mt-2 text-base font-medium text-plum-soft">
                Internships, collaborative builds, and academic milestones along the way.
              </p>
            </Reveal>

            <div className="relative mt-10 pl-7 sm:pl-9">
              <div
                aria-hidden="true"
                className="absolute bottom-3 left-[6px] top-2.5 w-px bg-plum/18 sm:left-[7px]"
              />

              <ol className="flex flex-col gap-8">
                {experience.map((item, idx) => {
                  const style = KIND_STYLES[item.kind]

                  return (
                    <li key={item.id} className="relative">
                      <Reveal delay={idx * 0.05}>
                        <span
                          aria-hidden="true"
                          className={`absolute -left-7 top-1.5 h-3.5 w-3.5 rounded-full ring-4 sm:-left-9 ${style.dot}`}
                        />

                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${style.label}`}
                          >
                            {item.kind}
                          </span>
                          <span className="font-mono text-xs text-plum-muted">
                            {item.period ?? 'Dates to be confirmed'}
                          </span>
                        </div>

                        <h3 className="mt-2 font-display text-lg font-semibold text-plum sm:text-[1.25rem]">
                          {item.role}
                        </h3>
                        <p className="text-sm font-semibold text-plum-soft">
                          {item.organization}
                        </p>
                        <p className="mt-1.5 max-w-[54ch] text-sm leading-[1.75] text-plum-soft">
                          {item.description}
                        </p>
                      </Reveal>
                    </li>
                  )
                })}
              </ol>
            </div>
          </div>

          {/* Right column: Grounded reading cosmic owl in quiet observatory frame */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <Reveal delay={0.1}>
              <div className="relative overflow-hidden rounded-[2rem] border border-plum/10 bg-gradient-to-b from-pink-soft/45 via-lavender-soft/35 to-cream-soft p-7 pb-6">
                <svg
                  viewBox="0 0 360 280"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full opacity-75"
                >
                  <circle
                    cx="180"
                    cy="140"
                    r="112"
                    stroke="#F5B8C8"
                    strokeWidth="1.25"
                    strokeDasharray="4 6"
                  />
                </svg>

                <div className="relative z-10 flex flex-col items-center pt-4">
                  <img
                    src="/illustrations/owl-experience.png"
                    alt="owlleeve cosmic owl mascot sitting and reading a purple book with a pink orbital ring"
                    className="h-auto w-[74%] max-w-[235px] object-contain select-none"
                    loading="lazy"
                  />
                  <div
                    aria-hidden="true"
                    className="owl-ground-shadow -mt-2 h-5 w-[64%] rounded-full"
                  />
                </div>

                <div className="relative z-10 mt-6 flex items-center justify-between border-t border-plum/10 pt-3.5 font-mono text-[10.5px] tracking-[0.06em] text-plum-muted">
                  <span>FIG. 02 · READING NOTES</span>
                  <span>UNDIP · INFORMATICS</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
