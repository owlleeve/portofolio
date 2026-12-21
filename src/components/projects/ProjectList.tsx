import { ArrowUpRight } from 'lucide-react'
import { projects } from '../../data'
import type { Project } from '../../types'
import { PastelPlanet } from '../ui/SpaceDecor'
import { getPlanetTheme } from './planetThemes'

interface ProjectListProps {
  onOpen: (project: Project) => void
}

export function ProjectList({ onOpen }: ProjectListProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:gap-5">
      {projects.map((project, idx) => {
        const theme = getPlanetTheme(project.id)
        const Icon = theme.icon
        const isWide = idx === 0

        return (
          <button
            key={project.id}
            type="button"
            onClick={() => onOpen(project)}
            className={`pastel-surface group flex flex-col justify-between gap-4 rounded-[2rem] p-5 text-left transition-all duration-300 hover:-translate-y-1 sm:p-6 ${
              isWide ? 'md:col-span-2 md:flex-row md:items-center md:gap-8' : ''
            }`}
          >
            <div
              className={`flex items-start gap-4 ${
                isWide ? 'md:items-center md:gap-6' : ''
              }`}
            >
              {/* Planet badge */}
              <div className="relative grid h-20 w-20 shrink-0 place-items-center transition-transform duration-300 group-hover:scale-105 sm:h-24 sm:w-24">
                <PastelPlanet
                  palette={theme.palette}
                  ring={theme.ring}
                  ringTilt={theme.ringTilt}
                  className="h-full w-full drop-shadow-[0_10px_14px_rgba(56,44,67,0.14)]"
                />
                <span className="pointer-events-none absolute grid h-8 w-8 place-items-center rounded-xl bg-cream/90 text-plum shadow-xs">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full px-3 py-0.5 text-[11px] font-bold text-plum ${theme.pillBg}`}
                  >
                    {project.category}
                  </span>
                  {project.year && (
                    <span className="text-xs font-bold text-plum-muted">
                      {project.year}
                    </span>
                  )}
                </div>

                <h3 className="mt-2 font-display text-xl font-bold text-plum transition-colors group-hover:text-plum/85 sm:text-2xl">
                  {project.name}
                </h3>

                <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-plum-soft">
                  {project.description}
                </p>

                {project.tags.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-plum/10 bg-cream px-2.5 py-0.5 text-[11px] font-bold text-plum-soft"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-plum/8 pt-3 md:border-0 md:pt-0">
              <span className="font-mono text-xs font-bold text-plum-muted md:hidden">
                Planet {project.index}
              </span>
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-lavender-soft text-plum transition-all duration-200 group-hover:bg-plum group-hover:text-cream">
                <ArrowUpRight className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
            </div>
          </button>
        )
      })}
    </div>
  )
}
