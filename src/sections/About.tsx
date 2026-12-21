import { useLayoutEffect, useRef } from 'react'
import { site } from '../data'
import { gsap } from '../lib/gsap'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { StarMark } from '../components/ui/StarMark'

const words = site.about.split(' ')

export function About() {
  const paragraphRef = useRef<HTMLParagraphElement>(null)

  useLayoutEffect(() => {
    const paragraph = paragraphRef.current
    if (!paragraph) return

    const media = gsap.matchMedia()

    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from(paragraph.querySelectorAll('[data-about-word]'), {
        y: 22,
        autoAlpha: 0,
        duration: 0.7,
        stagger: 0.012,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: paragraph,
          start: 'top 82%',
          once: true,
        },
      })
    })

    return () => media.revert()
  }, [])

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative border-t border-white/10 py-20 sm:py-24 lg:py-32"
    >
      <div className="shell">
        <SectionHeading
          index="02"
          title="About"
          meta="Background / Focus"
          id="about-title"
        />

        <div className="mt-12 grid gap-10 sm:mt-16 md:grid-cols-12 md:gap-6">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 font-mono text-[8.5px] uppercase tracking-[0.2em] text-dim">
              <span className="h-1.5 w-1.5 rounded-full bg-lime" />
              Statement
            </div>
            <div className="mt-5 hidden flex-col gap-5 font-mono text-[8px] uppercase tracking-[0.18em] text-dim md:flex">
              <span>Based in</span>
              <span className="text-smoke">{site.location}</span>
              <span className="mt-3">Studying</span>
              <span className="text-smoke">{site.university}</span>
            </div>
          </div>

          <div className="md:col-span-9 md:col-start-4">
            <p
              ref={paragraphRef}
              className="max-w-[1120px] text-[clamp(1.65rem,4vw,3.85rem)] font-medium leading-[1.13] tracking-[-0.04em] text-chalk"
            >
              {words.map((word, index) => (
                <span key={`${word}-${index}`}>
                  <span data-about-word className="inline-block">
                    {word}
                  </span>
                  {index < words.length - 1 ? ' ' : null}
                </span>
              ))}
            </p>

            <Reveal delay={0.05}>
              <div className="mt-12 flex items-start gap-4 border-t border-white/12 pt-6 sm:mt-16 sm:gap-6">
                <StarMark className="mt-1.5 h-4 w-4 shrink-0 text-lime" />
                <p className="max-w-[26ch] text-[clamp(1.45rem,3vw,2.7rem)] font-medium leading-[1.08] tracking-[-0.035em] text-outline">
                  {site.aboutStatement}
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 border-t border-white/12 sm:mt-20">
          {site.focus.map((item, index) => (
            <Reveal key={item.title} distance={18}>
              <div className="group grid gap-2.5 border-b border-white/10 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:py-7">
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-lime sm:col-span-1">
                  0{index + 1}
                </span>
                <h3 className="text-[15px] font-medium uppercase tracking-[0.08em] text-chalk transition-transform duration-300 group-hover:translate-x-1 sm:col-span-4 sm:text-[16px]">
                  {item.title}
                </h3>
                <p className="max-w-xl text-[13px] leading-relaxed text-smoke sm:col-span-5 sm:col-start-6">
                  {item.description}
                </p>
                <span className="hidden justify-self-end font-mono text-[8px] uppercase tracking-[0.16em] text-dim sm:col-span-2 sm:block">
                  Focus / 0{index + 1}
                </span>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 font-mono text-[8.5px] uppercase tracking-[0.18em] text-dim">
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-lime" />
            {site.availability}
          </span>
          <span>Undergraduate / Informatics</span>
        </div>
      </div>
    </section>
  )
}
