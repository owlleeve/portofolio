import { useState } from 'react'
import { Award, Globe } from 'lucide-react'
import { certifications, languages, skillGroups } from '../data'
import { HandDrawnUnderline, StickerTag } from '../components/ui/EditorialDecor'
import { InteractiveOwl } from '../components/ui/InteractiveOwl'
import { Reveal } from '../components/ui/Reveal'
import { StarMark } from '../components/ui/StarMark'

const ALL_SKILLS = skillGroups.flatMap((group) => group.skills)

const CLUSTER_ACCENTS = [
  {
    dot: 'bg-butter',
    ring: 'border-t-butter',
    activeChip: 'border-butter bg-butter-soft text-plum',
    tint: 'hover:bg-butter-soft/60',
  },
  {
    dot: 'bg-pink',
    ring: 'border-t-pink',
    activeChip: 'border-pink bg-pink-soft text-plum',
    tint: 'hover:bg-pink-soft/60',
  },
  {
    dot: 'bg-lavender',
    ring: 'border-t-lavender',
    activeChip: 'border-lavender bg-lavender-soft text-plum',
    tint: 'hover:bg-lavender-soft/65',
  },
  {
    dot: 'bg-mint',
    ring: 'border-t-mint',
    activeChip: 'border-mint bg-mint-soft text-plum',
    tint: 'hover:bg-mint-soft/65',
  },
  {
    dot: 'bg-peach',
    ring: 'border-t-peach',
    activeChip: 'border-peach bg-peach-soft text-plum',
    tint: 'hover:bg-peach-soft/65',
  },
  {
    dot: 'bg-lavender',
    ring: 'border-t-plum/40',
    activeChip: 'border-plum/30 bg-lavender-soft text-plum',
    tint: 'hover:bg-lavender-soft/60',
  },
]

