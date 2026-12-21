import { useEffect, useState } from 'react'
import { projects } from '../data'
import type { Project, ProjectViewMode } from '../types'
import { ProjectList } from '../components/projects/ProjectList'
import { SpiralGallery } from '../components/projects/SpiralGallery'
import { SectionHeading } from '../components/ui/SectionHeading'
import { scrollToSection } from '../lib/smoothScroll'
import { ScrollTrigger } from '../lib/gsap'
import { StarMark } from '../components/ui/StarMark'

interface WorksProps {
  onOpen: (project: Project) => void
}

export function Works({ onOpen }: WorksProps) {
  const [mode, setMode] = useState<ProjectViewMode>('spiral')

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => window.cancelAnimationFrame(frame)
  }, [mode])

  const handleModeChange = (next: ProjectViewMode) => {
    if (next === mode) return
    setMode(next)
    window.setTimeout(() => scrollToSection('works'), 60)
  }

  return (
    <section
      id="works"
      aria-labelledby="works-title"
      className="relative border-t border-white/10 pt-16 sm:pt-20 lg:pt-24"
    >
      <div className="shell">
        <SectionHeading
          index="01"
          title="Selected Works"
          meta="Spatial / Index"
          id="works-title"
        />

        <div className="mt-7 grid gap-5 md:grid-cols-12 md:items-end sm:mt-9">
          <p className="max-w-xl text-[14px] leading-relaxed text-smoke sm:text-[15px] md:col-span-7">
            Seven projects across sustainability, mobile tools, institutional
            systems, and collaborative experiments. Move through the spiral or
            switch to the index.
          </p>
          <div className="flex items-center justify-between gap-4 font-mono text-[9px] uppercase tracking-[0.18em] text-dim md:col-span-4 md:col-start-9 md:justify-end">
            <span>{String(projects.length).padStart(2, '0')} projects</span>
            <span className="h-px w-8 bg-white/15" aria-hidden="true" />
            <span>Two views</span>
            <StarMark className="h-2.5 w-2.5 text-lime" />
          </div>
        </div>
      </div>

      <div className="mt-6 sm:mt-8">
        {mode === 'spiral' ? (
          <SpiralGallery
            projects={projects}
            onOpen={onOpen}
            onModeChange={handleModeChange}
          />
        ) : (
          <ProjectList
            projects={projects}
            onOpen={onOpen}
            onModeChange={handleModeChange}
          />
        )}
      </div>
    </section>
  )
}
