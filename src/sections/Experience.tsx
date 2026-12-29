import { useState } from 'react'
import {
  ArrowUpRight,
  Award,
  Briefcase,
  ExternalLink,
  Users,
} from 'lucide-react'
import { competitions, internship, organizations } from '../data'
import { HandDrawnUnderline, StickerTag } from '../components/ui/EditorialDecor'
import { Reveal } from '../components/ui/Reveal'
import { GitHubIcon } from '../components/ui/SocialIcons'
import { FlaggedMoon } from '../components/ui/SpaceDecor'
import { StarMark } from '../components/ui/StarMark'

type ExperienceTab = 'internship' | 'competitions' | 'organizations'

const TABS: { id: ExperienceTab; label: string; count: number; icon: typeof Briefcase }[] = [
  { id: 'internship', label: 'Internship', count: internship.selectedProjects.length, icon: Briefcase },
  { id: 'competitions', label: 'Competitions', count: competitions.length, icon: Award },
  { id: 'organizations', label: 'Organizations', count: organizations.length, icon: Users },
]

export function Experience() {
  const [tab, setTab] = useState<ExperienceTab>('internship')
  const [selectedInternProjId, setSelectedInternProjId] = useState<string>(
    internship.selectedProjects[0]?.id ?? '',
  )

  const activeInternProj =
    internship.selectedProjects.find((p) => p.id === selectedInternProjId) ??
    internship.selectedProjects[0]

  return (
    <section
      id="experience"
      className="bg-atmo-experience relative overflow-hidden py-14 sm:py-20"
    >
      {/* Subtle crescent & meteor arc unique to Experience */}
      <svg
        viewBox="0 0 420 260"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -left-10 bottom-6 w-[340px] opacity-65 sm:w-[420px]"
      >
        <path
          d="M 24 210 C 120 155, 220 135, 390 148"
          stroke="#F5B8C8"
          strokeWidth="1.5"
          strokeDasharray="5 7"
        />
        <circle cx="390" cy="148" r="4" fill="#FFE59A" />
        <path
          d="M 78 68 A 28 28 0 1 0 108 106 A 22 22 0 1 1 78 68 Z"
          fill="#FFF9EF"
          fillOpacity="0.85"
        />
      </svg>

      <div className="shell relative z-10">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Interactive Experience / Competitions / Organizations explorer */}
          <div className="lg:col-span-7">
            <Reveal>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-plum-muted">
                03 / Experience &amp; Journey
              </span>
              <h2 className="mt-1.5 font-display text-[clamp(2.15rem,4.5vw,3.15rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-plum">
                Internship, Competitions &amp; Campus
              </h2>
              <HandDrawnUnderline className="mt-1.5 w-36 text-peach" />

              {/* Chapter switcher tabs */}
              <div
                role="tablist"
                aria-label="Experience categories"
                className="mt-6 flex flex-wrap gap-2"
              >
                {TABS.map((item) => {
                  const Icon = item.icon
                  const isActive = tab === item.id
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setTab(item.id)}
                      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-display text-xs font-semibold transition-all duration-200 sm:text-sm ${
                        isActive
                          ? 'bg-plum text-cream shadow-xs'
                          : 'border border-plum/12 bg-cream-soft/85 text-plum-soft hover:bg-cream-soft hover:text-plum'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{item.label}</span>
                      <span
                        className={`rounded-full px-1.5 py-0.2 font-mono text-[10px] ${
                          isActive
                            ? 'bg-white/15 text-cream'
                            : 'bg-peach-soft text-plum-muted'
                        }`}
                      >
                        {item.count}
                      </span>
                    </button>
                  )
                })}
              </div>
            </Reveal>

            {/* TAB 1: DPUPK INTERNSHIP + 4 SELECTED PROJECTS */}
            {tab === 'internship' && (
              <div key="internship" className="owl-bubble-in mt-7 space-y-5">
                <div className="rounded-[1.75rem] border border-plum/10 bg-cream-soft/92 p-6 shadow-[var(--shadow-editorial)]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-pink-soft px-3 py-1 text-[11px] font-semibold text-plum">
                      <Briefcase className="h-3 w-3" aria-hidden="true" />
                      Internship
                    </span>
                    <span className="font-mono text-xs font-semibold text-plum-muted">
                      {internship.period}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-semibold text-plum sm:text-2xl">
                    {internship.role}
                  </h3>
                  <p className="mt-0.5 text-sm font-semibold text-plum-soft">
                    {internship.organization}
                  </p>

                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-plum-soft">
                    {internship.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-peach" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Interactive Selected Projects During Internship */}
                  <div className="mt-6 border-t border-plum/10 pt-5">
                    <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-plum-muted">
                      Selected Projects During Internship
                    </span>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {internship.selectedProjects.map((proj) => {
                        const selected = proj.id === activeInternProj?.id
                        return (
                          <button
                            key={proj.id}
                            type="button"
                            onClick={() => setSelectedInternProjId(proj.id)}
                            aria-pressed={selected}
                            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 ${
                              selected
                                ? 'bg-plum text-cream shadow-xs'
                                : 'border border-plum/12 bg-cream text-plum-soft hover:bg-peach-soft/70 hover:text-plum'
                            }`}
                          >
                            {proj.name}
                          </button>
                        )
                      })}
                    </div>

                    {activeInternProj && (
                      <div
                        key={activeInternProj.id}
                        className="owl-bubble-in mt-3.5 rounded-2xl border border-plum/8 bg-cream p-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="font-display text-sm font-semibold text-plum">
                            {activeInternProj.name}
                          </p>
                          {activeInternProj.href && (
                            <a
                              href={activeInternProj.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-full border border-plum/12 bg-cream-soft px-3 py-1 text-[11px] font-semibold text-plum transition-colors hover:bg-plum hover:text-cream"
                            >
                              <ExternalLink className="h-3 w-3" aria-hidden="true" />
                              <span>Live Website</span>
                              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                        <p className="mt-1 text-sm leading-relaxed text-plum-soft">
                          {activeInternProj.summary}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: COMPETITIONS & TRAINING */}
            {tab === 'competitions' && (
              <div key="competitions" className="owl-bubble-in mt-7 grid gap-4 sm:grid-cols-2">
                {competitions.map((comp) => (
                  <article
                    key={comp.id}
                    className="flex flex-col justify-between rounded-[1.5rem] border border-plum/10 bg-cream-soft/92 p-5 shadow-[var(--shadow-editorial)]"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-plum-muted">
                          {comp.event}
                        </span>
                        <span className="font-mono text-xs font-semibold text-plum-muted">
                          {comp.year}
                        </span>
                      </div>

                      <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-plum">
                        {comp.project}
                      </h3>

                      {comp.roleBadge && (
                        <span className="mt-2 inline-block rounded-full bg-lavender-soft px-2.5 py-0.5 text-[11px] font-semibold text-plum">
                          {comp.roleBadge}
                        </span>
                      )}

                      <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-plum-soft sm:text-[13px]">
                        {comp.contributions.map((point) => (
                          <li key={point} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-lavender" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {comp.links && comp.links.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-2 border-t border-plum/8 pt-3">
                        {comp.links.map((link) => (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full border border-plum/12 bg-cream px-3 py-1 text-[11px] font-semibold text-plum transition-colors hover:bg-plum hover:text-cream"
                          >
                            {link.kind === 'repository' ? (
                              <GitHubIcon className="h-3 w-3" aria-hidden="true" />
                            ) : (
                              <ExternalLink className="h-3 w-3" aria-hidden="true" />
                            )}
                            <span>{link.label}</span>
                            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            )}

            {/* TAB 3: ORGANIZATIONAL & COMMITTEE EXPERIENCE */}
            {tab === 'organizations' && (
              <div key="organizations" className="owl-bubble-in relative mt-7 pl-7 sm:pl-9">
                <div
                  aria-hidden="true"
                  className="absolute bottom-3 left-[6px] top-3 w-[2px] rounded-full bg-gradient-to-b from-plum via-lavender to-pink sm:left-[7px]"
                />
                <ol className="flex flex-col gap-4">
                  {organizations.map((org) => (
                    <li key={org.id} className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-7 top-5 h-3.5 w-3.5 rounded-full bg-mint ring-4 ring-mint-soft sm:-left-9"
                      />
                      <div className="rounded-2xl border border-plum/10 bg-cream-soft/92 p-4.5 shadow-2xs">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="font-display text-base font-semibold text-plum sm:text-lg">
                            {org.role}
                          </h3>
                          <span className="font-mono text-xs font-semibold text-plum-muted">
                            {org.period}
                          </span>
                        </div>
                        <p className="text-xs font-semibold text-plum-soft sm:text-sm">
                          {org.organization}
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-plum-soft">
                          {org.summary}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>

          {/* Right column: Calm cosmic moon & real CV milestone summary (no owl) */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <Reveal delay={0.1}>
              <div className="relative">
                <StickerTag
                  tilt="-rotate-3"
                  className="absolute -left-2 -top-3 z-20 bg-lavender-soft text-plum"
                >
                  <StarMark className="h-2.5 w-2.5 text-violet" />
                  Journey Log
                </StickerTag>

                <StickerTag
                  tilt="rotate-2"
                  className="absolute -right-2 top-8 z-20 bg-butter-soft text-plum"
                >
                  DPUPK · UNDIP
                </StickerTag>

                <div className="relative overflow-hidden rounded-[2rem] border border-plum/10 bg-cream-soft/92 p-7 pb-6 shadow-[var(--shadow-editorial)]">
                  <StarMark className="animate-star-pulse pointer-events-none absolute right-8 top-8 h-3 w-3 text-butter" />

                  <div className="relative z-10 flex flex-col items-center">
                    <FlaggedMoon className="w-full max-w-[260px]" />

                    <p className="mt-2 text-center text-xs font-medium leading-relaxed text-plum-soft">
                      {tab === 'internship'
                        ? 'DPUPK UNDIP Internship (Jun – Sep 2026) — 4 institutional web projects shipped & tested.'
                        : tab === 'competitions'
                          ? 'National tech & UX competitions representing Universitas Diponegoro and building collaborative platforms.'
                          : 'Leadership, fundraising, event organizing, and campus community involvement.'}
                    </p>

                    <div className="mt-4 grid w-full grid-cols-3 gap-2 border-t border-plum/8 pt-4 text-center">
                      <button
                        type="button"
                        onClick={() => setTab('internship')}
                        className={`rounded-xl px-2 py-2 transition-colors ${
                          tab === 'internship'
                            ? 'bg-pink-soft ring-1 ring-plum/15'
                            : 'bg-pink-soft/60 hover:bg-pink-soft'
                        }`}
                      >
                        <span className="block font-display text-base font-semibold text-plum">
                          4
                        </span>
                        <span className="block text-[10px] font-semibold text-plum-muted">
                          Intern Apps
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setTab('competitions')}
                        className={`rounded-xl px-2 py-2 transition-colors ${
                          tab === 'competitions'
                            ? 'bg-lavender-soft ring-1 ring-plum/15'
                            : 'bg-lavender-soft/60 hover:bg-lavender-soft'
                        }`}
                      >
                        <span className="block font-display text-base font-semibold text-plum">
                          {competitions.length}
                        </span>
                        <span className="block text-[10px] font-semibold text-plum-muted">
                          Competitions
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setTab('organizations')}
                        className={`rounded-xl px-2 py-2 transition-colors ${
                          tab === 'organizations'
                            ? 'bg-mint-soft ring-1 ring-plum/15'
                            : 'bg-mint-soft/60 hover:bg-mint-soft'
                        }`}
                      >
                        <span className="block font-display text-base font-semibold text-plum">
                          {organizations.length}
                        </span>
                        <span className="block text-[10px] font-semibold text-plum-muted">
                          Campus Roles
                        </span>
                      </button>
                    </div>
                  </div>

                  <div className="relative z-10 mt-4 flex items-center justify-between gap-2 border-t border-plum/10 pt-3.5 font-mono text-[10.5px] tracking-[0.06em] text-plum-muted">
                    <span>FIG. 02 · {tab.toUpperCase()}</span>
                    <span className="shrink-0">UNDIP · ID</span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
