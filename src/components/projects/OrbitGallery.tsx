import {
  useEffect,
  useLayoutEffect,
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

const ORBIT_CONFIGS: OrbitTrackConfig[] = [
  {
    rxRatio: 0.28,
    ryRatio: 0.26,
    tiltDeg: -18,
    speed: 0.145,
    initialPhase: 1.4,
    stroke: '#E498B2',
    strokeWidth: 1.5,
    dashed: false,
  },
  {
    rxRatio: 0.41,
    ryRatio: 0.3,
    tiltDeg: 11,
    speed: -0.095,
    initialPhase: 2.9,
    stroke: '#8FC2A3',
    strokeWidth: 1.35,
    dashed: true,
  },
  {
    rxRatio: 0.34,
    ryRatio: 0.35,
    tiltDeg: -30,
    speed: 0.175,
    initialPhase: 4.6,
    stroke: '#EB9D7E',
    strokeWidth: 1.3,
    dashed: false,
  },
  {
    rxRatio: 0.45,
    ryRatio: 0.36,
    tiltDeg: 4,
    speed: -0.075,
    initialPhase: 0.35,
    stroke: '#A992DD',
    strokeWidth: 1.4,
    dashed: true,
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

function halfEllipsePath(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  tiltDeg: number,
  front: boolean,
) {
  const start = pointOnRotatedEllipse(cx, cy, rx, ry, tiltDeg, front ? 0 : Math.PI)
  const end = pointOnRotatedEllipse(cx, cy, rx, ry, tiltDeg, front ? Math.PI : Math.PI * 2)
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${rx.toFixed(2)} ${ry.toFixed(2)} ${tiltDeg} 0 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`
}

export function OrbitGallery({ onOpen, onSwitchToList }: OrbitGalleryProps) {
  const reducedMotion = useReducedMotion()
  const stageRef = useRef<HTMLDivElement>(null)
  const [stageSize, setStageSize] = useState({ width: 960, height: 480 })

  const [phases, setPhases] = useState<number[]>(() =>
    projects.map((_, i) => ORBIT_CONFIGS[i % ORBIT_CONFIGS.length].initialPhase),
  )
  const [paused, setPaused] = useState(false)
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [focusedId, setFocusedId] = useState<string | null>(null)
  const [isDragging, setIsDragging] = useState(false)

  const focusTargetRef = useRef<{ index: number; angle: number } | null>(null)
  const dragRef = useRef<{
    active: boolean
    startX: number
    startPhases: number[]
  }>({ active: false, startX: 0, startPhases: [] })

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
        focusTargetRef.current = { index: idx, angle: Math.PI * 0.5 }
      }
    }
    onOpen(project)
  }

  useEffect(() => {
    let frameId = 0
    let lastTime = performance.now()

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000)
      lastTime = now

      if (!dragRef.current.active) {
        setPhases((prev) =>
          prev.map((angle, i) => {
            const cfg = ORBIT_CONFIGS[i % ORBIT_CONFIGS.length]
            if (focusTargetRef.current && focusTargetRef.current.index === i) {
              const diff = shortestAngleDiff(angle, focusTargetRef.current.angle)
              if (Math.abs(diff) < 0.008) {
                const settled = focusTargetRef.current.angle
                focusTargetRef.current = null
                return settled
              }
              return normalizeAngle(angle + diff * Math.min(1, dt * 6))
            }
            if (reducedMotion || paused || hoveredId !== null) return angle
            return normalizeAngle(angle + cfg.speed * dt)
          }),
        )
      }

      frameId = window.requestAnimationFrame(tick)
    }

    frameId = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(frameId)
  }, [reducedMotion, paused, hoveredId])

  const handleStagePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest('button, a')) return
    focusTargetRef.current = null
    dragRef.current = {
      active: true,
      startX: event.clientX,
      startPhases: [...phases],
    }
    setIsDragging(true)
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const handleStagePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return
    const dx = event.clientX - dragRef.current.startX
    setPhases(
      dragRef.current.startPhases.map((base, i) => {
        const dir = ORBIT_CONFIGS[i % ORBIT_CONFIGS.length].speed >= 0 ? 1 : -1
        return normalizeAngle(base + dx * 0.0055 * dir)
      }),
    )
  }

  const handleStagePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return
    dragRef.current.active = false
    setIsDragging(false)
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
  }

  const { width: W, height: H } = stageSize
  const cx = W * 0.5
  const cy = H * 0.48

  const computedTracks = projects.map((_, idx) => {
    const cfg = ORBIT_CONFIGS[idx % ORBIT_CONFIGS.length]
    const rx = Math.max(72, Math.min(W * cfg.rxRatio, W * 0.44))
    const ry = Math.max(54, Math.min(H * cfg.ryRatio, H * 0.37))
    return { ...cfg, rx, ry }
  })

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
        className={`relative mx-auto h-[380px] w-full max-w-[1120px] select-none sm:h-[460px] lg:h-[510px] ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        <StarMark className="animate-star-pulse pointer-events-none absolute left-[10%] top-[14%] h-3.5 w-3.5 text-butter" />
        <StarMark className="animate-star-pulse-alt pointer-events-none absolute right-[12%] top-[12%] h-4 w-4 text-lavender" />
        <StarMark className="animate-star-pulse pointer-events-none absolute bottom-[16%] left-[14%] h-3 w-3 text-pink" />
        <StarMark className="animate-star-pulse-alt pointer-events-none absolute bottom-[20%] right-[10%] h-3 w-3 text-butter" />

        {/* BACK HALF OF ORBITAL PATHS (z-10) */}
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
                opacity={isActive ? 0.8 : 0.36}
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

        {/* FRONT HALF OF ORBITAL PATHS (z-25) */}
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

        {/* ORBITING PLANETS */}
        {projects.map((project, idx) => {
          const track = computedTracks[idx]
          const theta = phases[idx] ?? track.initialPhase
          const pos = pointOnRotatedEllipse(
            cx,
            cy,
            track.rx,
            track.ry,
            track.tiltDeg,
            theta,
          )

          const sinT = Math.sin(theta)
          const depth = (sinT + 1) / 2
          const isFocused = focusedId === project.id
          const isHovered = hoveredId === project.id

          const scale = isFocused
            ? 1.12
            : isHovered
              ? 1.07
              : 0.74 + depth * 0.3
          const zIndex = isFocused
            ? 45
            : isHovered
              ? 42
              : sinT < 0
                ? Math.round(14 + depth * 5)
                : Math.round(28 + depth * 10)
          const opacity = isFocused || isHovered ? 1 : 0.82 + depth * 0.18

          return (
            <button
              key={project.id}
              type="button"
              onClick={() => handleSelectPlanet(project)}
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
              onFocus={() => setHoveredId(project.id)}
              onBlur={() => setHoveredId(null)}
              aria-label={`Open ${project.name} details`}
              style={{
                left: `${pos.x}px`,
                top: `${pos.y}px`,
                transform: `translate(-50%, -50%) scale(${scale})`,
                zIndex,
                opacity,
              }}
              className="group absolute flex items-center justify-center focus:outline-none"
            >
              <ProjectOrbitArtifact
                projectId={project.id}
                size="node"
                active={isFocused || isHovered}
              />

              <span
                className={`pointer-events-none absolute left-1/2 top-[calc(100%-6px)] -translate-x-1/2 rounded-full px-3 py-0.5 text-center transition-all duration-200 ${
                  isFocused
                    ? 'bg-plum text-cream shadow-xs'
                    : isHovered
                      ? 'bg-cream text-plum shadow-xs'
                      : 'bg-cream/85 text-plum-soft'
                }`}
              >
                <span className="block whitespace-nowrap font-display text-xs font-semibold leading-tight">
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
          className="inline-flex items-center gap-1.5 rounded-full border border-plum/12 bg-cream-soft/85 px-3.5 py-1.5 font-semibold text-plum transition-colors hover:bg-cream"
        >
          {paused ? (
            <>
              <Play className="h-3 w-3" aria-hidden="true" />
              Play Orbit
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
