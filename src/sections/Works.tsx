import { useState } from 'react'
import { ModeToggle } from '../components/projects/ModeToggle'
import { OrbitGallery } from '../components/projects/OrbitGallery'
import { ProjectList } from '../components/projects/ProjectList'
import { Reveal } from '../components/ui/Reveal'
import type { Project, ProjectViewMode } from '../types'

interface WorksProps {
  onOpen: (project: Project) => void
}

export function Works({ onOpen }: WorksProps) {
  const [mode, setMode] = useState<ProjectViewMode>('spiral')

  return (
    <section
      id="works"
      className="relative border-t border-plum/8 bg-cream-soft/55 py-20 sm:py-28"
    >
      <div className="shell">
        <Reveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-end gap-5">
              {/* Grounded cosmic owl holding ringed planet */}
              <div className="hidden flex-col items-center sm:flex">
                <img
                  src="/illustrations/owl-projects.png"
                  alt="owlleeve cosmic owl mascot holding a ringed purple planet"
                  className="h-20 w-auto object-contain select-none lg:h-24"
                  loading="lazy"
                />
                <div
                  aria-hidden="true"
                  className="owl-ground-shadow -mt-1.5 h-2.5 w-16 rounded-full"
                />
              </div>

              <div>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-plum-muted">
                  02 / Projects
                </span>
                <h2 className="mt-1.5 font-display text-[clamp(2.15rem,4.5vw,3.15rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-plum">
                  Selected Works
                </h2>
                <p className="mt-2 max-w-[48ch] text-base font-medium text-plum-soft">
                  Each project orbits as its own planet — explore the constellation or browse the curated index.
                </p>
              </div>
            </div>

            <div className="flex items-end justify-between gap-4 sm:justify-end">
              <div className="flex flex-col items-center sm:hidden">
                <img
                  src="/illustrations/owl-projects.png"
                  alt="owlleeve cosmic owl mascot holding a ringed purple planet"
                  className="h-16 w-auto object-contain select-none"
                  loading="lazy"
                />
                <div
                  aria-hidden="true"
                  className="owl-ground-shadow -mt-1 h-2 w-12 rounded-full"
                />
              </div>
              <ModeToggle mode={mode} onChange={setMode} />
            </div>
          </div>
        </Reveal>

        <div className="mt-10">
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
