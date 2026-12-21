import { useEffect, useLayoutEffect, useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import type { Project, ProjectViewMode } from '../../types'
import { gsap, ScrollTrigger } from '../../lib/gsap'
import { useMediaQuery, useReducedMotion } from '../../hooks/useMediaQuery'
import { ProjectArtwork } from '../ui/ProjectArtwork'
import { StarMark } from '../ui/StarMark'
import { ModeToggle } from './ModeToggle'

interface SpiralGalleryProps {
  projects: Project[]
  onOpen: (project: Project) => void
  onModeChange: (mode: ProjectViewMode) => void
}

interface ProjectPlaneProps {
  project: Project
  onOpen: (project: Project) => void
  className?: string
  spiral?: boolean
}

function ProjectPlane({
  project,
  onOpen,
  className = '',
  spiral = false,
}: ProjectPlaneProps) {
  return (
    <button
      type="button"
      onClick={() => onOpen(project)}
      data-cursor="view"
      data-spiral-card={spiral ? '' : undefined}
      aria-label={`Open ${project.name} project`}
      className={`group block text-left ${spiral ? 'absolute' : 'relative'} ${className}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden border border-white/12 bg-panel">
        <ProjectArtwork
          variant={project.artwork}
          className="h-full w-full transition-transform duration-700 ease-expo group-hover:scale-[1.04]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void/55 via-transparent to-transparent" />

        <span className="absolute left-3 top-3 font-mono text-[8px] uppercase tracking-[0.2em] text-chalk/70">
          ({project.index})
        </span>
        <span className="absolute right-3 top-3 grid h-7 w-7 place-items-center border border-white/15 bg-void/50 text-chalk opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
        </span>

        <span className="absolute bottom-3 left-3 flex items-center gap-2 font-mono text-[7.5px] uppercase tracking-[0.18em] text-chalk/60">
          <StarMark className="h-2 w-2 text-lime" />
          Abstract preview
        </span>
      </div>

      <div className="flex items-start justify-between gap-4 border border-t-0 border-white/12 bg-void/80 px-3.5 py-3 backdrop-blur-sm">
        <div className="min-w-0">
          <span className="block truncate text-[14px] font-medium uppercase tracking-[-0.01em] text-chalk transition-colors duration-300 group-hover:text-lime">
            {project.name}
          </span>
          <span className="mt-1 block truncate font-mono text-[7.5px] uppercase tracking-[0.18em] text-dim">
            {project.category}
          </span>
        </div>
        <span className="shrink-0 font-mono text-[8px] uppercase tracking-[0.12em] text-smoke">
          {project.year ?? '—'}
        </span>
      </div>
    </button>
  )
}

export function SpiralGallery({
  projects,
  onOpen,
  onModeChange,
}: SpiralGalleryProps) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const counterRef = useRef<HTMLSpanElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const isDesktop = useMediaQuery('(min-width: 768px)')
  const reducedMotion = useReducedMotion()
  const immersive = isDesktop && !reducedMotion

  useLayoutEffect(() => {
    if (!immersive) return

    const section = sectionRef.current
    const stage = stageRef.current
    if (!section || !stage) return

    const media = gsap.matchMedia()

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const cards = gsap.utils.toArray<HTMLElement>(
        '[data-spiral-card]',
        stage,
      )

      gsap.set(cards, {
        xPercent: -50,
        yPercent: -50,
        transformOrigin: '50% 50%',
        force3D: true,
      })

      const update = (progress: number) => {
        const width = window.innerWidth
        const radiusX = Math.min(width * 0.3, 500)
        const radiusZ = Math.min(width * 0.2, 300)
        const spread = Math.min(window.innerHeight * 0.072, 60)
        const turns = 1.35
        const count = cards.length
        let frontIndex = 0
        let frontDepth = -1

        cards.forEach((card, index) => {
          const base = (index / Math.max(count - 1, 1)) * Math.PI * 2 * turns
          const angle = base + progress * Math.PI * 2 * 0.92
          const depth = (Math.cos(angle) + 1) / 2

          if (depth > frontDepth) {
            frontDepth = depth
            frontIndex = index
          }

          const x = Math.sin(angle) * radiusX
          const y =
            (index - (count - 1) / 2) * spread +
            Math.sin(angle * 0.85) * 12 -
            progress * 26 +
            26
          const z = Math.cos(angle) * radiusZ
          const scale = 0.54 + depth * 0.54

          gsap.set(card, {
            x,
            y,
            z,
            scale,
            rotationX: Math.cos(angle) * 6,
            rotationY: -Math.sin(angle) * 24,
            rotationZ: Math.cos(angle * 1.4) * 4,
            opacity: 0.16 + depth * 0.84,
          })

          card.style.zIndex = String(Math.round(depth * 100))
        })

        if (counterRef.current) {
          counterRef.current.textContent = String(frontIndex + 1).padStart(
            2,
            '0',
          )
        }
        if (barRef.current) {
          barRef.current.style.transform = `scaleX(${progress})`
        }
        if (ringRef.current) {
          gsap.set(ringRef.current, { rotate: progress * 80 })
        }
      }

      update(0)

      const trigger = ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => update(self.progress),
      })

      const onResize = () => update(trigger.progress)
      window.addEventListener('resize', onResize)

      return () => {
        window.removeEventListener('resize', onResize)
        trigger.kill()
      }
    })

    return () => media.revert()
  }, [immersive, projects.length])

  useEffect(() => {
    if (!immersive) return
    const frame = window.requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => window.cancelAnimationFrame(frame)
  }, [immersive])

  if (!immersive) {
    return (
      <div className="shell pb-20 pt-8 sm:pb-24 sm:pt-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/12 pb-4">
          <ModeToggle mode="spiral" onChange={onModeChange} />
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-dim">
            {String(projects.length).padStart(2, '0')} projects
          </span>
        </div>

        <div className="no-scrollbar mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 md:grid md:grid-cols-2 md:overflow-visible lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectPlane
              key={project.id}
              project={project}
              onOpen={onOpen}
              className="w-[78vw] max-w-[360px] shrink-0 snap-center md:w-auto md:max-w-none"
            />
          ))}
        </div>

        <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.16em] text-dim md:hidden">
          Swipe to explore — tap a project to open
        </p>
      </div>
    )
  }

  return (
    <div ref={sectionRef} data-spiral-section className="relative h-[340vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        <div className="grid-lines pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[76vw] w-[76vw] max-h-[1050px] max-w-[1050px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(196,243,106,0.1)_0%,rgba(196,243,106,0.02)_42%,transparent_72%)]"
        />

        <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
          <div
            ref={ringRef}
            className="relative h-[58vw] max-h-[780px] w-[58vw] max-w-[780px] rounded-full border border-white/[0.055]"
          >
            <span className="absolute inset-[14%] rounded-full border border-dashed border-white/[0.06]" />
            <span className="absolute inset-[30%] rounded-full border border-lime/[0.09]" />
            <span className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime shadow-[0_0_30px_rgba(196,243,106,0.7)]" />
            <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime" />
            <span className="absolute bottom-0 left-1/2 h-1 w-1 -translate-x-1/2 translate-y-1/2 rounded-full bg-chalk/40" />
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 top-20 z-40 flex items-center justify-between px-5 sm:px-8 md:top-24">
          <div className="pointer-events-auto">
            <ModeToggle mode="spiral" onChange={onModeChange} />
          </div>
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-smoke sm:text-[10px]">
            <span ref={counterRef} data-spiral-counter className="text-lime">
              01
            </span>{' '}
            / {String(projects.length).padStart(2, '0')}
          </span>
        </div>

        <div
          ref={stageRef}
          className="absolute inset-0 z-10"
          style={{ perspective: '1600px' }}
        >
          {projects.map((project) => (
            <ProjectPlane
              key={project.id}
              project={project}
              onOpen={onOpen}
              spiral
              className="left-1/2 top-1/2 w-[clamp(200px,18vw,280px)] will-change-transform"
            />
          ))}
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-40 flex items-end justify-between gap-4 px-5 pb-5 sm:px-8 sm:pb-7">
          <span className="flex items-center gap-2 font-mono text-[8.5px] uppercase tracking-[0.18em] text-dim">
            <StarMark className="h-2 w-2 text-lime" />
            Scroll to orbit
          </span>

          <span className="hidden h-px w-32 bg-white/12 sm:block">
            <span
              ref={barRef}
              className="block h-full origin-left scale-x-0 bg-lime"
            />
          </span>

          <span className="text-right font-mono text-[8.5px] uppercase tracking-[0.18em] text-dim">
            Click a project to open
          </span>
        </div>
      </div>
    </div>
  )
}
