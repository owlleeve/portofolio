import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { projects } from '../../data'
import { useReducedMotion } from '../../hooks/useMediaQuery'
import type { Project } from '../../types'
import { PastelPlanet } from '../ui/SpaceDecor'
import { StarMark } from '../ui/StarMark'
import { getPlanetTheme } from './planetThemes'

interface OrbitGalleryProps {
  onOpen: (project: Project) => void
  onSwitchToList: () => void
}

export function OrbitGallery({ onOpen, onSwitchToList }: OrbitGalleryProps) {
  const reducedMotion = useReducedMotion()
  const [angleOffset, setAngleOffset] = useState(0.25)
  const [paused, setPaused] = useState(false)
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [activeMobileIndex, setActiveMobileIndex] = useState(0)
  const carouselRef = useRef<HTMLDivElement>(null)

  const activeProject =
    projects.find((p) => p.id === hoveredId) ?? projects[0]

  // Gentle orbital animation for desktop
  useEffect(() => {
    if (reducedMotion || paused || hoveredId !== null) return

    let frameId = 0
    let lastTime = performance.now()

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000)
      lastTime = now
      setAngleOffset((prev) => (prev + dt * 0.14) % (Math.PI * 2))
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
        <div className="pastel-surface relative overflow-hidden rounded-[2.25rem] px-6 py-8 lg:px-10 lg:py-10">
          {/* Soft pastel nebula inside stage */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-lavender/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 -right-16 h-72 w-72 rounded-full bg-pink/25 blur-3xl"
          />

          {/* Orbit canvas */}
          <div className="relative mx-auto h-[430px] w-full max-w-[980px] lg:h-[470px]">
            {/* Tilted orbital track SVGs */}
            <svg
              viewBox="0 0 980 460"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              <ellipse
                cx="490"
                cy="228"
                rx="410"
                ry="148"
                transform="rotate(-5 490 228)"
                stroke="#C8B6F0"
                strokeWidth="2.5"
                strokeDasharray="7 8"
                opacity="0.78"
              />
              <ellipse
                cx="490"
                cy="228"
                rx="325"
                ry="112"
                transform="rotate(-5 490 228)"
                stroke="#F5B8C8"
                strokeWidth="1.8"
                opacity="0.48"
              />
              <ellipse
                cx="490"
                cy="228"
                rx="455"
                ry="168"
                transform="rotate(-5 490 228)"
                stroke="#FFE59A"
                strokeWidth="1.5"
                opacity="0.5"
              />
            </svg>

            {/* Decorative stars */}
            <StarMark className="animate-twinkle pointer-events-none absolute left-10 top-10 h-5 w-5 text-butter" />
            <StarMark className="animate-twinkle-delayed pointer-events-none absolute right-14 top-12 h-4 w-4 text-pink" />
            <StarMark className="animate-twinkle pointer-events-none absolute bottom-12 left-16 h-4 w-4 text-lavender" />
            <StarMark className="animate-twinkle-delayed pointer-events-none absolute bottom-10 right-20 h-5 w-5 text-butter" />

            {/* Center spotlight summary for hovered/active planet */}
            <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
              <div className="max-w-[270px] rounded-3xl border border-plum/8 bg-cream/85 px-5 py-4 text-center backdrop-blur-sm">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-plum-muted">
                  {activeProject.category}
                </p>
                <p className="mt-1 font-display text-lg font-bold text-plum">
                  {activeProject.name}
                </p>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-plum-soft">
                  {activeProject.description}
                </p>
                <p className="mt-2 text-[11px] font-bold text-plum/65">
                  Click any planet to open details ✦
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

              // Depth factor: front (sin > 0) feels closer & larger
              const depth = (Math.sin(theta) + 1) / 2
              const isHovered = hoveredId === project.id
              const scale = isHovered ? 1.16 : 0.84 + depth * 0.28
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
                  <span className="relative grid h-24 w-24 place-items-center transition-transform duration-300 lg:h-28 lg:w-28">
                    <PastelPlanet
                      palette={theme.palette}
                      ring={theme.ring}
                      ringTilt={theme.ringTilt}
                      className="h-full w-full drop-shadow-[0_14px_20px_rgba(56,44,67,0.16)] transition-all duration-300 group-hover:drop-shadow-[0_18px_26px_rgba(56,44,67,0.26)]"
                    />
                    <span className="pointer-events-none absolute grid h-9 w-9 place-items-center rounded-2xl bg-cream/85 text-plum shadow-sm backdrop-blur-xs">
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                  </span>

                  <span
                    className={`-mt-2 rounded-2xl border px-3.5 py-1.5 text-center shadow-sm transition-all duration-200 ${
                      isHovered
                        ? 'border-plum/20 bg-plum text-cream'
                        : 'border-plum/10 bg-cream-soft/95 text-plum'
                    }`}
                  >
                    <span className="block whitespace-nowrap font-display text-xs font-bold leading-tight lg:text-[13px]">
                      {project.name}
                    </span>
                    <span
                      className={`block whitespace-nowrap text-[10px] font-semibold ${
                        isHovered ? 'text-cream/80' : 'text-plum-muted'
                      }`}
                    >
                      {project.category.split('·')[0].trim()}
                    </span>
                  </span>
                </button>
              )
            })}
          </div>

          {/* Orbit stage footer controls */}
          <div className="relative z-20 mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-plum/8 pt-5">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                className="inline-flex items-center gap-1.5 rounded-full border border-plum/12 bg-cream px-3.5 py-1.5 text-xs font-bold text-plum transition-colors hover:bg-lavender-soft"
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

              <span className="text-xs font-semibold text-plum-muted">
                {projects.length} planets in orbit · hover to inspect
              </span>
            </div>

            <button
              type="button"
              onClick={onSwitchToList}
              className="btn-lavender px-5 py-2.5 text-sm"
            >
              <span>View All Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE PLANET CAROUSEL (below md) */}
      <div className="md:hidden">
        <div
          ref={carouselRef}
          onScroll={handleMobileScroll}
          className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 pt-2"
        >
          {projects.map((project) => {
            const theme = getPlanetTheme(project.id)
            const Icon = theme.icon

            return (
              <article
                key={project.id}
                className="pastel-surface flex w-[84vw] max-w-[330px] shrink-0 snap-center flex-col justify-between rounded-[2rem] p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-3 py-1 text-[11px] font-bold text-plum ${theme.pillBg}`}
                    >
                      {project.category}
                    </span>
                    <span className="font-mono text-xs font-bold text-plum-muted">
                      {project.index}
                    </span>
                  </div>

                  {/* Planet visual */}
                  <div className="relative mx-auto my-4 grid h-32 w-32 place-items-center">
                    <PastelPlanet
                      palette={theme.palette}
                      ring={theme.ring}
                      ringTilt={theme.ringTilt}
                      className="h-full w-full drop-shadow-[0_12px_18px_rgba(56,44,67,0.16)]"
                    />
                    <span className="pointer-events-none absolute grid h-11 w-11 place-items-center rounded-2xl bg-cream/90 text-plum shadow-sm">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="text-center font-display text-2xl font-bold text-plum">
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
                          className="rounded-full border border-plum/10 bg-cream px-2.5 py-0.5 text-[11px] font-bold text-plum-soft"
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
                  className="btn-plum mt-5 w-full py-3 text-sm"
                >
                  <span>Explore Planet</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </article>
            )
          })}
        </div>

        {/* Mobile carousel controls */}
        <div className="mt-2 flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5">
            {projects.map((project, idx) => (
              <button
                key={project.id}
                type="button"
                aria-label={`Show ${project.name}`}
                onClick={() => scrollCarouselTo(idx)}
                className={`h-2.5 rounded-full transition-all duration-200 ${
                  idx === activeMobileIndex
                    ? 'w-7 bg-plum'
                    : 'w-2.5 bg-plum/20'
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
