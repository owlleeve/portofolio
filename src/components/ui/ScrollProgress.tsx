import { useEffect, useState } from 'react'

export function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const scrollTop = window.scrollY
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight
      const ratio =
        maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0
      setProgress(ratio)
    }

    const onScroll = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(update)
      }
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3.5px] bg-plum/6"
    >
      <div
        className="relative h-full origin-left bg-gradient-to-r from-lavender via-pink to-peach transition-transform duration-100 ease-out"
        style={{ transform: `scaleX(${progress})` }}
      />
      {/* Travelling comet dot */}
      {progress > 0.01 && (
        <span
          className="absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cream bg-plum shadow-[0_0_8px_rgba(200,182,240,0.9)] transition-[left] duration-100 ease-out"
          style={{ left: `${progress * 100}%` }}
        />
      )}
    </div>
  )
}
