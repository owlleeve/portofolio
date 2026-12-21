import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { projects } from '../../data'
import { useReducedMotion } from '../../hooks/useMediaQuery'
import type { Project } from '../../types'
import { PastelPlanet } from '../ui/SpaceDecor'
import { getPlanetTheme } from './planetThemes'

interface OrbitGalleryProps {
  onOpen: (project: Project) => void
  onSwitchToList: () => void
}

export function OrbitGallery({ onOpen, onSwitchToList }: OrbitGalleryProps) {
  const reducedMotion = useReducedMotion()
  const [angleOffset, setAngleOffset] = useState(0.28)
  const [paused, setPaused] = useState(false)
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [activeMobileIndex, setActiveMobileIndex] = useState(0)
  const carouselRef = useRef<HTMLDivElement>(null)

  const activeProject =
    projects.find((p) => p.id === hoveredId) ?? projects[0]

  useEffect(() => {
    if (reducedMotion || paused || hoveredId !== null) return

    let frameId = 0
    let lastTime = performance.now()

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000)
      lastTime = now
      setAngleOffset((prev) => (prev + dt * 0.11) % (Math.PI * 2))
      frameId = window.requestAnimationFrame(tick)
    }

    frameId = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(frameId)
  }, [reducedMotion, paused, hoveredId])

  const scrollCarouselTo = (index: number) => {
    const clamped = (index + projects.length) % projects.length
    setActiveMobileIndex(clamped)
    const container = carouselRef.current
    if (!container) return
    const card = container.children[clamped] as HTMLElement | undefined
    card?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
  }

  const handleMobileScroll = () => {
    const container = carouselRef.current
    if (!container) return
    const center = container.scrollLeft + container.clientWidth / 2
    let closest = 0
    let minDist = Infinity
    Array.from(container.children).forEach((child, idx) => {
      const el = child as HTMLElement
      const elCenter = el.offsetLeft + el.clientWidth / 2
      const dist = Math.abs(center - elCenter)
      if (dist < minDist) {
        minDist = dist
        closest = idx
      }
    })
    setActiveMobileIndex(closest)
  }

  return (
    <div>
      {/* DESKTOP ORBIT STAGE (md and up) */}
      <div className="hidden md:block">
        <div className="relative rounded-[2rem] border border-plum/10 bg-cream-soft/85 px-6 py-8 lg:px-10">
          <div className="relative mx-auto h-[420px] w-full max-w-[960px] lg:h-[460px]">
            {/* Refined orbital tracks */}
            <svg
              viewBox="0 0 960 460"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              <ellipse
                cx="480"
                cy="228"
                rx="402"
                ry="146"
                transform="rotate(-5 480 228)"
                stroke="#C8B6F0"
                strokeWidth="1.75"
                strokeDasharray="6 7"
                opacity="0.85"
              />
              <ellipse
                cx="480"
                cy="228"
                rx="300"
                ry="104"
                transform="rotate(-5 480 228)"
                stroke="#F5B8C8"
                strokeWidth="1.25"
                opacity="0.55"
              />
            </svg>

            {/* Calm center focal readout */}
            <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
              <div className="max-w-[260px] px-4 py-3 text-center">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-plum-muted">
                  {activeProject.category}
                </p>
                <p className="mt-1 font-display text-lg font-semibold text-plum">
                  {activeProject.name}
                </p>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-plum-soft">
                  {activeProject.description}
                </p>
                <p className="mt-2.5 text-[11px] font-medium text-plum-muted">
                  Select a planet to view details
                </p>
              </div>
            </div>

            {/* Orbiting project planets */}
            {projects.map((project, idx) => {
              const theme = getPlanetTheme(project.id)
              const Icon = theme.icon
              const theta = angleOffset + (idx / projects.length) * Math.PI * 2
              const tiltRad = (-5 * Math.PI) / 180
              const rx = 41.5
              const ry = 31.5
              const rawX = Math.cos(theta) * rx
              const rawY = Math.sin(theta) * ry
              const x = 50 + rawX * Math.cos(tiltRad) - rawY * Math.sin(tiltRad)
              const y = 49 + rawX * Math.sin(tiltRad) + rawY * Math.cos(tiltRad)

              const depth = (Math.sin(theta) + 1) / 2
              const isHovered = hoveredId === project.id
              const scale = isHovered ? 1.12 : 0.85 + depth * 0.25
              const zIndex = isHovered ? 40 : Math.round(15 + depth * 20)

              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onOpen(project)}
                  onMouseEnter={() => setHoveredId(project.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onFocus={() => setHoveredId(project.id)}
                  onBlur={() => setHoveredId(null)}
                  aria-label={`Open project ${project.name}`}
                  style={{
                    left: `${x}%`,
                    top: `${y}%`,
                    transform: `translate(-50%, -50%) scale(${scale})`,
                    zIndex,
                  }}
                  className="group absolute flex flex-col items-center focus:outline-none"
                >
                  <span className="relative grid h-24 w-24 place-items-center transition-transform duration-300 lg:h-[104px] lg:w-[104px]">
                    <PastelPlanet
                      palette={theme.palette}
                      ring={theme.ring}
                      ringTilt={theme.ringTilt}
                      className="h-full w-full drop-shadow-[0_10px_16px_rgba(56,44,67,0.12)] transition-all duration-300 group-hover:drop-shadow-[0_14px_22px_rgba(56,44,67,0.2)]"
                    />
                    <span className="pointer-events-none absolute grid h-8 w-8 place-items-center rounded-xl bg-cream/90 text-plum">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </span>

                  <span
                    className={`-mt-1.5 rounded-full border px-3 py-1 text-center transition-colors duration-200 ${
                      isHovered
                        ? 'border-plum bg-plum text-cream'
                        : 'border-plum/10 bg-cream/95 text-plum'
                    }`}
                  >
                    <span className="block whitespace-nowrap text-xs font-semibold leading-tight">
                      {project.name}
                    </span>
                  </span>
                </button>
              )
            })}
          </div>

          <div className="relative z-20 mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-plum/8 pt-5">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                className="inline-flex items-center gap-1.5 rounded-full border border-plum/12 bg-cream px-3.5 py-1.5 text-xs font-semibold text-plum transition-colors hover:bg-lavender-soft"
              >
                {paused ? (
                  <>
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    Resume Orbit
                  </>
                ) : (
                  <>
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    Pause Orbit
                  </>
                )}
              </button>

              <span className="text-xs font-medium text-plum-muted">
                {projects.length} projects in orbit · hover to inspect
              </span>
            </div>

            <button
              type="button"
              onClick={onSwitchToList}
              className="btn-lavender px-4 py-2 text-xs sm:text-sm"
            >
              <span>View All Projects</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE PLANET CAROUSEL (below md) */}
      <div className="md:hidden">
        <div
          ref={carouselRef}
          onScroll={handleMobileScroll}
          className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 pt-1"
        >
          {projects.map((project) => {
            const theme = getPlanetTheme(project.id)
            const Icon = theme.icon

            return (
              <article
                key={project.id}
                className="flex w-[84vw] max-w-[330px] shrink-0 snap-center flex-col justify-between rounded-3xl border border-plum/10 bg-cream-soft p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-plum-muted">
                      {project.category}
                    </span>
                    <span className="font-mono text-xs font-semibold text-plum-muted">
                      {project.index}
                    </span>
                  </div>

                  <div className="relative mx-auto my-5 grid h-28 w-28 place-items-center">
                    <PastelPlanet
                      palette={theme.palette}
                      ring={theme.ring}
                      ringTilt={theme.ringTilt}
                      className="h-full w-full"
                    />
                    <span className="pointer-events-none absolute grid h-10 w-10 place-items-center rounded-2xl bg-cream/90 text-plum">
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="text-center font-display text-xl font-semibold text-plum">
                    {project.name}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-center text-sm leading-relaxed text-plum-soft">
                    {project.description}
                  </p>

                  {project.tags.length > 0 && (
                    <div className="mt-4 flex flex-wrap justify-center gap-1.5">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-plum/10 bg-cream px-2.5 py-0.5 text-[11px] font-medium text-plum-soft"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onOpen(project)}
                  className="btn-plum mt-5 w-full py-2.5 text-sm"
                >
                  <span>View Details</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </article>
            )
          })}
        </div>

        <div className="mt-2 flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5">
            {projects.map((project, idx) => (
              <button
                key={project.id}
                type="button"
                aria-label={`Show ${project.name}`}
                onClick={() => scrollCarouselTo(idx)}
                className={`h-2 rounded-full transition-all duration-200 ${
                  idx === activeMobileIndex
                    ? 'w-6 bg-plum'
                    : 'w-2 bg-plum/20'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollCarouselTo(activeMobileIndex - 1)}
              aria-label="Previous project planet"
              className="grid h-9 w-9 place-items-center rounded-full border border-plum/12 bg-cream-soft text-plum"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollCarouselTo(activeMobileIndex + 1)}
              aria-label="Next project planet"
              className="grid h-9 w-9 place-items-center rounded-full border border-plum/12 bg-cream-soft text-plum"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
