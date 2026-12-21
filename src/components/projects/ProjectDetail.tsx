import { useCallback, useEffect, useLayoutEffect, useRef } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react'
import { projects } from '../../data'
import type { Project } from '../../types'
import { gsap } from '../../lib/gsap'
import { useReducedMotion } from '../../hooks/useMediaQuery'
import { ProjectArtwork } from '../ui/ProjectArtwork'
import { StarMark } from '../ui/StarMark'

interface ProjectDetailProps {
  project: Project
  onClose: () => void
  onNavigate: (project: Project) => void
}

export function ProjectDetail({
  project,
  onClose,
  onNavigate,
}: ProjectDetailProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const closingRef = useRef(false)
  const reducedMotion = useReducedMotion()

  const index = projects.findIndex((item) => item.id === project.id)
  const previous = index > 0 ? projects[index - 1] : projects[projects.length - 1]
  const next = index < projects.length - 1 ? projects[index + 1] : projects[0]

  const requestClose = useCallback(() => {
    if (closingRef.current) return
    closingRef.current = true

    if (reducedMotion) {
      onClose()
      return
    }

    gsap
      .timeline({ onComplete: onClose })
      .to('[data-detail-content]', {
        y: 18,
        autoAlpha: 0,
        duration: 0.35,
        ease: 'power2.in',
      })
      .to(
        rootRef.current,
        { autoAlpha: 0, duration: 0.45, ease: 'power2.inOut' },
        0.06,
      )
  }, [onClose, reducedMotion])

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null
    const frame = window.requestAnimationFrame(() => {
      closeRef.current?.focus({ preventScroll: true })
    })

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        requestClose()
      }
    }

    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('keydown', onKeyDown)
      previousFocus?.focus({ preventScroll: true })
    }
  }, [requestClose])

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return

    root.scrollTo({ top: 0, behavior: 'auto' })

    const media = gsap.matchMedia()

    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('[data-detail-reveal]', {
        y: 30,
        autoAlpha: 0,
        duration: 0.9,
        stagger: 0.055,
        ease: 'power3.out',
      })
    })

    return () => media.revert()
  }, [project.id])

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-detail-title"
      className="fixed inset-0 z-[115] overflow-y-auto bg-void detail-scroll"
      data-lenis-prevent
    >
      <div className="min-h-full">
        <div className="sticky top-0 z-20 border-b border-white/10 bg-void/90 backdrop-blur-xl">
          <div className="shell flex items-center justify-between gap-4 py-4">
            <span className="flex items-center gap-2.5 font-mono text-[9px] uppercase tracking-[0.2em] text-smoke">
              <StarMark className="h-2.5 w-2.5 text-lime" />
              ({project.index}) Project detail
            </span>
            <button
              ref={closeRef}
              type="button"
              onClick={requestClose}
              className="group flex items-center gap-2.5 font-mono text-[9px] uppercase tracking-[0.2em] text-chalk transition-colors hover:text-lime sm:text-[10px]"
            >
              Close
              <span className="grid h-8 w-8 place-items-center border border-white/15 transition-colors duration-300 group-hover:border-lime/60">
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </button>
          </div>
        </div>

        <div data-detail-content className="shell pb-20 pt-9 sm:pb-28 sm:pt-14">
          <div data-detail-reveal className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[9px] uppercase tracking-[0.2em] text-dim">
            <span className="text-lime">{project.category}</span>
            <span className="h-px w-6 bg-white/20" />
            <span>{project.year ?? 'Year to be confirmed'}</span>
          </div>

          <h1
            id="project-detail-title"
            data-detail-reveal
            className="mt-5 max-w-[1400px] text-[clamp(2.9rem,8.5vw,8.5rem)] font-medium uppercase leading-[0.83] tracking-[-0.055em] text-chalk"
          >
            {project.name}
          </h1>

          <div
            data-detail-reveal
            className="mt-9 aspect-[4/3] w-full max-w-[900px] overflow-hidden border border-white/12 bg-panel"
          >
            <ProjectArtwork
              variant={project.artwork}
              className="h-full w-full"
            />
          </div>

          <div className="mt-10 grid gap-10 border-t border-white/12 pt-8 md:grid-cols-12 md:gap-6">
            <div className="md:col-span-7">
              <p className="max-w-[58ch] text-[17px] leading-[1.65] text-chalk/85 sm:text-[21px]">
                {project.description}
              </p>

              {project.note && (
                <p className="mt-7 flex max-w-lg items-start gap-2.5 border-l border-lime/50 pl-4 font-mono text-[9.5px] uppercase leading-relaxed tracking-[0.14em] text-smoke">
                  <StarMark className="mt-0.5 h-2.5 w-2.5 shrink-0 text-lime" />
                  {project.note}
                </p>
              )}
            </div>

            <dl className="grid gap-6 md:col-span-4 md:col-start-9">
              <div>
                <dt className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-dim">
                  Stack
                </dt>
                <dd className="mt-2.5 flex flex-wrap gap-x-2.5 gap-y-1.5 text-[12px] uppercase tracking-[0.08em] text-smoke">
                  {project.tags.length > 0 ? (
                    project.tags.map((tag) => (
                      <span key={tag} className="flex items-center gap-2.5">
                        {tag}
                        <StarMark className="h-1.5 w-1.5 text-lime/70" />
                      </span>
                    ))
                  ) : (
                    <span className="border-b border-dashed border-white/20 pb-0.5 font-mono text-[9px] uppercase tracking-[0.14em]">
                      To be documented
                    </span>
                  )}
                </dd>
              </div>

              <div>
                <dt className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-dim">
                  Links
                </dt>
                <dd className="mt-2.5 flex flex-col items-start gap-2.5">
                  {project.links.length > 0 ? (
                    project.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link inline-flex items-center gap-2 text-[13px] text-chalk transition-colors hover:text-lime"
                      >
                        <span className="border-b border-white/25 pb-0.5 transition-colors group-hover/link:border-lime">
                          {link.label}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" aria-hidden="true" />
                      </a>
                    ))
                  ) : (
                    <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-dim">
                      Not yet available
                    </span>
                  )}
                </dd>
              </div>

              <div>
                <dt className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-dim">
                  Year
                </dt>
                <dd className="mt-2.5 text-[13px] text-smoke">
                  {project.year ?? 'To be confirmed'}
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-16 grid gap-4 border-t border-white/12 pt-8 sm:grid-cols-2 sm:gap-6">
            <button
              type="button"
              onClick={() => onNavigate(previous)}
              className="group flex items-center gap-4 text-left"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center border border-white/15 transition-colors duration-300 group-hover:border-lime/60 group-hover:text-lime">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>
                <span className="block font-mono text-[8px] uppercase tracking-[0.2em] text-dim">
                  Previous project
                </span>
                <span className="mt-1 block text-[15px] uppercase tracking-[-0.01em] text-chalk transition-colors group-hover:text-lime">
                  {previous.name}
                </span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate(next)}
              className="group flex items-center justify-end gap-4 text-right sm:text-right"
            >
              <span>
                <span className="block font-mono text-[8px] uppercase tracking-[0.2em] text-dim">
                  Next project
                </span>
                <span className="mt-1 block text-[15px] uppercase tracking-[-0.01em] text-chalk transition-colors group-hover:text-lime">
                  {next.name}
                </span>
              </span>
              <span className="grid h-10 w-10 shrink-0 place-items-center border border-white/15 transition-colors duration-300 group-hover:border-lime/60 group-hover:text-lime">
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
