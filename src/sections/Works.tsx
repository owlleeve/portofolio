import { useState } from 'react'
import { ModeToggle } from '../components/projects/ModeToggle'
import { OrbitGallery } from '../components/projects/OrbitGallery'
import { ProjectList } from '../components/projects/ProjectList'
import { InteractiveOwl } from '../components/ui/InteractiveOwl'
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
      className="bg-atmo-projects relative overflow-hidden py-14 sm:py-20"
    >
      {/* Sweeping background orbital ring framing the blush pink Projects space */}
      <svg
        viewBox="0 0 1440 540"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-12 mx-auto w-full max-w-[1440px] opacity-60"
      >
        <ellipse
          cx="720"
          cy="270"
          rx="660"
          ry="190"
          transform="rotate(-7 720 270)"
          stroke="#C8B6F0"
          strokeWidth="1.75"
          strokeDasharray="6 9"
        />
      </svg>
      <StarMark className="animate-star-pulse pointer-events-none absolute left-[6%] top-20 h-4 w-4 text-butter" />
      <StarMark className="animate-star-pulse-alt pointer-events-none absolute right-[7%] bottom-20 h-3.5 w-3.5 text-lavender" />

      <div className="shell relative z-10">
        <Reveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-end gap-5">
              {/* Interactive grounded cosmic owl holding ringed planet */}
              <div className="hidden sm:block">
                <InteractiveOwl
                  src="/illustrations/owl-projects.png"
                  alt="owlleeve cosmic owl mascot holding a ringed purple planet"
                  messages={[
                    'Click any planet to inspect!',
                    'Try switching Orbit & List ✦',
                  ]}
                  idle="still"
                  bubblePosition="top-left"
                  imgClassName="h-20 w-auto object-contain select-none lg:h-24"
                  shadowClassName="owl-ground-shadow -mt-1.5 h-2.5 w-16 rounded-full"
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
              <div className="sm:hidden">
                <InteractiveOwl
                  src="/illustrations/owl-projects.png"
                  alt="owlleeve cosmic owl mascot holding a ringed purple planet"
                  messages={['Swipe planets below ✦']}
                  idle="still"
                  bubblePosition="top-left"
                  imgClassName="h-16 w-auto object-contain select-none"
                  shadowClassName="owl-ground-shadow -mt-1 h-2 w-12 rounded-full"
                />
              </div>

              <ModeToggle mode={mode} onChange={setMode} />
            </div>
          </div>
        </Reveal>

        <div key={mode} className="owl-bubble-in relative mt-8">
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
