import { useEffect, useRef } from 'react'
import { gsap } from '../../lib/gsap'
import { useMediaQuery, useReducedMotion } from '../../hooks/useMediaQuery'

export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLSpanElement>(null)
  const finePointer = useMediaQuery('(hover: hover) and (pointer: fine)')
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (!finePointer || reducedMotion) return

    const ring = ringRef.current
    const dot = dotRef.current
    const label = labelRef.current
    if (!ring || !dot || !label) return

    gsap.set([ring, dot], { xPercent: -50, yPercent: -50, autoAlpha: 0 })

    const ringX = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3.out' })
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3.out' })
    const dotX = gsap.quickTo(dot, 'x', { duration: 0.1, ease: 'power2.out' })
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.1, ease: 'power2.out' })

    let visible = false

    const onMove = (event: PointerEvent) => {
      if (!visible) {
        visible = true
        gsap.to([ring, dot], { autoAlpha: 1, duration: 0.3 })
      }
      ringX(event.clientX)
      ringY(event.clientY)
      dotX(event.clientX)
      dotY(event.clientY)
    }

    const reset = () => {
      gsap.to(ring, {
        scale: 1,
        backgroundColor: 'rgba(10,10,10,0)',
        borderColor: 'rgba(241,241,236,0.5)',
        duration: 0.3,
      })
      gsap.to(label, { autoAlpha: 0, duration: 0.2 })
    }

    const onOver = (event: PointerEvent) => {
      const target = event.target
      if (!(target instanceof Element)) return

      const view = target.closest('[data-cursor="view"]')
      const interactive = target.closest('a, button, [data-cursor]')

      if (view) {
        gsap.to(ring, {
          scale: 2.15,
          backgroundColor: 'rgba(196,243,106,1)',
          borderColor: 'rgba(196,243,106,1)',
          duration: 0.35,
          ease: 'power3.out',
        })
        gsap.to(label, { autoAlpha: 1, duration: 0.2 })
        gsap.to(dot, { autoAlpha: 0, duration: 0.2 })
        return
      }

      if (interactive) {
        gsap.to(ring, {
          scale: 1.5,
          backgroundColor: 'rgba(196,243,106,0.08)',
          borderColor: 'rgba(196,243,106,0.8)',
          duration: 0.3,
        })
      } else {
        reset()
      }
    }

    const onOut = (event: PointerEvent) => {
      if (event.relatedTarget) return
      visible = false
      gsap.to([ring, dot], { autoAlpha: 0, duration: 0.2 })
      reset()
    }

    const onDown = () => gsap.to(ring, { scale: 0.82, duration: 0.2 })
    const onUp = () => gsap.to(ring, { scale: 1, duration: 0.3 })

    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerover', onOver)
    window.addEventListener('pointerout', onOut)
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)

    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerover', onOver)
      window.removeEventListener('pointerout', onOut)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      gsap.killTweensOf([ring, dot, label])
    }
  }, [finePointer, reducedMotion])

  return (
    <div className="pointer-events-none fixed inset-0 z-[140] hidden lg:block" aria-hidden="true">
      <div
        ref={ringRef}
        className="absolute left-0 top-0 grid h-9 w-9 place-items-center rounded-full border border-chalk/50"
      >
        <span
          ref={labelRef}
          className="text-[7px] font-medium uppercase tracking-[0.2em] text-void opacity-0"
        >
          View
        </span>
      </div>
      <div
        ref={dotRef}
        className="absolute left-0 top-0 h-1 w-1 rounded-full bg-lime"
      />
    </div>
  )
}
