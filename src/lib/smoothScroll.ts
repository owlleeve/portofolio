import Lenis from 'lenis'
import { gsap } from './gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

let lenis: Lenis | null = null
let ticker: ((time: number) => void) | null = null

export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function initSmoothScroll() {
  if (lenis || prefersReducedMotion()) return lenis

  lenis = new Lenis({
    duration: 1.1,
    smoothWheel: true,
    wheelMultiplier: 0.9,
    touchMultiplier: 1.15,
  })

  lenis.on('scroll', ScrollTrigger.update)

  ticker = (time: number) => {
    lenis?.raf(time * 1000)
  }

  gsap.ticker.add(ticker)
  gsap.ticker.lagSmoothing(0)

  return lenis
}

export function destroySmoothScroll() {
  if (ticker) {
    gsap.ticker.remove(ticker)
    ticker = null
  }
  lenis?.destroy()
  lenis = null
}

export function scrollToSection(id: string) {
  const target = document.getElementById(id)
  if (!target) return

  ScrollTrigger.refresh()

  if (lenis) {
    lenis.scrollTo(target, {
      offset: 0,
      duration: 1.35,
      easing: (t) => 1 - Math.pow(1 - t, 4),
      onComplete: () => ScrollTrigger.refresh(),
    })
  } else {
    target.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'start',
    })
    window.setTimeout(() => ScrollTrigger.refresh(), 500)
  }
}

export function scrollToTop() {
  if (lenis) {
    lenis.scrollTo(0, { duration: 1.2 })
  } else {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    })
  }
}

export function setScrollLocked(locked: boolean) {
  document.body.style.overflow = locked ? 'hidden' : ''

  if (locked) {
    lenis?.stop()
  } else {
    lenis?.start()
  }
}
