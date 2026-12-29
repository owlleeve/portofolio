import { ArrowRight, ArrowUpRight, ExternalLink, Users } from 'lucide-react'
import { projects } from '../../data'
import type { Project } from '../../types'
import { GitHubIcon } from '../ui/SocialIcons'
import { PastelPlanet } from '../ui/SpaceDecor'
import { getPlanetTheme } from './planetThemes'

interface ProjectListProps {
  onOpen: (project: Project) => void
}

function getDemoLink(project?: Project) {
  return project?.links.find((l) => l.kind === 'demo')
}

function getRepoLink(project?: Project) {
  return project?.links.find((l) => l.kind === 'repository')
}

/** Custom pastel mobile UI preview for Featured TandaIU spotlight */
function TandaIUVisualPreview() {
  return (
    <div className="relative flex h-full min-h-[260px] w-full flex-col justify-between overflow-hidden rounded-[1.5rem] border border-plum/10 bg-gradient-to-br from-pink-soft via-cream-soft to-lavender-soft/75 p-5 sm:min-h-[300px] sm:p-6">
      <svg
        viewBox="0 0 420 260"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <circle cx="310" cy="115" r="92" stroke="#F5B8C8" strokeWidth="1.5" strokeDasharray="5 6" />
        <circle cx="310" cy="115" r="56" stroke="#C8B6F0" strokeWidth="1.25" />
      </svg>

      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-plum/10 bg-cream/92 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-plum">
          <span className="h-2 w-2 rounded-full bg-pink" />
          React Native · Expo
        </span>
        <span className="font-mono text-[11px] font-semibold text-plum-muted">
          01 / FEATURED
        </span>
      </div>

      {/* Mini attendance state workflow mockup */}
      <div className="relative z-10 my-4 flex items-center justify-between gap-4">
        <div className="w-full max-w-[215px] space-y-2 rounded-2xl border border-plum/10 bg-cream/95 p-3 shadow-xs">
          <div className="flex items-center justify-between border-b border-plum/8 pb-1.5">
            <span className="font-display text-xs font-semibold text-plum">
              Session Check-In
            </span>
            <span className="rounded-full bg-mint-soft px-2 py-0.5 font-mono text-[9px] font-bold text-plum">
              VALIDATED
            </span>
          </div>
          <div className="space-y-1.5 text-[10.5px]">
            <div className="flex items-center justify-between rounded-lg bg-pink-soft/60 px-2.5 py-1">
              <span className="font-semibold text-plum">Local State</span>
              <span className="font-mono text-[9px] text-plum-muted">SYNC</span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-lavender-soft/65 px-2.5 py-1">
              <span className="font-semibold text-plum">Duplicate Guard</span>
              <span className="font-mono text-[9px] text-plum-muted">ACTIVE</span>
            </div>
          </div>
        </div>

        <div className="relative grid h-24 w-24 shrink-0 place-items-center sm:h-28 sm:w-28">
          <PastelPlanet palette="pink" ring ringTilt={-18} className="h-full w-full" />
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-plum/10 pt-3 font-mono text-[10px] tracking-[0.08em] text-plum-muted">
        <span>TANDAIU · TEAM PROJECT</span>
        <span>2026</span>
      </div>
    </div>
  )
}

