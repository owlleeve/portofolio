import { useState } from 'react'
import { Code2, Database, Layers, Wrench } from 'lucide-react'
import { skillGroups } from '../data'
import { Reveal } from '../components/ui/Reveal'
import { PastelPlanet } from '../components/ui/SpaceDecor'
import { StarMark } from '../components/ui/StarMark'

const GROUP_VISUALS: Record<
  string,
  {
    icon: typeof Code2
    dot: string
    chipHover: string
    orbitBadge: string
  }
> = {
  languages: {
    icon: Code2,
    dot: 'bg-butter',
    chipHover: 'hover:border-butter hover:bg-butter-soft/75',
    orbitBadge: 'bg-butter-soft border-butter text-plum',
  },
  frontend: {
    icon: Layers,
    dot: 'bg-pink',
    chipHover: 'hover:border-pink hover:bg-pink-soft/75',
    orbitBadge: 'bg-pink-soft border-pink text-plum',
  },
  backend: {
    icon: Database,
    dot: 'bg-lavender',
    chipHover: 'hover:border-lavender hover:bg-lavender-soft/75',
    orbitBadge: 'bg-lavender-soft border-lavender text-plum',
  },
  practice: {
    icon: Wrench,
    dot: 'bg-mint',
    chipHover: 'hover:border-mint hover:bg-mint-soft/75',
    orbitBadge: 'bg-mint-soft border-mint text-plum',
  },
}

