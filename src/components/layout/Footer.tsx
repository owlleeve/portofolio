import { useState } from 'react'
import { ArrowUp, Clock } from 'lucide-react'
import { site } from '../../data'
import { useLocalTime } from '../../hooks/useLocalTime'
import { scrollToSection, scrollToTop } from '../../lib/smoothScroll'
import { OwlLogo } from '../ui/OwlLogo'
import { StarMark } from '../ui/StarMark'

export function Footer() {
  const localTime = useLocalTime()
  const [starsSent, setStarsSent] = useState(0)

  return (
    <footer className="relative border-t border-white/10 bg-[#241638] py-10 text-cream">
      <div className="shell flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1.5">
          <div className="inline-flex items-center gap-2 font-display text-lg font-semibold text-cream">
            <OwlLogo className="h-8 w-8 shrink-0 transition-transform duration-300 hover:-rotate-6" />
            <span>owlleeve</span>
            <span className="font-sans text-sm font-medium text-lavender-soft/70">
              · {site.name}
            </span>
          </div>
          <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-medium text-lavender-soft/70">
            <span>{site.location}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-lavender" aria-hidden="true" />
              {localTime} WIB
            </span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2.5">
          {site.nav.slice(0, 4).map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={(event) => {
                event.preventDefault()
                scrollToSection(item.id)
              }}
              className="rounded-full px-3 py-1.5 text-sm font-medium text-lavender-soft/80 transition-colors hover:bg-white/10 hover:text-cream"
            >
              {item.label}
            </a>
          ))}

          {/* Playful interactive closing detail */}
          <button
            type="button"
            onClick={() => setStarsSent((n) => n + 1)}
            className="inline-flex items-center gap-1.5 rounded-full border border-butter/35 bg-butter/15 px-3.5 py-2 text-xs font-semibold text-butter transition-transform duration-200 hover:-translate-y-0.5 hover:bg-butter/25 active:scale-95"
          >
            <StarMark
              className={`h-3.5 w-3.5 text-butter transition-transform duration-300 ${
                starsSent > 0 ? 'rotate-45 scale-110' : ''
              }`}
            />
            <span>
              {starsSent === 0
                ? 'Leave a star'
                : `${starsSent} ${starsSent === 1 ? 'star' : 'stars'} sent`}
            </span>
          </button>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group inline-flex items-center gap-1.5 rounded-full border border-white/16 bg-white/8 px-4 py-2 text-xs font-semibold text-cream transition-colors hover:bg-white/18"
          >
            <ArrowUp
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
            Top
          </button>
        </div>
      </div>

      <div className="shell mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-5 text-xs font-medium text-lavender-soft/60">
        <span>{site.university} · Personal Portfolio</span>
        <a
          href={site.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors hover:text-cream"
        >
          github.com/owlleeve
        </a>
      </div>
    </footer>
  )
}
