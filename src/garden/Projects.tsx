import { useEffect, useRef, useState } from 'react'
import { displaySprite } from './spriteScale'
import { projects } from '../data'
import { useMediaQuery, useReducedMotion } from '../hooks/useMediaQuery'
import type { Project } from '../types'

const sprites: Record<string, string> = {
  tandaiu: 'i0',
  ruvana: 'i1',
  'furiosa-racing': 'i2',
  'board-game': 'i3',
  'owlleeve-journal': 'i4',
  'bpi-2017-analyzer': 'i5',
}

export function ProjectIcon({ project }: { project: Project }) {
  return (
    <img
      className="project-icon"
      src={`/garden/${sprites[project.id] || 'bag'}.png`}
      onLoad={(event) => displaySprite(event.currentTarget)}
      draggable={false}
      alt=""
    />
  )
}

type Open = (project: Project) => void

export function Projects({ open, modalOpen }: { open: Open; modalOpen: boolean }) {
  const reduced = useReducedMotion()
  const mobile = useMediaQuery('(max-width:760px)')
  const [showcase, setShowcase] = useState(false)
  const [paused, setPaused] = useState(reduced)
  const [inView, setInView] = useState(false)
  const orbit = useRef<HTMLDivElement>(null)
  const angle = useRef(-Math.PI / 2)
  const drag = useRef<{ x: number; angle: number; id: number } | null>(null)
  const suppressClick = useRef(false)

  function place() {
    const items = orbit.current?.querySelectorAll<HTMLElement>('.item')
    items?.forEach((el, i) => {
      const a = angle.current + (i * 2 * Math.PI) / items.length
      el.style.left = 50 + Math.cos(a) * (mobile ? 34 : 41) + '%'
      el.style.top = 50 + Math.sin(a) * (mobile ? 43 : 37) + '%'
    })
  }

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting))
    observer.observe(orbit.current!)
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    if (reduced) setPaused(true)
  }, [reduced])

  useEffect(() => {
    place()
    if (paused || showcase || modalOpen || !inView) return
    let last = performance.now()
    let frame: number
    function tick(now: number) {
      if (!drag.current && !orbit.current?.querySelector('.item:focus-visible, .item:hover')) {
        angle.current += Math.min(now - last, 50) * 0.000115
        place()
      }
      last = now
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [paused, showcase, modalOpen, inView, mobile])

  function items(grid: boolean) {
    return projects.map((project) => (
      <button
        key={project.id}
        className={grid ? 'tile paper' : 'item'}
        aria-label={project.name}
        onClick={(e) => {
          if (grid || !suppressClick.current || !e.detail) open(project)
        }}
      >
        <ProjectIcon project={project} />
        {project.id === 'bpi-2017-analyzer'
          ? 'BPI Analyzer'
          : project.id === 'owlleeve-journal'
            ? 'Journal'
            : project.name}
      </button>
    ))
  }

  return (
    <>
      <div className="projectHead">
        <h2>Projects</h2>
        <div className="tabs" role="group" aria-label="Project view">
          <button aria-pressed={!showcase} onClick={() => setShowcase(false)}>
            Orbit
          </button>
          <button aria-pressed={showcase} onClick={() => setShowcase(true)}>
            Showcase
          </button>
        </div>
      </div>
      <div
        id="orbit"
        ref={orbit}
        hidden={showcase}
        onPointerDown={(e) => {
          if (!e.isPrimary || (e.target as Element).closest('#pause')) return
          drag.current = { x: e.clientX, angle: angle.current, id: e.pointerId }
          suppressClick.current = false
        }}
        onPointerMove={(e) => {
          const start = drag.current
          if (!start || e.pointerId !== start.id) return
          const dx = e.clientX - start.x
          if (Math.abs(dx) > 6 || suppressClick.current) {
            suppressClick.current = true
            e.currentTarget.setPointerCapture(e.pointerId)
            angle.current = start.angle + dx * 0.012
            place()
          }
        }}
        onPointerUp={() => {
          drag.current = null
        }}
        onPointerCancel={() => {
          drag.current = null
        }}
        onPointerLeave={() => {
          drag.current = null
        }}
      >
        <div className="ring" />
        <button
          className="owl"
          id="pause"
          aria-label={paused ? 'Play orbit' : 'Pause orbit'}
          onClick={() => setPaused(!paused)}
        >
          <img src="/garden/mori.svg" alt="" />
          <small>{paused ? 'Play' : 'Pause'}</small>
        </button>
        {items(false)}
      </div>
      <div id="grid" hidden={!showcase}>
        {items(true)}
      </div>
      <div id="tip">
        {showcase ? 'Select a project to see my work' : 'Drag to spin · Select a project'}
      </div>
    </>
  )
}

export function ProjectPage({ project, open }: { project: Project; open: Open }) {
  const step = (by: number) =>
    open(projects[(projects.indexOf(project) + by + projects.length) % projects.length])
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.altKey || e.metaKey || e.ctrlKey) return
      if (e.key === 'ArrowLeft') step(-1)
      if (e.key === 'ArrowRight') step(1)
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  })
  return (
    <>
      <ProjectIcon project={project} />
      <h2 id="title">{project.name}</h2>
      <p>
        {project.category} · {project.year}
        {project.teamProject ? ' · Team project' : ''}
      </p>
      <h3>{project.subtitle}</h3>
      <p>{project.description}</p>
      <div className="actions">
        {project.links.map((link) => (
          <a
            className="btn"
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {link.label}
          </a>
        ))}
      </div>
      {project.preview?.src && (
        <img className="preview" src={project.preview.src} alt={project.preview.alt} />
      )}
      <hr />
      <h3>My contributions</h3>
      <ul>
        {project.contributions.map((text) => (
          <li key={text}>{text}</li>
        ))}
      </ul>
      {project.note && <p>{project.note}</p>}
      <div>{project.tags.join(' · ')}</div>
      <hr />
      <div className="line">
        <button onClick={() => step(-1)}>Previous project</button>
        <button onClick={() => step(1)}>Next project</button>
      </div>
    </>
  )
}
