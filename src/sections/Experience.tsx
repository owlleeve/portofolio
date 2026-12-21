import { Briefcase, Calendar, GraduationCap, Users } from 'lucide-react'
import { experience } from '../data'
import { Reveal } from '../components/ui/Reveal'
import { FlaggedMoon } from '../components/ui/SpaceDecor'
import { StarMark } from '../components/ui/StarMark'
import type { ExperienceItem } from '../types'

const KIND_STYLES: Record<
  ExperienceItem['kind'],
  { dot: string; badge: string; icon: typeof Briefcase }
> = {
  Professional: {
    dot: 'bg-plum ring-pink/60',
    badge: 'bg-pink-soft text-plum',
    icon: Briefcase,
  },
  Collaborative: {
    dot: 'bg-lavender ring-lavender-soft',
    badge: 'bg-lavender-soft text-plum',
    icon: Users,
  },
  Academic: {
    dot: 'bg-mint ring-mint-soft',
    badge: 'bg-mint-soft text-plum',
    icon: GraduationCap,
  },
}

export function Experience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-cream py-16 sm:py-24 lg:py-28"
    >
      {/* Subtle pastel aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-8 h-80 w-80 rounded-full bg-pink/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-12 h-72 w-72 rounded-full bg-butter/30 blur-3xl"
      />

      <div className="shell relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Visual timeline */}
          <div className="lg:col-span-7">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full bg-peach-soft px-3.5 py-1 text-xs font-bold text-plum">
                <StarMark className="h-3 w-3 text-peach" />
                <span>Journey</span>
              </div>

              <h2 className="mt-3 font-display text-[clamp(2.25rem,5vw,3.4rem)] font-bold leading-[1.06] tracking-[-0.025em] text-plum">
                Experience
              </h2>
              <p className="mt-2 text-base font-medium text-plum-soft sm:text-[17px]">
                My learning journey across internships, campus, and collaborative teams.
              </p>
            </Reveal>

            <div className="relative mt-9 pl-7 sm:pl-9">
              {/* Vertical pastel timeline spine */}
              <div
                aria-hidden="true"
                className="absolute bottom-4 left-[11px] top-3 w-[3px] rounded-full bg-gradient-to-b from-plum via-lavender to-pink/60 sm:left-[13px]"
              />

              <ol className="flex flex-col gap-5">
                {experience.map((item, idx) => {
                  const style = KIND_STYLES[item.kind]
                  const KindIcon = style.icon

                  return (
                    <li key={item.id} className="relative">
                      <Reveal delay={idx * 0.06}>
                        {/* Timeline planet node */}
                        <span
                          aria-hidden="true"
                          className={`absolute -left-7 top-6 h-4 w-4 rounded-full ring-4 sm:-left-9 ${style.dot}`}
                        />

                        <div className="pastel-surface rounded-[1.75rem] p-5 transition-transform duration-200 hover:-translate-y-0.5 sm:p-6">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold ${style.badge}`}
                            >
                              <KindIcon className="h-3 w-3" aria-hidden="true" />
                              {item.kind}
                            </span>

                            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-plum-muted">
                              <Calendar className="h-3.5 w-3.5 text-lavender" aria-hidden="true" />
                              {item.period ?? 'Dates to be confirmed'}
                            </span>
                          </div>

                          <h3 className="mt-3 font-display text-lg font-bold text-plum sm:text-xl">
                            {item.role}
                          </h3>
                          <p className="text-sm font-extrabold text-plum-soft">
                            {item.organization}
                          </p>
                          <p className="mt-2 text-sm leading-relaxed text-plum-soft">
                            {item.description}
                          </p>
                        </div>
                      </Reveal>
                    </li>
                  )
                })}
              </ol>
            </div>
          </div>

          {/* Right column: Pastel pink cratered moon with flag on clouds */}
          <div className="relative mx-auto flex w-full max-w-[340px] justify-center sm:max-w-[390px] lg:col-span-5 lg:max-w-none">
            <Reveal delay={0.14} className="w-full">
              <div className="animate-float-gentle mx-auto flex justify-center">
                <FlaggedMoon className="w-full max-w-[380px] drop-shadow-[0_18px_28px_rgba(56,44,67,0.12)]" />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
