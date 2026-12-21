import type { ProjectViewMode } from '../../types'

interface ModeToggleProps {
  mode: ProjectViewMode
  onChange: (mode: ProjectViewMode) => void
  className?: string
}

const modes: ProjectViewMode[] = ['spiral', 'list']

export function ModeToggle({ mode, onChange, className = '' }: ModeToggleProps) {
  return (
    <div
      className={`flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.2em] sm:gap-4 sm:text-[10px] ${className}`}
      role="group"
      aria-label="Project view mode"
    >
      <span className="hidden text-dim sm:inline">View</span>
      {modes.map((item, index) => {
        const active = mode === item
        return (
          <span key={item} className="flex items-center gap-3 sm:gap-4">
            {index > 0 && <span className="h-3 w-px bg-white/15" aria-hidden="true" />}
            <button
              type="button"
              onClick={() => onChange(item)}
              aria-pressed={active}
              className={`flex items-center gap-2 uppercase transition-colors duration-300 ${
                active ? 'text-lime' : 'text-dim hover:text-chalk'
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full transition-opacity ${
                  active ? 'bg-lime opacity-100' : 'bg-transparent opacity-0'
                }`}
                aria-hidden="true"
              />
              {item}
            </button>
          </span>
        )
      })}
    </div>
  )
}
