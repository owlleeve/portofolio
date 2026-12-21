import { ArrowUpRight } from 'lucide-react'
import { projects } from '../../data'
import type { Project } from '../../types'
import { PastelPlanet } from '../ui/SpaceDecor'
import { getPlanetTheme } from './planetThemes'

interface ProjectListProps {
  onOpen: (project: Project) => void
}

export function ProjectList({ onOpen }: ProjectListProps) {
  const featured = projects.filter((p) => p.featured)
  const archive = projects.filter((p) => !p.featured)

  return (
    <div className="space-y-10">
      {/* Featured works: editorial spotlight blocks */}
      <div className="grid gap-5 lg:grid-cols-3">
        {featured.map((project, idx) => {
          const theme = getPlanetTheme(project.id)
          const Icon = theme.icon

          return (
            <button
              key={project.id}
              type="button"
              onClick={() => onOpen(project)}
              className={`pastel-surface group flex flex-col justify-between overflow-hidden rounded-[1.75rem] text-left transition-all duration-300 hover:-translate-y-1 ${
                idx === 0 ? 'lg:col-span-2 lg:flex-row' : ''
              }`}
            >
              {/* Visual planet panel */}
              <div
                className={`relative flex flex-col items-center justify-center p-7 ${theme.pillBg} ${
                  idx === 0 ? 'lg:w-[40%] lg:shrink-0' : 'h-44'
                }`}
              >
                <span className="absolute left-5 top-4 font-mono text-[11px] font-semibold text-plum-muted">
                  {project.index}
                </span>

                <div className="relative grid h-24 w-24 place-items-center transition-transform duration-300 group-hover:scale-105">
                  <PastelPlanet
                    palette={theme.palette}
                    ring={theme.ring}
                    ringTilt={theme.ringTilt}
                    className="h-full w-full"
                  />
                  <span className="pointer-events-none absolute grid h-9 w-9 place-items-center rounded-xl bg-cream/92 text-plum">
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                </div>
              </div>

              {/* Project story & stack */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-plum-muted">
                      {project.category}
                      {project.year ? ` · ${project.year}` : ''}
                    </span>
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-plum/12 bg-cream text-plum transition-colors group-hover:border-plum group-hover:bg-plum group-hover:text-cream">
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-2xl font-semibold text-plum">
                    {project.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-plum-soft">
                    {project.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-plum/8 pt-4">
                  {project.tags.length > 0 ? (
                    project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-plum/10 bg-cream px-2.5 py-0.5 text-[11px] font-medium text-plum-soft"
                      >
                        {tag}
                      </span>
                    ))
                  ) : (
                    <span className="text-[11px] font-medium text-plum-muted">
                      {project.note ?? 'Details to be documented'}
                    </span>
                  )}
                </div>
              </div>
            </button>
          )
        })}
      </div>

      {/* Archive works: clean editorial index rows */}
      {archive.length > 0 && (
        <div>
          <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-plum-muted">
            More in the Archive
          </p>
          <div className="divide-y divide-plum/10 border-y border-plum/10">
            {archive.map((project) => {
              const theme = getPlanetTheme(project.id)
              const Icon = theme.icon

              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onOpen(project)}
                  className="group flex w-full items-center justify-between gap-4 py-4 text-left transition-colors hover:bg-cream-soft sm:px-3"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <span className="hidden w-6 shrink-0 font-mono text-xs text-plum-muted sm:block">
                      {project.index}
                    </span>
                    <div className="relative grid h-12 w-12 shrink-0 place-items-center transition-transform duration-200 group-hover:scale-105">
                      <PastelPlanet
                        palette={theme.palette}
                        ring={theme.ring}
                        ringTilt={theme.ringTilt}
                        className="h-full w-full"
                      />
                      <span className="pointer-events-none absolute grid h-5 w-5 place-items-center rounded-md bg-cream/90 text-plum">
                        <Icon className="h-3 w-3" aria-hidden="true" />
                      </span>
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                        <h3 className="font-display text-lg font-semibold text-plum">
                          {project.name}
                        </h3>
                        <span className="text-xs font-medium text-plum-muted">
                          {project.category}
                        </span>
                      </div>
                      <p className="truncate text-sm text-plum-soft">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-plum/12 text-plum transition-colors group-hover:border-plum group-hover:bg-plum group-hover:text-cream">
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
