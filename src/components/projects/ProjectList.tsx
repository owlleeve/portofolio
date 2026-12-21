import { useLayoutEffect, useRef, useState } from 'react'
import { ArrowUpRight, Star } from 'lucide-react'
import type { Project, ProjectViewMode } from '../../types'
import { gsap } from '../../lib/gsap'
import { ProjectArtwork } from '../ui/ProjectArtwork'
import { ModeToggle } from './ModeToggle'
import { StarMark } from '../ui/StarMark'

interface ProjectListProps {
  projects: Project[]
  onOpen: (project: Project) => void
  onModeChange: (mode: ProjectViewMode) => void
}

export function ProjectList({
  projects,
  onOpen,
  onModeChange,
}: ProjectListProps) {
  const previewRef = useRef<HTMLDivElement>(null)
  const moveX = useRef<((value: number) => void) | null>(null)
  const moveY = useRef<((value: number) => void) | null>(null)
  const [previewProject, setPreviewProject] = useState(projects[0])
  const [previewVisible, setPreviewVisible] = useState(false)

  useLayoutEffect(() => {
    const element = previewRef.current
    if (!element) return

    gsap.set(element, {
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
    })

    moveX.current = gsap.quickTo(element, 'x', {
      duration: 0.5,
      ease: 'power3.out',
    })
    moveY.current = gsap.quickTo(element, 'y', {
      duration: 0.5,
      ease: 'power3.out',
    })
  }, [])

  const trackPointer = (clientX: number, clientY: number) => {
    const x = Math.min(clientX + 26, window.innerWidth - 330)
    const y = Math.min(
      Math.max(clientY - 190, 90),
      window.innerHeight - 300,
    )
    moveX.current?.(x)
    moveY.current?.(y)
  }

  return (
    <div className="shell pb-20 pt-8 sm:pb-24 sm:pt-10">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/12 pb-4">
        <ModeToggle mode="list" onChange={onModeChange} />
        <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-dim">
          Index 01 — {String(projects.length).padStart(2, '0')}
        </span>
      </div>

      <div className="mt-2 hidden grid-cols-12 gap-6 border-b border-white/10 pb-2 pt-4 font-mono text-[8px] uppercase tracking-[0.2em] text-dim md:grid">
        <span className="col-span-1">No.</span>
        <span className="col-span-5">Project</span>
        <span className="col-span-2">Category</span>
        <span className="col-span-1">Year</span>
        <span className="col-span-2">Technology</span>
        <span className="col-span-1 text-right">Open</span>
      </div>

      <ol>
        {projects.map((project) => (
          <li key={project.id}>
            <button
              type="button"
              data-cursor="view"
              onClick={() => onOpen(project)}
              onMouseEnter={() => {
                setPreviewProject(project)
                setPreviewVisible(true)
              }}
              onMouseLeave={() => setPreviewVisible(false)}
              onMouseMove={(event) =>
                trackPointer(event.clientX, event.clientY)
              }
              className="group grid w-full grid-cols-[2rem_1fr_auto] items-start gap-x-4 gap-y-2 border-b border-white/10 py-6 text-left transition-colors duration-300 hover:bg-white/[0.018] md:grid-cols-12 md:items-center md:gap-6 md:py-7"
              aria-label={`Open ${project.name} project`}
            >
              <span className="col-span-1 col-start-1 row-start-1 pt-1 font-mono text-[9px] uppercase tracking-[0.16em] text-lime md:col-start-1 md:pt-0 md:text-[10px]">
                {project.index}
              </span>

              <span className="col-span-1 col-start-2 row-start-1 min-w-0 md:col-span-5 md:col-start-2">
                <span className="block text-[clamp(1.8rem,4.5vw,4.3rem)] font-medium uppercase leading-[0.88] tracking-[-0.045em] text-chalk transition-[color,transform] duration-300 group-hover:translate-x-1.5 group-hover:text-lime">
                  {project.name}
                </span>
                <span className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[8px] uppercase tracking-[0.16em] text-dim md:hidden">
                  <span>{project.category}</span>
                  <span className="text-white/25">/</span>
                  <span>{project.year ?? 'Year to be confirmed'}</span>
                </span>
                <span className="mt-2 flex flex-wrap gap-x-2 gap-y-1 font-mono text-[8px] uppercase tracking-[0.14em] text-smoke md:hidden">
                  {project.tags.length > 0
                    ? project.tags.map((tag) => (
                        <span key={tag} className="flex items-center gap-2">
                          {tag}
                          <StarMark className="h-1.5 w-1.5 text-lime/60" />
                        </span>
                      ))
                    : 'Stack to be documented'}
                </span>
              </span>

              <span className="hidden text-[11px] leading-relaxed text-smoke md:col-span-2 md:col-start-7 md:block">
                {project.category}
              </span>
              <span className="hidden font-mono text-[9px] uppercase tracking-[0.12em] text-smoke md:col-span-1 md:col-start-9 md:block">
                {project.year ?? '—'}
              </span>
              <span className="hidden flex-wrap gap-x-1.5 gap-y-1 text-[10px] leading-relaxed text-dim md:col-span-2 md:col-start-10 md:flex">
                {project.tags.length > 0
                  ? project.tags.map((tag) => (
                      <span key={tag} className="flex items-center gap-1.5">
                        {tag}
                        <StarMark className="h-1 w-1 text-lime/50" />
                      </span>
                    ))
                  : 'To be documented'}
              </span>

              <span className="col-span-1 col-start-3 row-start-1 grid h-8 w-8 place-items-center border border-white/10 text-smoke transition-all duration-300 group-hover:border-lime/60 group-hover:text-lime md:col-span-1 md:col-start-12 md:row-start-auto md:ml-auto">
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </button>
          </li>
        ))}
      </ol>

      <div className="mt-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
        <p className="max-w-md font-mono text-[8px] uppercase leading-relaxed tracking-[0.16em] text-dim">
          Unconfirmed stacks, dates, and links are marked as pending rather than
          invented.
        </p>
        <span className="flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.16em] text-dim">
          <Star className="h-2.5 w-2.5 text-lime" aria-hidden="true" />
          Hover for a preview
        </span>
      </div>

      <div
        ref={previewRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[90] hidden w-[290px] lg:block"
      >
        <div
          className={`transition-[opacity,transform] duration-300 ${
            previewVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
          }`}
        >
          <div className="relative aspect-[4/3] overflow-hidden border border-white/15 bg-panel shadow-[0_24px_80px_rgba(0,0,0,0.55)]">
            <ProjectArtwork
              variant={previewProject.artwork}
              className="h-full w-full"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void/60 via-transparent to-transparent" />
            <span className="absolute bottom-2.5 left-3 font-mono text-[7.5px] uppercase tracking-[0.18em] text-chalk/70">
              {previewProject.category}
            </span>
          </div>
          <div className="flex items-center justify-between border border-t-0 border-white/15 bg-void/90 px-3 py-2">
            <span className="text-[11px] uppercase tracking-[-0.01em] text-chalk">
              {previewProject.name}
            </span>
            <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-lime">
              View
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
