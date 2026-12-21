import { LayoutGrid, Orbit } from 'lucide-react'
import type { ProjectViewMode } from '../../types'

interface ModeToggleProps {
  mode: ProjectViewMode
  onChange: (mode: ProjectViewMode) => void
}

export function ModeToggle({ mode, onChange }: ModeToggleProps) {
  const isList = mode === 'list'

  return (
    <div
      role="tablist"
      aria-label="Project view mode"
      className="relative inline-grid grid-cols-2 items-center rounded-full border border-plum/12 bg-cream p-1 shadow-xs"
    >
      {/* Sliding active pill indicator */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-1 left-1 top-1 w-[calc(50%-4px)] rounded-full bg-plum transition-transform duration-300 ease-out ${
          isList ? 'translate-x-full' : 'translate-x-0'
        }`}
      />

      <button
        type="button"
        role="tab"
        aria-selected={!isList}
        onClick={() => onChange('spiral')}
        className={`relative z-10 inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-1.5 font-display text-xs font-semibold transition-colors duration-200 sm:text-sm ${
          !isList ? 'text-cream' : 'text-plum-soft hover:text-plum'
        }`}
      >
        <Orbit className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Orbit</span>
      </button>

      <button
        type="button"
        role="tab"
        aria-selected={isList}
        onClick={() => onChange('list')}
        className={`relative z-10 inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-1.5 font-display text-xs font-semibold transition-colors duration-200 sm:text-sm ${
          isList ? 'text-cream' : 'text-plum-soft hover:text-plum'
        }`}
      >
        <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Showcase</span>
      </button>
    </div>
  )
}
