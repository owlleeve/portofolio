import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react'
import { Pause, Play } from 'lucide-react'
import { projects } from '../../data'
import { useReducedMotion } from '../../hooks/useMediaQuery'
import type { Project } from '../../types'
import { StarMark } from '../ui/StarMark'
import { CelestialCore, ProjectOrbitArtifact } from './ProjectOrbitArtifact'

interface OrbitGalleryProps {
  onOpen: (project: Project) => void
  onSwitchToList: () => void
}

interface OrbitTrackConfig {
  rxRatio: number
  ryRatio: number
  tiltDeg: number
  speed: number
  initialPhase: number
  stroke: string
  strokeWidth: number
  dashed: boolean
}

/**
 * Three gracefully nested orbital rings with 2 planets positioned 180° apart per ring,
 * keeping generous radial separation and preventing collisions on both desktop and mobile.
 */
const ORBIT_CONFIGS: OrbitTrackConfig[] = [
  // Ring 1 (Inner) — TandaIU & Ruvana (180° apart)
  {
    rxRatio: 0.21,
    ryRatio: 0.18,
    tiltDeg: -6,
    speed: 0.115,
    initialPhase: 0.45,
    stroke: '#E498B2',
    strokeWidth: 1.45,
    dashed: false,
  },
  {
    rxRatio: 0.21,
    ryRatio: 0.18,
    tiltDeg: -6,
    speed: 0.115,
    initialPhase: 0.45 + Math.PI,
    stroke: '#8FC2A3',
    strokeWidth: 1.45,
    dashed: false,
  },
  // Ring 2 (Middle) — FuriosaRacing & Board-Game (180° apart)
  {
    rxRatio: 0.315,
    ryRatio: 0.28,
    tiltDeg: 5,
    speed: 0.082,
    initialPhase: 1.45,
    stroke: '#EB9D7E',
    strokeWidth: 1.35,
    dashed: true,
  },
  {
    rxRatio: 0.315,
    ryRatio: 0.28,
    tiltDeg: 5,
    speed: 0.082,
    initialPhase: 1.45 + Math.PI,
    stroke: '#B798E0',
    strokeWidth: 1.35,
    dashed: true,
  },
  // Ring 3 (Outer) — Owlleeve Journal & BPI Challenge 2017 Analyzer (180° apart)
  {
    rxRatio: 0.415,
    ryRatio: 0.375,
    tiltDeg: -3,
    speed: 0.058,
    initialPhase: 2.55,
    stroke: '#E5BE5C',
    strokeWidth: 1.35,
    dashed: false,
  },
  {
    rxRatio: 0.415,
    ryRatio: 0.375,
    tiltDeg: -3,
    speed: 0.058,
    initialPhase: 2.55 + Math.PI,
    stroke: '#A992DD',
    strokeWidth: 1.35,
    dashed: false,
  },
]

function normalizeAngle(rad: number) {
  const twoPi = Math.PI * 2
  return ((rad % twoPi) + twoPi) % twoPi
}

function shortestAngleDiff(from: number, to: number) {
  const twoPi = Math.PI * 2
  let diff = ((to - from + Math.PI) % twoPi) - Math.PI
  if (diff < -Math.PI) diff += twoPi
  return diff
}

function pointOnRotatedEllipse(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  tiltDeg: number,
  theta: number,
) {
  const tiltRad = (tiltDeg * Math.PI) / 180
  const u = Math.cos(theta) * rx
  const v = Math.sin(theta) * ry
  return {
    x: cx + u * Math.cos(tiltRad) - v * Math.sin(tiltRad),
    y: cy + u * Math.sin(tiltRad) + v * Math.cos(tiltRad),
  }
}

/**
 * Angle theta where the rotated ellipse crosses y = cy heading into the front (y > cy) half.
 * Ensures back/front SVG arcs and planet depth layering align 1:1 after ellipse rotation.
 */
function frontStartAngle(rx: number, ry: number, tiltDeg: number) {
  const tiltRad = (tiltDeg * Math.PI) / 180
  const a = rx * Math.sin(tiltRad)
  const b = ry * Math.cos(tiltRad)
  return Math.atan2(-a, b)
}

/** Maximum screen-space vertical excursion |y(theta) - cy| of the rotated ellipse. */
function maxVerticalOffset(rx: number, ry: number, tiltDeg: number) {
  const tiltRad = (tiltDeg * Math.PI) / 180
  return Math.hypot(rx * Math.sin(tiltRad), ry * Math.cos(tiltRad)) || 1
}

