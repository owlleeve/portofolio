import { useCallback, useEffect, useLayoutEffect, useRef } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  ExternalLink,
  Sparkles,
  X,
} from 'lucide-react'
import { GitHubIcon } from '../ui/SocialIcons'
import { projects } from '../../data'
import { useReducedMotion } from '../../hooks/useMediaQuery'
import { gsap } from '../../lib/gsap'
import type { Project } from '../../types'
import { PastelPlanet } from '../ui/SpaceDecor'
import { StarMark } from '../ui/StarMark'
import { getPlanetTheme } from './planetThemes'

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
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const closingRef = useRef(false)
  const reducedMotion = useReducedMotion()

  const theme = getPlanetTheme(project.id)
  const Icon = theme.icon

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
      .to(panelRef.current, {
        y: 18,
        scale: 0.97,
        autoAlpha: 0,
        duration: 0.25,
        ease: 'power2.in',
      })
      .to(
        rootRef.current,
        { autoAlpha: 0, duration: 0.22, ease: 'power2.inOut' },
        0.04,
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
    closingRef.current = false
    const panel = panelRef.current
    if (!panel) return

    panel.scrollTo({ top: 0, behavior: 'auto' })

    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        panel,
        { y: 20, scale: 0.98, autoAlpha: 0 },
        {
          y: 0,
          scale: 1,
          autoAlpha: 1,
          duration: 0.35,
          ease: 'power3.out',
          clearProps: 'transform,opacity,visibility',
        },
      )
    })

    return () => media.revert()
  }, [project.id])

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-detail-title"
      data-lenis-prevent
      onClick={(event) => {
        if (event.target === rootRef.current) requestClose()
      }}
      className="fixed inset-0 z-[115] flex items-center justify-center bg-plum/35 p-3 backdrop-blur-md sm:p-6"
    >
      <div
        ref={panelRef}
        className="detail-scroll relative max-h-[92vh] w-full max-w-[820px] overflow-y-auto rounded-[2rem] border border-plum/12 bg-cream shadow-2xl"
      >
        {/* Sticky modal header */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-plum/8 bg-cream/92 px-5 py-4 backdrop-blur-md sm:px-8">
          <span className="inline-flex items-center gap-2 font-display text-sm font-semibold text-plum-soft">
            <StarMark className="h-3.5 w-3.5 text-butter" />
            Planet {project.index} · Project Details
          </span>

          <button
            ref={closeRef}
            type="button"
            onClick={requestClose}
            aria-label="Close project details"
            className="grid h-9 w-9 place-items-center rounded-full border border-plum/12 bg-cream-soft text-plum transition-colors hover:bg-pink-soft"
          >
            <X className="h-4.5 w-4.5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 sm:p-8">
          {/* Top banner with planet visual */}
          <div className="relative overflow-hidden rounded-[1.75rem] border border-plum/8 bg-gradient-to-br from-lavender-soft/65 via-cream-soft to-pink-soft/55 p-6 sm:p-8">
            <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center">
              <div className="animate-float-slow relative grid h-32 w-32 shrink-0 place-items-center sm:h-36 sm:w-36">
                <PastelPlanet
                  palette={theme.palette}
                  ring={theme.ring}
                  ringTilt={theme.ringTilt}
                  className="h-full w-full drop-shadow-[0_14px_22px_rgba(56,44,67,0.18)]"
                />
                <span className="pointer-events-none absolute grid h-12 w-12 place-items-center rounded-2xl bg-cream/90 text-plum shadow-sm">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
              </div>

              <div className="text-center sm:text-left">
                <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                  <span
                    className={`rounded-full px-3.5 py-1 text-xs font-bold text-plum ${theme.pillBg}`}
                  >
                    {project.category}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-cream/90 px-3 py-1 text-xs font-bold text-plum-muted">
                    <Calendar className="h-3 w-3" aria-hidden="true" />
                    {project.year ?? 'Year to be confirmed'}
                  </span>
                </div>

                <h2
                  id="project-detail-title"
                  className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-plum sm:text-4xl"
                >
                  {project.name}
                </h2>
              </div>
            </div>
          </div>

          {/* Body content */}
          <div className="mt-6 grid gap-6 md:grid-cols-12">
            <div className="md:col-span-7">
              <h3 className="font-display text-sm font-bold uppercase tracking-[0.12em] text-plum-muted">
                Overview
              </h3>
              <p className="mt-2.5 text-base leading-[1.75] text-plum-soft">
                {project.description}
              </p>

              {project.note && (
                <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-butter bg-butter-soft/75 p-4 text-sm font-semibold text-plum-soft">
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-peach" aria-hidden="true" />
                  <span>{project.note}</span>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-5 md:col-span-5">
              <div>
                <h3 className="font-display text-sm font-bold uppercase tracking-[0.12em] text-plum-muted">
                  Technologies
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.tags.length > 0 ? (
                    project.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`rounded-full border px-3 py-1 text-xs font-bold text-plum ${theme.chipBg}`}
                      >
                        {tag}
                      </span>
                    ))
                  ) : (
                    <span className="rounded-full border border-dashed border-plum/20 bg-cream-soft px-3 py-1 text-xs font-semibold text-plum-muted">
                      Stack to be documented
                    </span>
                  )}
                </div>
              </div>

              <div>
                <h3 className="font-display text-sm font-bold uppercase tracking-[0.12em] text-plum-muted">
                  Links
                </h3>
                <div className="mt-2.5 flex flex-col gap-2.5">
                  {project.links.length > 0 ? (
                    project.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={
                          link.kind === 'demo'
                            ? 'btn-plum w-full px-4 py-2.5 text-sm'
                            : 'btn-lavender w-full px-4 py-2.5 text-sm'
                        }
                      >
                        {link.kind === 'repository' ? (
                          <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        )}
                        <span>{link.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ))
                  ) : (
                    <span className="rounded-2xl border border-dashed border-plum/18 bg-cream-soft px-4 py-2.5 text-xs font-semibold text-plum-muted">
                      Repository &amp; demo not yet published
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Previous / Next navigation */}
          <div className="mt-8 grid grid-cols-2 gap-3 border-t border-plum/10 pt-6">
            <button
              type="button"
              onClick={() => onNavigate(previous)}
              className="group flex items-center gap-3 rounded-2xl border border-plum/10 bg-cream-soft p-3 text-left transition-colors hover:bg-lavender-soft/60"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-cream text-plum shadow-xs">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-[11px] font-bold text-plum-muted">
                  Previous
                </span>
                <span className="block truncate font-display text-sm font-bold text-plum">
                  {previous.name}
                </span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate(next)}
              className="group flex items-center justify-end gap-3 rounded-2xl border border-plum/10 bg-cream-soft p-3 text-right transition-colors hover:bg-pink-soft/60"
            >
              <span className="min-w-0">
                <span className="block text-[11px] font-bold text-plum-muted">
                  Next
                </span>
                <span className="block truncate font-display text-sm font-bold text-plum">
                  {next.name}
                </span>
              </span>
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-cream text-plum shadow-xs">
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
