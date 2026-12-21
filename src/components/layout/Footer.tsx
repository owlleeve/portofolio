import { ArrowUp, Clock, Sparkles } from 'lucide-react'
import { site } from '../../data'
import { useLocalTime } from '../../hooks/useLocalTime'
import { scrollToSection, scrollToTop } from '../../lib/smoothScroll'
import { StarMark } from '../ui/StarMark'

export function Footer() {
  const localTime = useLocalTime()

  return (
    <footer className="relative border-t border-plum/10 bg-cream-soft/80 py-10">
      <div className="shell flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1.5">
          <div className="inline-flex items-center gap-1.5 font-display text-lg font-bold text-plum">
            <span>{site.name}</span>
            <StarMark className="h-3.5 w-3.5 text-butter" />
          </div>
          <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-medium text-plum-muted">
            <span>{site.location}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-lavender" aria-hidden="true" />
              {localTime} WIB
            </span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {site.nav.slice(0, 4).map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={(event) => {
                event.preventDefault()
                scrollToSection(item.id)
              }}
              className="rounded-full px-3 py-1.5 text-sm font-semibold text-plum-soft transition-colors hover:bg-lavender-soft hover:text-plum"
            >
              {item.label}
            </a>
          ))}

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="ml-1 inline-flex items-center gap-1.5 rounded-full border border-plum/12 bg-cream px-4 py-2 text-xs font-bold text-plum shadow-sm transition-all hover:-translate-y-0.5 hover:bg-butter-soft"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            Top
          </button>
        </div>
      </div>

      <div className="shell mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-plum/8 pt-5 text-xs font-semibold text-plum-muted">
        <span className="inline-flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5 text-pink" aria-hidden="true" />
          Crafted in pastel orbit · {site.university}
        </span>
        <a
          href={site.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors hover:text-plum"
        >
          github.com/owlleeve
        </a>
      </div>
    </footer>
  )
}
