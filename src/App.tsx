import { useCallback, useEffect, useRef, useState } from 'react'
import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { MenuOverlay } from './components/layout/MenuOverlay'
import { ProjectDetail } from './components/projects/ProjectDetail'
import { CustomCursor } from './components/ui/CustomCursor'
import { Intro } from './components/ui/Intro'
import { ScrollProgress } from './components/ui/ScrollProgress'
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
  const [entered, setEntered] = useState(false)
  const [introMounted, setIntroMounted] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)
  const [detail, setDetail] = useState<Project | null>(null)
  const pushedProjectRef = useRef(false)
  const overlayOpen = menuOpen || detail !== null

  useEffect(() => {
    if (!entered) {
      window.scrollTo(0, 0)
      document.body.style.overflow = 'hidden'
      return () => {
        document.body.style.overflow = ''
      }
    }

    initSmoothScroll()
    document.body.style.overflow = ''

    const refresh = () => ScrollTrigger.refresh()
    document.fonts?.ready.then(refresh)
    window.addEventListener('load', refresh)

    return () => {
      window.removeEventListener('load', refresh)
      destroySmoothScroll()
    }
  }, [entered])

  useEffect(() => {
    if (!entered) return
    setScrollLocked(overlayOpen)
  }, [overlayOpen, entered])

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
        window.history.pushState({ project: project.id }, '', hash)
        pushedProjectRef.current = true
      }

      setDetail(project)
    },
    [detail],
  )

  const closeProject = useCallback(() => {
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
  }, [])

  const handleEnter = useCallback(
    (withSound: boolean) => {
      if (withSound) {
        void sound.enable()
      } else {
        sound.disable()
      }
      setEntered(true)
    },
    [sound],
  )

  const handleNavigate = useCallback((id: string) => {
    setMenuOpen(false)
    const delay = prefersReducedMotion() ? 0 : 420
    window.setTimeout(() => scrollToSection(id), delay)
  }, [])

  const openMenu = useCallback(() => setMenuOpen(true), [])
  const closeMenu = useCallback(() => setMenuOpen(false), [])

  return (
    <>
      {entered && (
        <>
          <div inert={overlayOpen ? true : undefined}>
            <Header
              soundEnabled={sound.enabled}
              onToggleSound={sound.toggle}
              onOpenMenu={openMenu}
            />

            <main>
              <Hero />
              <Works onOpen={openProject} />
              <About />
              <Experience />
              <Skills />
              <Contact />
            </main>

            <Footer />
          </div>

          <ScrollProgress />
          <CustomCursor />
        </>
      )}

      <MenuOverlay
        open={menuOpen}
        onClose={closeMenu}
        onNavigate={handleNavigate}
        soundEnabled={sound.enabled}
        onToggleSound={sound.toggle}
      />

      {entered && detail && (
        <ProjectDetail
          project={detail}
          onClose={closeProject}
          onNavigate={openProject}
        />
      )}

      {introMounted && (
        <Intro onEnter={handleEnter} onExitComplete={() => setIntroMounted(false)} />
      )}

      <div className="grain-overlay" aria-hidden="true" />
    </>
  )
}
