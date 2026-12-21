import { useState } from 'react'
import { ModeToggle } from '../components/projects/ModeToggle'
import { OrbitGallery } from '../components/projects/OrbitGallery'
import { ProjectList } from '../components/projects/ProjectList'
import { Reveal } from '../components/ui/Reveal'
import { StarMark } from '../components/ui/StarMark'
import type { Project, ProjectViewMode } from '../types'

interface WorksProps {
  onOpen: (project: Project) => void
}

export function Works({ onOpen }: WorksProps) {
  const [mode, setMode] = useState<ProjectViewMode>('spiral')

  return (
    <section
      id="works"
      className="relative overflow-hidden bg-gradient-to-b from-cream via-lavender-soft/35 to-cream py-16 sm:py-24 lg:py-28"
    >
      <div className="shell relative z-10">
        <Reveal>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-lavender-soft px-3.5 py-1 text-xs font-bold text-plum">
                <StarMark className="h-3 w-3 text-lavender" />
                <span>Selected Orbit</span>
              </div>

              <h2 className="mt-3 font-display text-[clamp(2.25rem,5vw,3.4rem)] font-bold leading-[1.06] tracking-[-0.025em] text-plum">
                My Projects
              </h2>
              <p className="mt-2 text-base font-medium text-plum-soft sm:text-[17px]">
                A collection of things I&apos;ve built — each orbiting as its own little planet.
              </p>
            </div>

            <div className="self-start sm:self-end">
              <ModeToggle mode={mode} onChange={setMode} />
            </div>
          </div>
        </Reveal>

        <div className="mt-8 sm:mt-10">
          {mode === 'spiral' ? (
            <OrbitGallery
              onOpen={onOpen}
              onSwitchToList={() => setMode('list')}
            />
          ) : (
            <ProjectList onOpen={onOpen} />
          )}
        </div>
      </div>
    </section>
  )
}
