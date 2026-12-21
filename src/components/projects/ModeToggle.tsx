import { LayoutList, Orbit } from 'lucide-react'
import type { ProjectViewMode } from '../../types'

interface ModeToggleProps {
  mode: ProjectViewMode
  onChange: (mode: ProjectViewMode) => void
}

export function ModeToggle({ mode, onChange }: ModeToggleProps) {
  return (
    <div
      role="tablist"
      aria-label="Project view mode"
      className="inline-flex items-center rounded-full border border-plum/12 bg-cream-soft p-1 shadow-sm"
    >
      <button
        type="button"
        role="tab"
        aria-selected={mode === 'spiral'}
        onClick={() => onChange('spiral')}
        className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-display text-xs font-semibold transition-all duration-200 sm:text-sm ${
          mode === 'spiral'
            ? 'bg-plum text-cream shadow-sm'
            : 'text-plum-soft hover:text-plum'
        }`}
      >
        <Orbit className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Orbit</span>
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={mode === 'list'}
        onClick={() => onChange('list')}
        className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-display text-xs font-semibold transition-all duration-200 sm:text-sm ${
          mode === 'list'
            ? 'bg-plum text-cream shadow-sm'
            : 'text-plum-soft hover:text-plum'
        }`}
      >
        <LayoutList className="h-3.5 w-3.5" aria-hidden="true" />
        <span>All List</span>
      </button>
    </div>
  )
}