export function ProjectList({ onOpen }: ProjectListProps) {
  const [lead, second, third, fourth, fifth, ...rest] = projects

  const secondTheme = second ? getPlanetTheme(second.id) : null
  const thirdTheme = third ? getPlanetTheme(third.id) : null
  const fourthTheme = fourth ? getPlanetTheme(fourth.id) : null
  const fifthTheme = fifth ? getPlanetTheme(fifth.id) : null
  const SecondIcon = secondTheme?.icon
  const ThirdIcon = thirdTheme?.icon
  const FourthIcon = fourthTheme?.icon
  const FifthIcon = fifthTheme?.icon

  const leadDemo = getDemoLink(lead)
  const leadRepo = getRepoLink(lead)
  const secondDemo = getDemoLink(second)
  const thirdDemo = getDemoLink(third)
  const fourthDemo = getDemoLink(fourth)
  const fifthDemo = getDemoLink(fifth)

  return (
    <div className="space-y-6">
      {/* 1. FEATURED PROJECT SPOTLIGHT (TandaIU) */}
      {lead && (
        <article className="pastel-surface group overflow-hidden rounded-[2rem] p-4 sm:p-6">
          <div className="grid items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
            <div
              onClick={() => onOpen(lead)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  onOpen(lead)
                }
              }}
              aria-label={`Open ${lead.name} details`}
              className="cursor-pointer transition-transform duration-300 group-hover:scale-[1.01] lg:col-span-6"
            >
              <TandaIUVisualPreview />
            </div>

            <div className="flex flex-col justify-between py-1 lg:col-span-6">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-pink-soft px-3 py-1 text-xs font-semibold text-plum">
                    Featured Project
                  </span>
                  {lead.teamProject && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-lavender-soft px-2.5 py-1 text-[11px] font-semibold text-plum">
                      <Users className="h-3 w-3" aria-hidden="true" />
                      Team Project
                    </span>
                  )}
                  <span className="font-mono text-xs text-plum-muted">
                    {lead.year}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-3xl font-semibold tracking-[-0.02em] text-plum sm:text-[2.05rem]">
                  {lead.name}
                </h3>
                <p className="text-sm font-semibold text-plum-muted">
                  {lead.subtitle}
                </p>

                <ul className="mt-3.5 space-y-1.5 text-sm leading-relaxed text-plum-soft">
                  {lead.contributions.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-pink" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {lead.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-plum/10 bg-cream px-3 py-1 text-xs font-semibold text-plum"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-plum/10 pt-5">
                {leadDemo && (
                  <a
                    href={leadDemo.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-plum px-5 py-2.5 text-sm"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{leadDemo.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => onOpen(lead)}
                  className="btn-lavender px-4 py-2.5 text-sm"
                >
                  <span>View Contributions</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                {leadRepo && (
                  <a
                    href={leadRepo.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-plum/12 bg-cream px-4 py-2.5 text-sm font-semibold text-plum transition-colors hover:bg-lavender-soft"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Repository</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </article>
      )}

      {/* 2. ASYMMETRIC ROW: Ruvana (7 cols) + FuriosaRacing (5 cols) */}
      {(second || third) && (
        <div className="grid gap-5 lg:grid-cols-12">
          {second && secondTheme && SecondIcon && (
            <article className="pastel-surface group flex flex-col justify-between overflow-hidden rounded-[1.75rem] p-6 text-left transition-all duration-300 hover:-translate-y-1 sm:flex-row sm:items-center sm:gap-6 lg:col-span-7">
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[11px] font-semibold text-plum-muted">
                    {second.index}
                  </span>
                  <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-plum ${secondTheme.pillBg}`}>
                    {second.category}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-cream px-2 py-0.5 text-[10.5px] font-semibold text-plum-muted">
                    <Users className="h-2.5 w-2.5" aria-hidden="true" />
                    Team · {second.year}
                  </span>
                </div>

                <h3 className="mt-2.5 font-display text-2xl font-semibold text-plum">
                  {second.name}
                </h3>
                <p className="text-xs font-semibold text-plum-muted">
                  {second.subtitle}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-plum-soft">
                  {second.contributions[1] ?? second.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {second.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-plum/10 bg-cream px-2.5 py-0.5 text-[11px] font-medium text-plum-soft"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-plum/10 pt-3.5">
                  {secondDemo && (
                    <a
                      href={secondDemo.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-plum px-3.5 py-1.5 text-xs"
                    >
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      <span>{secondDemo.label}</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => onOpen(second)}
                    className="inline-flex items-center gap-1 rounded-full border border-plum/12 bg-cream px-3.5 py-1.5 text-xs font-semibold text-plum transition-colors hover:bg-mint-soft"
                  >
                    <span>Details</span>
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Mini campus damage-reporting UI preview */}
              <button
                type="button"
                onClick={() => onOpen(second)}
                aria-label={`Inspect ${second.name} details`}
                className="mt-5 flex shrink-0 flex-col justify-between rounded-[1.5rem] border border-plum/12 bg-gradient-to-b from-mint-soft/85 to-cream-soft p-3.5 text-left shadow-xs transition-transform duration-300 hover:scale-[1.02] sm:mt-0 sm:w-44"
              >
                <div className="flex items-center justify-between border-b border-plum/8 pb-2">
                  <span className="font-mono text-[9px] font-bold text-plum">
                    RUVANA
                  </span>
                  <span className="h-2 w-2 rounded-full bg-mint" />
                </div>
                <div className="my-3 space-y-1.5">
                  <div className="rounded-xl bg-cream px-2.5 py-1.5">
                    <span className="block text-[10px] font-semibold text-plum">
                      Damage Report
                    </span>
                    <span className="font-mono text-[8.5px] text-plum-muted">
                      SUBMIT → TRACK
                    </span>
                  </div>
                  <div className="rounded-xl bg-cream/85 px-2.5 py-1.5">
                    <span className="block text-[10px] font-medium text-plum-soft">
                      Workflow QA
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-1">
                  <div className="relative grid h-8 w-8 place-items-center transition-transform duration-300 group-hover:scale-110">
                    <PastelPlanet palette={secondTheme.palette} ring={secondTheme.ring} className="h-full w-full" craters={false} />
                    <SecondIcon className="pointer-events-none absolute h-3.5 w-3.5 text-plum" aria-hidden="true" />
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-plum">
                    Inspect
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </button>
            </article>
          )}

          {third && thirdTheme && ThirdIcon && (
            <article className="group relative flex flex-col justify-between overflow-hidden rounded-[1.75rem] border border-plum/10 bg-peach-soft/85 p-6 text-left shadow-[var(--shadow-editorial)] transition-all duration-300 hover:-translate-y-1 lg:col-span-5">
              {/* Subtle 3D track & checkpoint diagram */}
              <svg
                viewBox="0 0 240 96"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute right-2 top-2 w-40 opacity-55"
              >
                <path
                  d="M 18 76 C 62 22, 148 22, 222 68"
                  stroke="#382C43"
                  strokeOpacity="0.28"
                  strokeWidth="2"
                  strokeDasharray="5 5"
                />
                <circle cx="78" cy="36" r="5" fill="#FFF9EF" stroke="#382C43" strokeOpacity="0.3" />
                <circle cx="164" cy="40" r="5" fill="#FFE59A" stroke="#382C43" strokeOpacity="0.3" />
              </svg>

              <div className="relative z-10 flex items-start justify-between gap-3">
                <div className="relative grid h-14 w-14 place-items-center transition-transform duration-300 group-hover:scale-105">
                  <PastelPlanet palette={thirdTheme.palette} ring={thirdTheme.ring} className="h-full w-full" />
                  <span className="pointer-events-none absolute grid h-6.5 w-6.5 place-items-center rounded-lg bg-cream/92 text-plum">
                    <ThirdIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>

                {thirdDemo ? (
                  <a
                    href={thirdDemo.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${third.name} live website`}
                    className="grid h-9 w-9 place-items-center rounded-full bg-cream text-plum transition-colors hover:bg-plum hover:text-cream"
                  >
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpen(third)}
                    aria-label={`Open ${third.name} details`}
                    className="grid h-9 w-9 place-items-center rounded-full bg-cream text-plum transition-colors hover:bg-plum hover:text-cream"
                  >
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>

              <div className="relative z-10 mt-4">
                <span className="font-mono text-[11px] font-semibold text-plum-muted">
                  {third.index} · Team Project · {third.year}
                </span>
                <h3 className="mt-1 font-display text-2xl font-semibold text-plum">
                  {third.name}
                </h3>
                <p className="text-xs font-semibold text-plum-muted">
                  {third.subtitle}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-plum-soft">
                  {third.contributions[0]}
                </p>
              </div>

              <div className="relative z-10 mt-4 space-y-3 border-t border-plum/10 pt-3">
                <div className="flex flex-wrap gap-1.5">
                  {third.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-cream/90 px-2.5 py-0.5 text-[11px] font-semibold text-plum"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {thirdDemo && (
                    <a
                      href={thirdDemo.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-plum px-3.5 py-1.5 text-xs"
                    >
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      <span>{thirdDemo.label}</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => onOpen(third)}
                    className="inline-flex items-center gap-1 rounded-full bg-cream px-3.5 py-1.5 text-xs font-semibold text-plum transition-colors hover:bg-cream-soft"
                  >
                    <span>Details</span>
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          )}
        </div>
      )}

      {/* 3. DEPLOYED WEB APPS ROW: Board-Game (6 cols) + Owlleeve Journal (6 cols) */}
      {(fourth || fifth) && (
        <div className="grid gap-5 lg:grid-cols-12">
          {fourth && fourthTheme && FourthIcon && (
            <article className="pastel-surface group flex flex-col justify-between overflow-hidden rounded-[1.75rem] p-6 text-left transition-all duration-300 hover:-translate-y-1 lg:col-span-6">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] font-semibold text-plum-muted">
                      {fourth.index}
                    </span>
                    <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-plum ${fourthTheme.pillBg}`}>
                      {fourth.category}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-cream px-2 py-0.5 text-[10.5px] font-semibold text-plum-muted">
                      <Users className="h-2.5 w-2.5" aria-hidden="true" />
                      DPUPK · {fourth.year}
                    </span>
                  </div>

                  <div className="relative grid h-12 w-12 shrink-0 place-items-center transition-transform duration-300 group-hover:scale-105">
                    <PastelPlanet palette={fourthTheme.palette} ring={fourthTheme.ring} ringTilt={fourthTheme.ringTilt} className="h-full w-full" />
                    <span className="pointer-events-none absolute grid h-6 w-6 place-items-center rounded-lg bg-cream/92 text-plum">
                      <FourthIcon className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>

                <h3 className="mt-2 font-display text-2xl font-semibold text-plum">
                  {fourth.name}
                </h3>
                <p className="text-xs font-semibold text-plum-muted">
                  {fourth.subtitle}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-plum-soft">
                  {fourth.description}
                </p>
              </div>

              <div className="mt-4 space-y-3 border-t border-plum/10 pt-3.5">
                <div className="flex flex-wrap gap-1.5">
                  {fourth.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-plum/10 bg-cream px-2.5 py-0.5 text-[11px] font-medium text-plum-soft"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {fourthDemo && (
                    <a
                      href={fourthDemo.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-plum px-3.5 py-1.5 text-xs"
                    >
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      <span>{fourthDemo.label}</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => onOpen(fourth)}
                    className="inline-flex items-center gap-1 rounded-full border border-plum/12 bg-cream px-3.5 py-1.5 text-xs font-semibold text-plum transition-colors hover:bg-lavender-soft"
                  >
                    <span>Details</span>
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          )}

          {fifth && fifthTheme && FifthIcon && (
            <article className="group relative flex flex-col justify-between overflow-hidden rounded-[1.75rem] border border-plum/10 bg-butter-soft/75 p-6 text-left shadow-[var(--shadow-editorial)] transition-all duration-300 hover:-translate-y-1 lg:col-span-6">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] font-semibold text-plum-muted">
                      {fifth.index}
                    </span>
                    <span className="rounded-full bg-cream/90 px-2.5 py-0.5 text-[11px] font-semibold text-plum">
                      {fifth.category}
                    </span>
                    <span className="font-mono text-[11px] text-plum-muted">
                      · Personal · {fifth.year}
                    </span>
                  </div>

                  <div className="relative grid h-12 w-12 shrink-0 place-items-center transition-transform duration-300 group-hover:scale-105">
                    <PastelPlanet palette={fifthTheme.palette} ring={fifthTheme.ring} ringTilt={fifthTheme.ringTilt} className="h-full w-full" />
                    <span className="pointer-events-none absolute grid h-6 w-6 place-items-center rounded-lg bg-cream/92 text-plum">
                      <FifthIcon className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>

                <h3 className="mt-2 font-display text-2xl font-semibold text-plum">
                  {fifth.name}
                </h3>
                <p className="text-xs font-semibold text-plum-muted">
                  {fifth.subtitle}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-plum-soft">
                  {fifth.description}
                </p>
              </div>

              <div className="mt-4 space-y-3 border-t border-plum/10 pt-3.5">
                <div className="flex flex-wrap gap-1.5">
                  {fifth.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-cream/90 px-2.5 py-0.5 text-[11px] font-semibold text-plum"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {fifthDemo && (
                    <a
                      href={fifthDemo.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-plum px-3.5 py-1.5 text-xs"
                    >
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      <span>{fifthDemo.label}</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => onOpen(fifth)}
                    className="inline-flex items-center gap-1 rounded-full bg-cream px-3.5 py-1.5 text-xs font-semibold text-plum transition-colors hover:bg-cream-soft"
                  >
                    <span>Details</span>
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          )}
        </div>
      )}

      {/* 4. HORIZONTAL BANNER(S) FOR REMAINING PROJECTS (e.g. BPI Challenge 2017 Analyzer) */}
      {rest.map((project) => {
        const theme = getPlanetTheme(project.id)
        const Icon = theme.icon
        const demo = getDemoLink(project)

        return (
          <article
            key={project.id}
            className="pastel-surface group flex w-full flex-col justify-between gap-5 rounded-[1.75rem] p-6 text-left transition-all duration-300 hover:-translate-y-0.5 lg:flex-row lg:items-center"
          >
            <div className="flex items-start gap-4 sm:items-center">
              <div className="relative grid h-16 w-16 shrink-0 place-items-center transition-transform duration-300 group-hover:scale-105">
                <PastelPlanet palette={theme.palette} ring={theme.ring} ringTilt={theme.ringTilt} className="h-full w-full" />
                <span className="pointer-events-none absolute grid h-7 w-7 place-items-center rounded-lg bg-cream/92 text-plum">
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[11px] font-semibold text-plum-muted">
                    {project.index}
                  </span>
                  <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-plum ${theme.pillBg}`}>
                    {project.category}
                  </span>
                  <span className="font-mono text-[11px] text-plum-muted">
                    · {project.teamProject ? 'Team Project' : 'Personal'} · {project.year}
                  </span>
                </div>

                <h3 className="mt-1.5 font-display text-xl font-semibold text-plum sm:text-2xl">
                  {project.name}
                </h3>
                <p className="mt-1 max-w-[64ch] text-sm leading-relaxed text-plum-soft">
                  {project.contributions[0] ?? project.description}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 lg:flex-col lg:items-end">
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-plum/10 bg-cream px-2.5 py-0.5 text-[11px] font-medium text-plum-soft"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {demo && (
                  <a
                    href={demo.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-plum px-3.5 py-1.5 text-xs"
                  >
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    <span>{demo.label}</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => onOpen(project)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-plum/12 bg-cream px-3.5 py-1.5 text-xs font-semibold text-plum transition-colors hover:bg-lavender-soft"
                >
                  <span>View Details</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>
        )
      })}
    </div>
  )
}
