import { skillGroups } from '../data'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { StarMark } from '../components/ui/StarMark'

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="relative border-t border-white/10 py-20 sm:py-24 lg:py-32"
    >
      <div className="shell">
        <SectionHeading
          index="04"
          title="Skills"
          meta="Toolkit / Practice"
          id="skills-title"
        />

        <div className="mt-8 flex flex-col justify-between gap-4 sm:mt-10 sm:flex-row sm:items-end">
          <p className="max-w-lg text-[14px] leading-relaxed text-smoke sm:text-[15px]">
            Built through coursework, an internship, and hands-on collaborative
            projects — kept intentionally focused.
          </p>
          <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-dim">
            Four groups
          </span>
        </div>

        <div className="mt-10 border-t border-white/12">
          {skillGroups.map((group, index) => (
            <Reveal key={group.id} distance={18}>
              <div className="grid gap-5 border-b border-white/10 py-7 md:grid-cols-12 md:gap-6 md:py-9">
                <div className="flex gap-4 md:col-span-3">
                  <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-lime">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="font-mono text-[9px] uppercase tracking-[0.18em] text-chalk">
                      {group.title}
                    </h3>
                    <p className="mt-2 max-w-[230px] text-[12px] leading-relaxed text-dim">
                      {group.note}
                    </p>
                  </div>
                </div>

                <ul className="flex flex-wrap items-baseline gap-x-3 gap-y-2 md:col-span-8 md:col-start-5">
                  {group.skills.map((skill, skillIndex) => (
                    <li key={skill} className="flex items-baseline gap-3">
                      <span className="text-[clamp(1.45rem,3.2vw,2.9rem)] font-medium leading-[1.12] tracking-[-0.035em] text-chalk transition-colors duration-300 hover:text-lime">
                        {skill}
                      </span>
                      {skillIndex < group.skills.length - 1 && (
                        <StarMark className="h-2 w-2 shrink-0 text-lime/60" />
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 font-mono text-[8px] uppercase tracking-[0.16em] text-dim">
          <span>Only technologies from documented work are listed.</span>
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-lime" />
            Continuously learning
          </span>
        </div>
      </div>
    </section>
  )
}
