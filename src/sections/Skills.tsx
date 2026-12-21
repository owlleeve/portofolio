import { skillGroups } from '../data'
import { Reveal } from '../components/ui/Reveal'

const CLUSTER_ACCENTS = [
  { dot: 'bg-butter', ring: 'border-t-butter', tint: 'hover:bg-butter-soft/60' },
  { dot: 'bg-pink', ring: 'border-t-pink', tint: 'hover:bg-pink-soft/60' },
  { dot: 'bg-lavender', ring: 'border-t-lavender', tint: 'hover:bg-lavender-soft/65' },
  { dot: 'bg-mint', ring: 'border-t-mint', tint: 'hover:bg-mint-soft/65' },
]

const OWL_SHELF = [
  {
    src: '/illustrations/owl-skills-music.png',
    alt: 'owlleeve cosmic owl wearing pink headphones listening to music',
    caption: 'in flow',
  },
  {
    src: '/illustrations/owl-skills-star.png',
    alt: 'owlleeve cosmic owl holding a butter-yellow star',
    caption: 'in craft',
  },
  {
    src: '/illustrations/owl-skills-sleepy.png',
    alt: 'Sleepy owlleeve cosmic owl resting on a soft cloud',
    caption: 'at rest',
  },
]

export function Skills() {
  return (
    <section
      id="skills"
      className="relative border-t border-plum/8 bg-cream-soft/65 py-20 sm:py-28"
    >
      <div className="shell">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-plum-muted">
                04 / Skills
              </span>
              <h2 className="mt-1.5 font-display text-[clamp(2.15rem,4.5vw,3.15rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-plum">
                Toolbox &amp; Practice
              </h2>
            </div>
            <p className="max-w-[44ch] text-sm leading-relaxed text-plum-soft sm:text-right sm:text-[15px]">
              Technologies and engineering habits I rely on across web, mobile, and collaborative systems.
            </p>
          </div>
        </Reveal>

        {/* 4 Constellation Skill Clusters */}
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {skillGroups.map((group, idx) => {
            const accent = CLUSTER_ACCENTS[idx % CLUSTER_ACCENTS.length]

            return (
              <Reveal key={group.id} delay={idx * 0.05}>
                <div
                  className={`h-full rounded-[1.5rem] border border-plum/10 border-t-[3px] bg-cream p-6 transition-colors ${accent.ring}`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold text-plum">
                      {group.title}
                    </h3>
                    <span className="font-mono text-[11px] text-plum-muted">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-plum-muted">
                    {group.note}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`inline-flex items-center gap-2 rounded-full border border-plum/10 bg-cream-soft px-3.5 py-1.5 text-sm font-medium text-plum transition-colors duration-200 ${accent.tint}`}
                      >
                        <span
                          className={`h-2 w-2 rounded-full ${accent.dot}`}
                          aria-hidden="true"
                        />
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>

        {/* Grounded Owl Family Shelf uniting the section */}
        <Reveal delay={0.14}>
          <div className="mt-10 rounded-[1.75rem] border border-plum/8 bg-gradient-to-r from-lavender-soft/40 via-cream to-pink-soft/40 px-6 pb-5 pt-7">
            <div className="grid grid-cols-3 items-end gap-4 sm:gap-8">
              {OWL_SHELF.map((owl) => (
                <div key={owl.caption} className="flex flex-col items-center">
                  <img
                    src={owl.src}
                    alt={owl.alt}
                    className="h-20 w-auto object-contain select-none sm:h-28"
                    loading="lazy"
                  />
                  <div
                    aria-hidden="true"
                    className="owl-ground-shadow -mt-1.5 h-3 w-20 rounded-full sm:w-28"
                  />
                  <span className="mt-2 font-mono text-[10.5px] uppercase tracking-[0.12em] text-plum-muted">
                    {owl.caption}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
