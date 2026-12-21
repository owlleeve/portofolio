import { ArrowUpRight, Plus } from 'lucide-react'
import { site } from '../data'
import { useLocalTime } from '../hooks/useLocalTime'
import { SectionHeading } from '../components/ui/SectionHeading'
import { StarMark } from '../components/ui/StarMark'

interface ContactEntry {
  label: string
  detail: string
  href: string | null
  external: boolean
}

export function Contact() {
  const time = useLocalTime()

  const entries: ContactEntry[] = [
    {
      label: 'GitHub',
      detail: '@owlleeve',
      href: site.links.github,
      external: true,
    },
    {
      label: 'LinkedIn',
      detail: site.links.linkedin ?? 'Add LinkedIn URL',
      href: site.links.linkedin,
      external: true,
    },
    {
      label: 'Email',
      detail: site.links.email ?? 'Add email address',
      href: site.links.email ? `mailto:${site.links.email}` : null,
      external: false,
    },
  ]

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative overflow-hidden border-t border-white/10 py-20 sm:py-24 lg:py-32"
    >
      <StarMark
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-20 h-80 w-80 text-lime/[0.035] sm:-right-10 sm:h-[28rem] sm:w-[28rem] lg:h-[34rem] lg:w-[34rem]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[60vw] w-[60vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(196,243,106,0.06)_0%,transparent_66%)]"
      />

      <div className="shell relative">
        <SectionHeading
          index="05"
          title="Contact"
          meta="Open / Connect"
          id="contact-title"
          large
        />

        <div className="mt-9 grid gap-6 md:grid-cols-12 md:items-end">
          <p className="max-w-xl text-[clamp(1.2rem,2.5vw,2rem)] font-medium leading-[1.25] tracking-[-0.025em] text-chalk md:col-span-7">
            {site.contactIntro}
          </p>
          <div className="flex flex-col gap-2 font-mono text-[8.5px] uppercase tracking-[0.18em] text-dim md:col-span-4 md:col-start-9 md:items-end">
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-lime" />
              {site.availability}
            </span>
            <span>Semarang, ID — {time} WIB</span>
          </div>
        </div>

        <ul className="mt-12 border-t border-white/15 sm:mt-16">
          {entries.map((entry, index) => {
            const content = (
              <div className="grid grid-cols-[2rem_1fr_auto] items-center gap-3 py-5 sm:grid-cols-[2.5rem_1fr_auto] sm:gap-5 sm:py-6">
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-lime">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <div className="min-w-0">
                  <span
                    className={`block text-[clamp(2.3rem,6.5vw,6rem)] font-medium uppercase leading-[0.85] tracking-[-0.05em] transition-colors duration-300 ${
                      entry.href ? 'text-chalk group-hover:text-lime' : 'text-chalk/30'
                    }`}
                  >
                    {entry.label}
                  </span>
                  <span
                    className={`mt-2 flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.16em] ${
                      entry.href
                        ? 'text-smoke'
                        : 'border-b border-dashed border-white/20 pb-1 text-dim'
                    }`}
                  >
                    {entry.detail}
                    {!entry.href && (
                      <span className="flex items-center gap-1 text-dim">
                        <Plus className="h-2.5 w-2.5" aria-hidden="true" />
                        Placeholder
                      </span>
                    )}
                  </span>
                </div>

                <span className="grid h-10 w-10 place-items-center border border-white/10 text-smoke transition-all duration-300 group-hover:border-lime/60 group-hover:text-lime sm:h-12 sm:w-12">
                  {entry.href ? (
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:h-5 sm:w-5"
                      aria-hidden="true"
                    />
                  ) : (
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  )}
                </span>
              </div>
            )

            return (
              <li key={entry.label} className="border-b border-white/10">
                {entry.href ? (
                  <a
                    href={entry.href}
                    target={entry.external ? '_blank' : undefined}
                    rel={entry.external ? 'noopener noreferrer' : undefined}
                    className="group block"
                  >
                    {content}
                  </a>
                ) : (
                  <div
                    className="group block"
                    aria-label={`${entry.label} — not yet available`}
                  >
                    {content}
                  </div>
                )}
              </li>
            )
          })}
        </ul>

        <div className="mt-7 flex flex-col justify-between gap-3 font-mono text-[8px] uppercase leading-relaxed tracking-[0.16em] text-dim sm:flex-row sm:items-center">
          <p className="max-w-sm">{site.contactNote}</p>
          <p className="flex items-center gap-2">
            <StarMark className="h-2.5 w-2.5 text-lime" />
            Open to internships & collaborations
          </p>
        </div>
      </div>
    </section>
  )
}