function halfEllipsePath(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  tiltDeg: number,
  front: boolean,
) {
  const startTheta = frontStartAngle(rx, ry, tiltDeg) + (front ? 0 : Math.PI)
  const endTheta = startTheta + Math.PI
  const start = pointOnRotatedEllipse(cx, cy, rx, ry, tiltDeg, startTheta)
  const end = pointOnRotatedEllipse(cx, cy, rx, ry, tiltDeg, endTheta)
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${rx.toFixed(2)} ${ry.toFixed(2)} ${tiltDeg} 0 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`
}

export function OrbitGallery({ onOpen, onSwitchToList }: OrbitGalleryProps) {
  const reducedMotion = useReducedMotion()
  const stageRef = useRef<HTMLDivElement>(null)
  const planetRefs = useRef<(HTMLButtonElement | null)[]>([])

  const [stageSize, setStageSize] = useState({ width: 960, height: 480 })
  const [paused, setPaused] = useState(false)
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [focusedId, setFocusedId] = useState<string | null>(null)
  const [isDragging, setIsDragging] = useState(false)

  // Live animation state kept in refs so rAF mutates DOM transforms directly without React re-renders
  const phasesRef = useRef<number[]>(
    projects.map((_, i) => ORBIT_CONFIGS[i % ORBIT_CONFIGS.length].initialPhase),
  )
  const pausedRef = useRef(paused)
  const reducedMotionRef = useRef(reducedMotion)
  const hoveredIdRef = useRef<string | null>(hoveredId)
  const focusedIdRef = useRef<string | null>(focusedId)
  const focusTargetRef = useRef<{ index: number; angle: number } | null>(null)
  const dragRef = useRef<{
    active: boolean
    startX: number
    startPhases: number[]
  }>({ active: false, startX: 0, startPhases: [] })

  pausedRef.current = paused
  reducedMotionRef.current = reducedMotion
  hoveredIdRef.current = hoveredId
  focusedIdRef.current = focusedId

  useLayoutEffect(() => {
    const el = stageRef.current
    if (!el) return

    const updateSize = () => {
      const rect = el.getBoundingClientRect()
      if (rect.width > 0 && rect.height > 0) {
        setStageSize({ width: rect.width, height: rect.height })
      }
    }

    updateSize()
    const ro = new ResizeObserver(updateSize)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const { width: W, height: H } = stageSize
  const cx = W * 0.5
  const cy = H * 0.48

  const computedTracks = useMemo(
    () =>
      projects.map((_, idx) => {
        const cfg = ORBIT_CONFIGS[idx % ORBIT_CONFIGS.length]
        const isCompact = W < 560
        const ringIndex = Math.floor(idx / 2)
        const maxRx = Math.max(68, W * 0.5 - (isCompact ? 56 : 88))
        const maxRy = Math.max(54, H * 0.5 - (isCompact ? 58 : 66))
        const rx = isCompact
          ? Math.min(maxRx, 74 + ringIndex * Math.max(16, (maxRx - 74) / 2))
          : Math.max(72, Math.min(W * cfg.rxRatio, maxRx))
        const ry = isCompact
          ? Math.min(maxRy, 64 + ringIndex * Math.max(24, (maxRy - 64) / 2))
          : Math.max(54, Math.min(H * cfg.ryRatio, maxRy))
        const yMax = maxVerticalOffset(rx, ry, cfg.tiltDeg)
        const frontPeakAngle = normalizeAngle(
          frontStartAngle(rx, ry, cfg.tiltDeg) + Math.PI * 0.5,
        )
        return { ...cfg, rx, ry, yMax, frontPeakAngle }
      }),
    [W, H],
  )

  const geometryRef = useRef({ cx, cy, tracks: computedTracks })
  geometryRef.current = { cx, cy, tracks: computedTracks }

  const applyPlanetTransforms = useCallback(() => {
    const { cx: centerX, cy: centerY, tracks } = geometryRef.current
    const currentHovered = hoveredIdRef.current
    const currentFocused = focusedIdRef.current

    for (let i = 0; i < projects.length; i++) {
      const btn = planetRefs.current[i]
      if (!btn) continue

      const project = projects[i]
      const track = tracks[i]
      const theta = phasesRef.current[i] ?? track.initialPhase
      const pos = pointOnRotatedEllipse(
        centerX,
        centerY,
        track.rx,
        track.ry,
        track.tiltDeg,
        theta,
      )

      // Post-rotation vertical depth: relY in [-1 (back), +1 (front)]
      const relY = Math.max(-1, Math.min(1, (pos.y - centerY) / track.yMax))
      const depth = (relY + 1) * 0.5

      const isFocused = currentFocused === project.id
      const isHovered = currentHovered === project.id

      const scale = isFocused
        ? 1.12
        : isHovered
          ? 1.07
          : 0.76 + depth * 0.28

      // Back half (relY < 0): z 12..18 (behind CelestialCore z-20 & front arcs z-25)
      // Front half (relY >= 0): z 28..38 (in front of CelestialCore z-20 & front arcs z-25)
      const zIndex = isFocused
        ? 45
        : isHovered
          ? 42
          : relY < 0
            ? Math.round(12 + depth * 12)
            : Math.round(28 + (depth - 0.5) * 20)

      const opacity = isFocused || isHovered ? 1 : 0.8 + depth * 0.2

      btn.style.transform = `translate3d(${pos.x.toFixed(2)}px, ${pos.y.toFixed(2)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`
      btn.style.zIndex = String(zIndex)
      btn.style.opacity = opacity.toFixed(3)
    }
  }, [])

  // Sync transforms immediately on layout/size/hover/focus changes
  useLayoutEffect(() => {
    applyPlanetTransforms()
  }, [applyPlanetTransforms, W, H, hoveredId, focusedId])

  // Continuous isolated rAF loop (zero React re-renders per frame)
  useEffect(() => {
    let frameId = 0
    let lastTime = performance.now()

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000)
      lastTime = now

      if (!dragRef.current.active) {
        let changed = false
        const phases = phasesRef.current
        const currentHovered = hoveredIdRef.current
        const isPaused = pausedRef.current
        const isReduced = reducedMotionRef.current

        for (let i = 0; i < projects.length; i++) {
          const project = projects[i]
          const cfg = ORBIT_CONFIGS[i % ORBIT_CONFIGS.length]

          if (focusTargetRef.current && focusTargetRef.current.index === i) {
            const diff = shortestAngleDiff(phases[i], focusTargetRef.current.angle)
            if (Math.abs(diff) < 0.008) {
              phases[i] = focusTargetRef.current.angle
              focusTargetRef.current = null
            } else {
              phases[i] = normalizeAngle(phases[i] + diff * Math.min(1, dt * 6))
            }
            changed = true
            continue
          }

          // Hovering a planet pauses ONLY that planet so the rest of the system keeps orbiting
          if (isReduced || isPaused || currentHovered === project.id) {
            continue
          }

          phases[i] = normalizeAngle(phases[i] + cfg.speed * dt)
          changed = true
        }

        if (changed) {
          applyPlanetTransforms()
        }
      }

      frameId = window.requestAnimationFrame(tick)
    }

    frameId = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(frameId)
  }, [applyPlanetTransforms])

  const focusedProject = focusedId
    ? projects.find((p) => p.id === focusedId) ?? null
    : null
  const hoveredProject = hoveredId
    ? projects.find((p) => p.id === hoveredId) ?? null
    : null

  // Clicking a planet highlights it on its track and opens the detail modal
  const handleSelectPlanet = (project: Project) => {
    const idx = projects.findIndex((p) => p.id === project.id)
    if (idx !== -1) {
      setFocusedId(project.id)
      if (!reducedMotion) {
        const track = computedTracks[idx]
        focusTargetRef.current = { index: idx, angle: track.frontPeakAngle }
      }
    }
    onOpen(project)
  }

  const handleStagePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest('button, a')) return
    focusTargetRef.current = null
    dragRef.current = {
      active: true,
      startX: event.clientX,
      startPhases: [...phasesRef.current],
    }
    setIsDragging(true)
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const handleStagePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return
    const dx = event.clientX - dragRef.current.startX
    phasesRef.current = dragRef.current.startPhases.map((base, i) => {
      const dir = ORBIT_CONFIGS[i % ORBIT_CONFIGS.length].speed >= 0 ? 1 : -1
      return normalizeAngle(base + dx * 0.0055 * dir)
    })
    applyPlanetTransforms()
  }

  const handleStagePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return
    dragRef.current.active = false
    setIsDragging(false)
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
  }

  const activeHighlightId = hoveredId ?? focusedId

  return (
    <div className="relative">
      {/* EXPANSIVE 2.5D CELESTIAL ORBITAL SYSTEM (Clean primary view — details open in modal) */}
      <div
        ref={stageRef}
        onPointerDown={handleStagePointerDown}
        onPointerMove={handleStagePointerMove}
        onPointerUp={handleStagePointerUp}
        onPointerCancel={handleStagePointerUp}
        className={`relative mx-auto h-[420px] w-full max-w-[1120px] select-none sm:h-[490px] lg:h-[540px] ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        <StarMark className="animate-star-pulse pointer-events-none absolute left-[10%] top-[14%] h-3.5 w-3.5 text-butter" />
        <StarMark className="animate-star-pulse-alt pointer-events-none absolute right-[12%] top-[12%] h-4 w-4 text-lavender" />
        <StarMark className="animate-star-pulse pointer-events-none absolute bottom-[16%] left-[14%] h-3 w-3 text-pink" />
        <StarMark className="animate-star-pulse-alt pointer-events-none absolute bottom-[20%] right-[10%] h-3 w-3 text-butter" />

        {/* BACK HALF OF ORBITAL PATHS (y < cy, z-10) */}
        <svg
          viewBox={`0 0 ${W} ${H}`}
          width={W}
          height={H}
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        >
          {projects.map((project, idx) => {
            const track = computedTracks[idx]
            const isActive = activeHighlightId === project.id
            return (
              <path
                key={`back-${project.id}`}
                d={halfEllipsePath(cx, cy, track.rx, track.ry, track.tiltDeg, false)}
                stroke={track.stroke}
                strokeWidth={isActive ? track.strokeWidth + 0.7 : track.strokeWidth}
                strokeDasharray={track.dashed ? '6 8' : undefined}
                opacity={isActive ? 0.8 : 0.34}
              />
            )
          })}
        </svg>

        {/* QUIET CELESTIAL CENTERPIECE (z-20) */}
        <div
          className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${cx}px`, top: `${cy}px` }}
        >
          <CelestialCore
            sublabel={
              hoveredProject
                ? hoveredProject.category.split(' ')[0]
                : focusedProject
                  ? `Orbit ${focusedProject.index}`
                  : 'Owlleeve'
            }
            label={hoveredProject?.name ?? focusedProject?.name ?? 'Projects'}
          />
        </div>

        {/* FRONT HALF OF ORBITAL PATHS (y >= cy, z-25) */}
        <svg
          viewBox={`0 0 ${W} ${H}`}
          width={W}
          height={H}
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-25 h-full w-full"
        >
          {projects.map((project, idx) => {
            const track = computedTracks[idx]
            const isActive = activeHighlightId === project.id
            return (
              <path
                key={`front-${project.id}`}
                d={halfEllipsePath(cx, cy, track.rx, track.ry, track.tiltDeg, true)}
                stroke={track.stroke}
                strokeWidth={isActive ? track.strokeWidth + 0.9 : track.strokeWidth + 0.2}
                strokeDasharray={track.dashed ? '6 8' : undefined}
                opacity={isActive ? 0.96 : 0.56}
              />
            )
          })}
        </svg>

        {/* ORBITING PLANETS (positioned via isolated rAF translate3d updates) */}
        {projects.map((project, idx) => {
          const isFocused = focusedId === project.id
          const isHovered = hoveredId === project.id

          return (
            <button
              key={project.id}
              ref={(el) => {
                planetRefs.current[idx] = el
              }}
              type="button"
              data-planet-id={project.id}
              onClick={() => handleSelectPlanet(project)}
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
              onFocus={() => setHoveredId(project.id)}
              onBlur={() => setHoveredId(null)}
              aria-label={`Open ${project.name} details`}
              className="group absolute left-0 top-0 flex items-center justify-center will-change-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-plum/50 focus-visible:ring-offset-4 focus-visible:ring-offset-transparent rounded-full"
            >
              <ProjectOrbitArtifact
                projectId={project.id}
                size="node"
                active={isFocused || isHovered}
              />

              <span
                className={`pointer-events-none absolute left-1/2 top-[calc(100%-6px)] -translate-x-1/2 rounded-full px-3 py-0.5 text-center transition-colors duration-200 ${
                  isFocused
                    ? 'bg-plum text-cream shadow-xs'
                    : isHovered
                      ? 'bg-cream text-plum shadow-xs'
                      : 'bg-cream/85 text-plum-soft'
                }`}
              >
                <span className="block max-w-[92px] truncate whitespace-nowrap font-display text-[11px] font-semibold leading-tight sm:max-w-none sm:text-xs">
                  {project.name}
                </span>
              </span>
            </button>
          )
        })}
      </div>

      {/* MINIMAL ORBIT CONTROLS */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-plum-muted">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          disabled={reducedMotion}
          className="inline-flex items-center gap-1.5 rounded-full border border-plum/12 bg-cream-soft/85 px-3.5 py-1.5 font-semibold text-plum transition-colors hover:bg-cream disabled:cursor-not-allowed disabled:opacity-55"
        >
          {paused || reducedMotion ? (
            <>
              <Play className="h-3 w-3" aria-hidden="true" />
              {reducedMotion ? 'Reduced Motion Active' : 'Play Orbit'}
            </>
          ) : (
            <>
              <Pause className="h-3 w-3" aria-hidden="true" />
              Pause Orbit
            </>
          )}
        </button>

        <span className="hidden font-mono text-[10.5px] uppercase tracking-[0.12em] sm:inline">
          Drag to rotate · Click any planet to open details
        </span>

        <button
          type="button"
          onClick={onSwitchToList}
          className="font-semibold text-plum-soft transition-colors hover:text-plum"
        >
          View Showcase →
        </button>
      </div>
    </div>
  )
}
