import { ArrowUp } from 'lucide-react'
import { site } from '../../data'
import { useLocalTime } from '../../hooks/useLocalTime'
import { scrollToTop } from '../../lib/smoothScroll'
import { StarMark } from '../ui/StarMark'

export function Footer() {
  const time = useLocalTime()

  return (
    <footer className="border-t border-white/10">
      <div className="shell flex flex-col gap-5 py-7 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5 font-mono text-[8px] uppercase tracking-[0.18em] text-dim">
          <StarMark className="h-2.5 w-2.5 text-lime" />
          © 2026 {site.name}
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-[8px] uppercase tracking-[0.16em] text-dim">
          <span>Semarang, ID — {time}</span>
          <a
            href={site.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-lime"
          >
            GitHub
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2 text-smoke transition-colors hover:text-lime"
          >
            Back to top
            <ArrowUp
              className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </footer>
  )
}
