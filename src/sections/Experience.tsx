import { experience } from '../data'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { StarMark } from '../components/ui/StarMark'

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="relative border-t border-white/10 py-20 sm:py-24 lg:py-32"
    >
      <div className="shell">
        <SectionHeading
          index="03"
          title="Experience"
          meta="Professional / Academic"
          id="experience-title"
        />

        <div className="mt-8 flex flex-col justify-between gap-4 sm:mt-10 sm:flex-row sm:items-end">
          <p className="max-w-lg text-[14px] leading-relaxed text-smoke sm:text-[15px]">
            An internship, collaborative software projects, and an academic
            foundation — the places where the work has taken shape.
          </p>
          <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-dim">
            {String(experience.length).padStart(2, '0')} entries
          </span>
        </div>

        <ol className="mt-10 border-t border-white/12">
          {experience.map((item, index) => (
            <li key={item.id}>
              <Reveal distance={18}>
                <article className="group grid gap-4 border-b border-white/10 py-7 sm:py-9 md:grid-cols-12 md:gap-6">
                  <div className="flex items-baseline justify-between gap-4 md:col-span-2 md:block">
                    <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-lime">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-dim md:mt-2 md:block">
                      {item.kind}
                    </span>
                  </div>

                  <div className="md:col-span-4">
                    <h3 className="text-[clamp(1.6rem,2.9vw,2.7rem)] font-medium uppercase leading-[0.95] tracking-[-0.035em] text-chalk transition-colors duration-300 group-hover:text-lime">
                      {item.organization}
                    </h3>
                    <p className="mt-2 font-mono text-[8.5px] uppercase tracking-[0.16em] text-smoke">
                      {item.role}
                    </p>
                  </div>

                  <p className="max-w-[48ch] text-[13px] leading-[1.65] text-smoke md:col-span-4 md:col-start-7">
                    {item.description}
                  </p>

                  <div className="flex items-start justify-between gap-4 md:col-span-2 md:justify-end">
                    <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-dim">
                      {item.period ?? (
                        <span className="border-b border-dashed border-white/20 pb-0.5">
                          Dates pending
                        </span>
                      )}
                    </span>
                    <StarMark className="mt-0.5 h-2.5 w-2.5 text-lime opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>

        <p className="mt-5 font-mono text-[8px] uppercase tracking-[0.16em] text-dim">
          Timeline dates are added as they are confirmed.
        </p>
      </div>
    </section>
  )
}
