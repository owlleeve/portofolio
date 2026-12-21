import { useCallback, useEffect, useLayoutEffect, useRef } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  ExternalLink,
  Image as ImageIcon,
  Users,
  X,
} from 'lucide-react'
import { projects } from '../../data'
import { useReducedMotion } from '../../hooks/useMediaQuery'
import { gsap } from '../../lib/gsap'
import type { Project } from '../../types'
import { GitHubIcon } from '../ui/SocialIcons'
import { ProjectOrbitArtifact } from './ProjectOrbitArtifact'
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
        y: 10,
        scale: 0.96,
        autoAlpha: 0,
        duration: 0.2,
        ease: 'power2.in',
      })
      .to(
        rootRef.current,
        { autoAlpha: 0, duration: 0.18, ease: 'power2.inOut' },
        0.03,
      )
  }, [onClose, reducedMotion])

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      closeRef.current?.focus({ preventScroll: true })
    })

    const getFocusable = () => {
      const panel = panelRef.current
      if (!panel) return []
      return Array.from(
        panel.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((el) => el.offsetParent !== null)
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        requestClose()
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        onNavigate(previous)
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        onNavigate(next)
      } else if (event.key === 'Tab') {
        const focusable = getFocusable()
        if (focusable.length === 0) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        const active = document.activeElement as HTMLElement | null

        if (event.shiftKey) {
          if (!active || active === first || !panelRef.current?.contains(active)) {
            event.preventDefault()
            last.focus()
          }
        } else if (!active || active === last || !panelRef.current?.contains(active)) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [requestClose, onNavigate, previous, next])

  useLayoutEffect(() => {
    closingRef.current = false
    const panel = panelRef.current
    if (!panel) return

    panel.scrollTo({ top: 0, behavior: 'auto' })

    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        panel,
        { y: 12, scale: 0.95, autoAlpha: 0 },
        {
          y: 0,
          scale: 1,
          autoAlpha: 1,
          duration: 0.28,
          ease: 'power2.out',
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
      className="fixed inset-0 z-[115] flex items-center justify-center bg-plum/30 p-3 backdrop-blur-sm sm:p-6"
    >
      <div
        ref={panelRef}
        className="detail-scroll relative max-h-[88vh] w-full max-w-[680px] overflow-y-auto rounded-[1.75rem] border border-plum/12 bg-cream-soft shadow-[0_24px_60px_-20px_rgba(56,44,67,0.34)]"
      >
        {/* Header bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-plum/8 bg-cream/95 px-5 py-4 backdrop-blur-md sm:px-8">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-plum-muted">
              Planet {project.index} / {projects.length.toString().padStart(2, '0')}
            </span>
            <span className="hidden rounded-full border border-plum/10 bg-cream-soft px-2 py-0.5 font-mono text-[10px] text-plum-muted sm:inline">
              ← / → switch
            </span>
          </div>

          <button
            ref={closeRef}
            type="button"
            onClick={requestClose}
            aria-label="Close project details"
            className="grid h-9 w-9 place-items-center rounded-full border border-plum/12 bg-cream-soft text-plum transition-colors hover:bg-lavender-soft"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 sm:p-8">
          {/* Top summary with bespoke project artifact preview */}
          <div className="flex flex-col items-center gap-6 border-b border-plum/10 pb-7 sm:flex-row sm:items-center">
            <div className="shrink-0">
              <ProjectOrbitArtifact
                projectId={project.id}
                size="preview"
                active
              />
            </div>

            <div className="text-center sm:text-left">
              <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                <span
                  className={`rounded-full px-3 py-0.5 text-xs font-semibold text-plum ${theme.pillBg}`}
                >
                  {project.category}
                </span>
                {project.teamProject && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-lavender-soft px-2.5 py-0.5 text-xs font-semibold text-plum">
                    <Users className="h-3 w-3" aria-hidden="true" />
                    Team Project
                  </span>
                )}
                <span className="inline-flex items-center gap-1 text-xs font-medium text-plum-muted">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  {project.year}
                </span>
              </div>

              <h2
                id="project-detail-title"
                className="mt-2.5 font-display text-3xl font-semibold tracking-[-0.02em] text-plum sm:text-4xl"
              >
                {project.name}
              </h2>
              <p className="mt-1 text-sm font-medium text-plum-soft">
                {project.subtitle}
              </p>
            </div>
          </div>

          {/* Project visual preview slot (real screenshot when provided, clear honest placeholder otherwise) */}
          {project.preview && (
            <figure className="mt-6 overflow-hidden rounded-[1.35rem] border border-plum/10 bg-cream/85">
              {project.preview.src ? (
                <img
                  src={project.preview.src}
                  alt={project.preview.alt}
                  loading="lazy"
                  className="aspect-[16/9] w-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center justify-center gap-2.5 bg-gradient-to-br from-cream via-cream-soft to-lavender-soft/45 px-5 py-7 text-center sm:py-8">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-plum/10 bg-cream px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-plum-muted">
                    <ImageIcon className="h-3 w-3 text-plum-soft" aria-hidden="true" />
                    Visual Preview Pending
                  </span>
                  <p className="max-w-[44ch] text-sm font-semibold text-plum">
                    {project.preview.caption}
                  </p>
                  <p className="max-w-[48ch] font-mono text-[11px] text-plum-muted">
                    {project.preview.pendingLabel}
                  </p>
                </div>
              )}
              {project.preview.src && (
                <figcaption className="border-t border-plum/8 px-4 py-2 text-xs font-medium text-plum-muted">
                  {project.preview.caption}
                </figcaption>
              )}
            </figure>
          )}

          {/* Details */}
          <div className="mt-7 grid gap-8 md:grid-cols-12">
            <div className="md:col-span-7">
              <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-plum-muted">
                Overview
              </h3>
              <p className="mt-2.5 text-[15px] leading-[1.75] text-plum-soft">
                {project.description}
              </p>

              {project.contributions.length > 0 && (
                <div className="mt-6">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-plum-muted">
                    My Contributions
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-[14.5px] leading-[1.7] text-plum-soft">
                    {project.contributions.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lavender" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.note && (
                <p className="mt-5 border-l-2 border-lavender pl-4 text-sm text-plum-muted">
                  {project.note}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-6 md:col-span-5">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-plum-muted">
                  Technologies
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {project.tags.length > 0 ? (
                    project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-plum/10 bg-cream-soft px-3 py-1 text-xs font-medium text-plum"
                      >
                        {tag}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs font-medium text-plum-muted">
                      Stack to be documented
                    </span>
                  )}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-plum-muted">
                  Links
                </h3>
                <div className="mt-2.5 flex flex-col gap-2">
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
                    <span className="text-xs font-medium text-plum-muted">
                      Repository &amp; demo not yet published
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Previous / Next */}
          <div className="mt-8 grid grid-cols-2 gap-3 border-t border-plum/10 pt-6">
            <button
              type="button"
              onClick={() => onNavigate(previous)}
              className="group flex items-center gap-3 rounded-2xl p-2.5 text-left transition-colors hover:bg-cream-soft"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-plum/12 bg-cream text-plum">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-[11px] font-medium text-plum-muted">
                  Previous
                </span>
                <span className="block truncate font-display text-sm font-semibold text-plum">
                  {previous.name}
                </span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate(next)}
              className="group flex items-center justify-end gap-3 rounded-2xl p-2.5 text-right transition-colors hover:bg-cream-soft"
            >
              <span className="min-w-0">
                <span className="block text-[11px] font-medium text-plum-muted">
                  Next
                </span>
                <span className="block truncate font-display text-sm font-semibold text-plum">
                  {next.name}
                </span>
              </span>
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-plum/12 bg-cream text-plum">
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