export function Skills() {
  const [activeCategory, setActiveCategory] = useState<string>('all')
  const [hoveredSkill, setHoveredSkill] = useState<{
    skill: string
    groupTitle: string
    groupNote: string
  } | null>(null)

  return (
    <section
      id="skills"
      className="bg-atmo-skills relative overflow-hidden py-14 sm:py-20"
    >
      {/* Layered celestial threads unique to Skills */}
      <svg
        viewBox="0 0 1440 420"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-10 mx-auto w-full max-w-[1440px] opacity-55"
      >
        <path
          d="M -40 280 C 320 160, 680 340, 1060 200 C 1240 135, 1360 175, 1480 210"
          stroke="#FFF9EF"
          strokeWidth="2.5"
        />
        <path
          d="M -40 315 C 340 200, 710 370, 1080 232 C 1255 168, 1370 204, 1480 236"
          stroke="#C8B6F0"
          strokeWidth="1.5"
          strokeDasharray="5 8"
        />
      </svg>
      <StarMark className="animate-star-pulse pointer-events-none absolute right-[8%] top-16 h-3.5 w-3.5 text-butter" />
      <StarMark className="animate-star-pulse-alt pointer-events-none absolute left-[6%] bottom-24 h-3 w-3 text-pink" />

      <div className="shell relative z-10">
        <Reveal>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-plum-muted">
                04 / Technical Skills
              </span>
              <h2 className="mt-1.5 font-display text-[clamp(2.15rem,4.5vw,3.15rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-plum">
                Toolbox, Certifications &amp; Languages
              </h2>
              <HandDrawnUnderline className="mt-1.5 w-36 text-pink" />
            </div>

            {/* Category filter tabs */}
            <div
              role="tablist"
              aria-label="Highlight skill category"
              className="flex flex-wrap gap-1.5"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeCategory === 'all'}
                onClick={() => setActiveCategory('all')}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-all duration-200 ${
                  activeCategory === 'all'
                    ? 'bg-plum text-cream shadow-xs'
                    : 'border border-plum/12 bg-cream text-plum-soft hover:bg-lavender-soft/60 hover:text-plum'
                }`}
              >
                All
              </button>
              {skillGroups.map((group) => (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === group.id}
                  onClick={() =>
                    setActiveCategory((prev) =>
                      prev === group.id ? 'all' : group.id,
                    )
                  }
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-all duration-200 ${
                    activeCategory === group.id
                      ? 'bg-plum text-cream shadow-xs'
                      : 'border border-plum/12 bg-cream text-plum-soft hover:bg-lavender-soft/60 hover:text-plum'
                  }`}
                >
                  {group.title.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Subtle flowing tech ribbon (pauses on hover) */}
        <div
          aria-hidden="true"
          className="mt-6 overflow-hidden rounded-full border border-plum/10 bg-cream/78 py-2 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
        >
          <div className="animate-marquee-slow flex w-max items-center gap-5 whitespace-nowrap">
            {[...ALL_SKILLS, ...ALL_SKILLS].map((skill, idx) => (
              <span
                key={`${skill}-${idx}`}
                className="inline-flex items-center gap-3 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-plum-soft"
              >
                <span>{skill}</span>
                <StarMark className="h-2.5 w-2.5 text-lavender" />
              </span>
            ))}
          </div>
        </div>

        {/* 6 Technical Skill Clusters */}
        <div className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, idx) => {
            const accent = CLUSTER_ACCENTS[idx % CLUSTER_ACCENTS.length]
            const isHighlighted =
              activeCategory === 'all' || activeCategory === group.id

            return (
              <Reveal key={group.id} delay={idx * 0.03}>
                <div
                  className={`h-full rounded-[1.5rem] border border-t-[3px] bg-cream-soft/94 p-5 transition-all duration-300 ${
                    accent.ring
                  } ${
                    isHighlighted
                      ? 'border-plum/12 opacity-100 shadow-[var(--shadow-editorial)]'
                      : 'border-plum/6 opacity-45 hover:opacity-85'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-base font-semibold text-plum">
                      {group.title}
                    </h3>
                    <span className="font-mono text-[10.5px] text-plum-muted">
                      {group.skills.length}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs font-medium text-plum-muted">
                    {group.note}
                  </p>

                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {group.skills.map((skill) => {
                      const isSkillActive = hoveredSkill?.skill === skill

                      return (
                        <button
                          key={skill}
                          type="button"
                          onMouseEnter={() =>
                            setHoveredSkill({
                              skill,
                              groupTitle: group.title,
                              groupNote: group.note,
                            })
                          }
                          onMouseLeave={() => setHoveredSkill(null)}
                          onFocus={() =>
                            setHoveredSkill({
                              skill,
                              groupTitle: group.title,
                              groupNote: group.note,
                            })
                          }
                          onBlur={() => setHoveredSkill(null)}
                          onClick={() =>
                            setHoveredSkill((prev) =>
                              prev?.skill === skill
                                ? null
                                : {
                                    skill,
                                    groupTitle: group.title,
                                    groupNote: group.note,
                                  },
                            )
                          }
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-all duration-200 hover:-translate-y-0.5 ${
                            isSkillActive
                              ? `${accent.activeChip} shadow-xs`
                              : `border-plum/10 bg-cream text-plum ${accent.tint}`
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${accent.dot}`}
                            aria-hidden="true"
                          />
                          {skill}
                        </button>
                      )
                    })}
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>

        {/* Certifications, Languages & Interactive Single Owl Strip */}
        <Reveal delay={0.1}>
          <div className="mt-8 grid gap-5 lg:grid-cols-12">
            {/* Certifications */}
            <div className="relative rounded-[1.75rem] border border-plum/10 bg-cream/90 p-5 shadow-[var(--shadow-editorial)] sm:p-6 lg:col-span-7">
              <StickerTag
                tilt="-rotate-2"
                className="absolute -top-3.5 left-5 bg-butter-soft text-plum"
              >
                <Award className="h-3 w-3 text-plum" aria-hidden="true" />
                Certifications
              </StickerTag>

              <ul className="mt-2 divide-y divide-plum/8">
                {certifications.map((cert) => (
                  <li
                    key={cert.id}
                    className="flex flex-wrap items-center justify-between gap-2 py-2.5 first:pt-1 last:pb-0"
                  >
                    <span className="text-sm font-semibold text-plum">
                      {cert.title}
                    </span>
                    <span className="rounded-full bg-lavender-soft px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-plum">
                      {cert.issuer}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Languages + Interactive Owl with tech symbols */}
            <div className="relative flex flex-col justify-between gap-4 rounded-[1.75rem] border border-plum/10 bg-cream/90 p-5 shadow-[var(--shadow-editorial)] sm:p-6 lg:col-span-5">
              <StickerTag
                tilt="rotate-2"
                className="absolute -top-3.5 left-5 bg-mint-soft text-plum"
              >
                <Globe className="h-3 w-3 text-plum" aria-hidden="true" />
                Languages &amp; Stack Note
              </StickerTag>

              <div className="mt-2 flex flex-wrap gap-2">
                {languages.map((lang) => (
                  <span
                    key={lang.name}
                    className="inline-flex items-center gap-2 rounded-full border border-plum/10 bg-cream-soft px-3.5 py-1.5 text-xs font-semibold text-plum"
                  >
                    <span>{lang.name}</span>
                    <span className="rounded-full bg-pink-soft px-2 py-0.5 font-mono text-[10px] text-plum-soft">
                      {lang.level}
                    </span>
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-plum/8 pt-3">
                <p className="text-xs leading-relaxed text-plum-soft">
                  {hoveredSkill ? (
                    <span key={hoveredSkill.skill} className="owl-bubble-in">
                      <strong className="font-semibold text-plum">
                        {hoveredSkill.skill}
                      </strong>{' '}
                      · {hoveredSkill.groupTitle}
                    </span>
                  ) : (
                    'Hover or tap any skill chip to inspect its category.'
                  )}
                </p>

                <div className="flex shrink-0 items-center gap-2">
                  <InteractiveOwl
                    src="/illustrations/owl-skills-star.png"
                    alt="Small owlleeve cosmic owl interacting with tech symbols"
                    messages={['Polishing every detail ✦', 'Click any skill chip above!']}
                    forcedMessage={
                      hoveredSkill ? `Using ${hoveredSkill.skill} ✦` : null
                    }
                    idle="breathe"
                    imgClassName="h-16 w-auto object-contain select-none sm:h-20"
                    shadowClassName="owl-ground-shadow -mt-1.5 h-2.5 w-16 rounded-full"
                  />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
