import { useCallback, useEffect, useRef, useState } from 'react'
import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { MenuOverlay } from './components/layout/MenuOverlay'
import { ProjectDetail } from './components/projects/ProjectDetail'
import { ScrollProgress } from './components/ui/ScrollProgress'
import { SectionTransition } from './components/ui/SectionTransition'
import { projects } from './data'
import { useAmbientSound } from './hooks/useAmbientSound'
import { ScrollTrigger } from './lib/gsap'
import {
  destroySmoothScroll,
  initSmoothScroll,
  prefersReducedMotion,
  scrollToSection,
  setScrollLocked,
} from './lib/smoothScroll'
import { About } from './sections/About'
import { Contact } from './sections/Contact'
import { Experience } from './sections/Experience'
import { Hero } from './sections/Hero'
import { Skills } from './sections/Skills'
import { Works } from './sections/Works'
import type { Project } from './types'

function projectFromHash() {
  const match = window.location.hash.match(/^#work\/([^/]+)$/)
  if (!match) return null
  return projects.find((project) => project.id === match[1]) ?? null
}

export default function App() {
  const sound = useAmbientSound()
  const [menuOpen, setMenuOpen] = useState(false)
  const [detail, setDetail] = useState<Project | null>(null)
  const pushedProjectRef = useRef(false)
  const lastProjectTriggerRef = useRef<HTMLElement | null>(null)
  const lastProjectIdRef = useRef<string | null>(null)
  const overlayOpen = menuOpen || detail !== null

  useEffect(() => {
    initSmoothScroll()

    const refresh = () => ScrollTrigger.refresh()
    document.fonts?.ready.then(refresh)
    window.addEventListener('load', refresh)

    return () => {
      window.removeEventListener('load', refresh)
      destroySmoothScroll()
    }
  }, [])

  useEffect(() => {
    setScrollLocked(overlayOpen)
  }, [overlayOpen])

  useEffect(() => {
    return () => {
      setScrollLocked(false)
    }
  }, [])

  useEffect(() => {
    const sync = () => {
      const project = projectFromHash()
      setDetail(project)
      if (!project) pushedProjectRef.current = false
    }

    sync()
    window.addEventListener('popstate', sync)
    window.addEventListener('hashchange', sync)

    return () => {
      window.removeEventListener('popstate', sync)
      window.removeEventListener('hashchange', sync)
    }
  }, [])

  const openProject = useCallback(
    (project: Project) => {
      const hash = `#work/${project.id}`

      if (detail) {
        window.history.replaceState({ project: project.id }, '', hash)
      } else {
        // Capture trigger BEFORE inert disables focus on the background tree
        lastProjectTriggerRef.current = document.activeElement as HTMLElement | null
        window.history.pushState({ project: project.id }, '', hash)
        pushedProjectRef.current = true
      }

      lastProjectIdRef.current = project.id
      setDetail(project)
    },
    [detail],
  )

  const closeProject = useCallback(() => {
    const returnId = lastProjectIdRef.current
    const savedTrigger = lastProjectTriggerRef.current

    if (pushedProjectRef.current && window.location.hash.startsWith('#work/')) {
      pushedProjectRef.current = false
      window.history.back()
    } else {
      window.history.replaceState(
        null,
        '',
        window.location.pathname + window.location.search,
      )
    }

    setDetail(null)

    // Restore focus AFTER React removes `inert` from the main container
    window.requestAnimationFrame(() => {
      const planetButton = returnId
        ? document.querySelector<HTMLElement>(`[data-planet-id="${returnId}"]`)
        : null
      if (planetButton) {
        planetButton.focus({ preventScroll: true })
      } else if (savedTrigger && document.contains(savedTrigger)) {
        savedTrigger.focus({ preventScroll: true })
      }
    })
  }, [])

  const handleNavigate = useCallback((id: string) => {
    setMenuOpen(false)
    const delay = prefersReducedMotion() ? 0 : 120
    window.setTimeout(() => scrollToSection(id), delay)
  }, [])

  const openMenu = useCallback(() => setMenuOpen(true), [])
  const closeMenu = useCallback(() => setMenuOpen(false), [])

  return (
    <>
      <div inert={overlayOpen ? true : undefined}>
        <Header
          soundEnabled={sound.enabled}
          onToggleSound={sound.toggle}
          onOpenMenu={openMenu}
        />

        <main>
          <Hero />
          <SectionTransition from="#FFF9EF" to="#F1EAFC" variant="wave-left" />
          <About />
          <SectionTransition from="#F1EAFC" to="#FDEBF1" variant="celestial-arc" />
          <Works onOpen={openProject} />
          <SectionTransition from="#FDEBF1" to="#FFF0E3" variant="wave-right" />
          <Experience />
          <SectionTransition from="#FFF0E3" to="#ECE4FA" variant="cloud-sweep" />
          <Skills />
          <SectionTransition from="#ECE4FA" to="#3F2A5E" variant="celestial-arc" />
          <Contact />
        </main>

        <Footer />
      </div>

      <ScrollProgress />

      <MenuOverlay
        open={menuOpen}
        onClose={closeMenu}
        onNavigate={handleNavigate}
        soundEnabled={sound.enabled}
        onToggleSound={sound.toggle}
      />

      {detail && (
        <ProjectDetail
          project={detail}
          onClose={closeProject}
          onNavigate={openProject}
        />
      )}
    </>
  )
}