export function Skills() {
  const [activeGroup, setActiveGroup] = useState<string>('all')

  const visibleGroups =
    activeGroup === 'all'
      ? skillGroups
      : skillGroups.filter((group) => group.id === activeGroup)

  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-gradient-to-b from-cream via-peach-soft/25 to-cream py-16 sm:py-24 lg:py-28"
    >
      <div className="shell relative z-10">
        <div className="pastel-surface relative overflow-hidden rounded-[2.25rem] p-6 sm:p-10 lg:p-12">
          {/* Soft corner glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-20 h-72 w-72 rounded-full bg-lavender/35 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 left-1/3 h-56 w-56 rounded-full bg-butter/30 blur-3xl"
          />

          <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
            {/* Left column: playful skill chips */}
            <div className="lg:col-span-7">
              <Reveal>
                <div className="inline-flex items-center gap-2 rounded-full bg-mint-soft px-3.5 py-1 text-xs font-bold text-plum">
                  <StarMark className="h-3 w-3 text-mint" />
                  <span>Toolbox</span>
                </div>

                <h2 className="mt-3 font-display text-[clamp(2.25rem,5vw,3.2rem)] font-bold leading-[1.06] tracking-[-0.025em] text-plum">
                  Skills
                </h2>
                <p className="mt-2 text-base font-medium text-plum-soft sm:text-[17px]">
                  Technologies and tools I work with across web, mobile, and team projects.
                </p>

                {/* Category filter pills */}
                <div
                  role="tablist"
                  aria-label="Filter skills by category"
                  className="mt-6 flex flex-wrap gap-2"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeGroup === 'all'}
                    onClick={() => setActiveGroup('all')}
                    className={`rounded-full px-4 py-2 font-display text-xs font-semibold transition-all sm:text-sm ${
                      activeGroup === 'all'
                        ? 'bg-plum text-cream shadow-sm'
                        : 'border border-plum/10 bg-cream text-plum-soft hover:bg-lavender-soft/60 hover:text-plum'
                    }`}
                  >
                    All Skills
                  </button>
                  {skillGroups.map((group) => (
                    <button
                      key={group.id}
                      type="button"
                      role="tab"
                      aria-selected={activeGroup === group.id}
                      onClick={() => setActiveGroup(group.id)}
                      className={`rounded-full px-4 py-2 font-display text-xs font-semibold transition-all sm:text-sm ${
                        activeGroup === group.id
                          ? 'bg-plum text-cream shadow-sm'
                          : 'border border-plum/10 bg-cream text-plum-soft hover:bg-lavender-soft/60 hover:text-plum'
                      }`}
                    >
                      {group.title.split(' ')[0]}
                    </button>
                  ))}
                </div>
              </Reveal>

              {/* Grouped playful skill chips */}
              <div className="mt-6 flex flex-col gap-5">
                {visibleGroups.map((group) => {
                  const visual = GROUP_VISUALS[group.id] ?? GROUP_VISUALS.languages
                  const Icon = visual.icon

                  return (
                    <div key={group.id}>
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4 text-plum/70" aria-hidden="true" />
                        <h3 className="font-display text-sm font-bold text-plum">
                          {group.title}
                        </h3>
                        <span className="hidden text-xs font-semibold text-plum-muted sm:inline">
                          — {group.note}
                        </span>
                      </div>

                      <div className="mt-2.5 flex flex-wrap gap-2.5">
                        {group.skills.map((skill) => (
                          <span
                            key={skill}
                            className={`inline-flex items-center gap-2 rounded-2xl border border-plum/10 bg-cream-soft px-4 py-2 text-sm font-bold text-plum shadow-[0_6px_16px_-10px_rgba(56,44,67,0.18)] transition-all duration-200 hover:-translate-y-0.5 ${visual.chipHover}`}
                          >
                            <span
                              className={`h-2.5 w-2.5 rounded-full ${visual.dot}`}
                              aria-hidden="true"
                            />
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Right column: Playful pastel planet cluster + category orbit */}
            <div className="relative flex items-center justify-center lg:col-span-5">
              <div className="relative h-[260px] w-full max-w-[340px] sm:h-[310px] sm:max-w-[380px]">
                {/* Curved orbital track */}
                <svg
                  viewBox="0 0 360 320"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                >
                  <path
                    d="M 55 30 C 18 115, 22 215, 72 292"
                    stroke="#C8B6F0"
                    strokeWidth="2.5"
                    strokeDasharray="6 7"
                    opacity="0.8"
                  />
                  <ellipse
                    cx="235"
                    cy="180"
                    rx="115"
                    ry="54"
                    transform="rotate(-24 235 180)"
                    stroke="#F5B8C8"
                    strokeWidth="2"
                    opacity="0.65"
                  />
                </svg>

                {/* Vertical category orbit buttons */}
                <div className="absolute left-2 top-1/2 z-20 flex -translate-y-1/2 flex-col gap-3.5">
                  {skillGroups.map((group) => {
                    const visual = GROUP_VISUALS[group.id] ?? GROUP_VISUALS.languages
                    const Icon = visual.icon
                    const selected = activeGroup === group.id

                    return (
                      <button
                        key={group.id}
                        type="button"
                        onClick={() =>
                          setActiveGroup(selected ? 'all' : group.id)
                        }
                        title={group.title}
                        aria-label={`Filter by ${group.title}`}
                        className={`grid h-11 w-11 place-items-center rounded-full border-2 shadow-sm transition-transform duration-200 hover:scale-110 ${
                          selected
                            ? 'scale-110 border-plum bg-plum text-cream'
                            : visual.orbitBadge
                        }`}
                      >
                        <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                      </button>
                    )
                  })}
                </div>

                {/* Big lavender planet + companion peach & butter planets */}
                <div className="animate-float-slow absolute right-2 top-2 z-10">
                  <PastelPlanet
                    palette="butter"
                    ring
                    ringTilt={-18}
                    className="h-24 w-24 sm:h-28 sm:w-28"
                  />
                </div>

                <div className="animate-float-gentle absolute bottom-2 right-6 z-10">
                  <PastelPlanet
                    palette="lavender"
                    className="h-40 w-40 drop-shadow-[0_18px_24px_rgba(56,44,67,0.16)] sm:h-48 sm:w-48"
                  />
                </div>

                <div className="animate-float-delayed absolute bottom-10 left-20 z-20">
                  <PastelPlanet palette="pink" className="h-14 w-14 sm:h-16 sm:w-16" />
                </div>

                <StarMark className="animate-twinkle pointer-events-none absolute left-24 top-8 h-5 w-5 text-butter" />
                <StarMark className="animate-twinkle-delayed pointer-events-none absolute bottom-4 right-2 h-4 w-4 text-peach" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
