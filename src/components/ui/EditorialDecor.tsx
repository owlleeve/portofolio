import type { ReactNode } from 'react'

export function HandDrawnUnderline({
  className = 'w-40 text-pink',
}: {
  className?: string
}) {
  return (
    <svg
      viewBox="0 0 220 18"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M 4 12 C 42 4, 88 15, 134 7 C 166 2, 194 9, 216 6"
        stroke="currentColor"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function DoodleSwirl({ className = 'h-8 w-8 text-lavender' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M 8 36 C 10 18, 28 10, 38 18 C 44 23, 40 34, 31 33 C 24 32, 23 23, 29 21"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function DoodleSparkBurst({ className = 'h-9 w-9 text-butter' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M 10 34 L 16 14 M 22 36 L 32 18 M 28 39 L 40 32"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function StickerTag({
  children,
  className = '',
  tilt = '-rotate-2',
}: {
  children: ReactNode
  className?: string
  tilt?: string
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-xl border border-plum/14 px-3 py-1 font-mono text-[10.5px] font-semibold shadow-[0_8px_18px_-12px_rgba(56,44,67,0.28)] transition-transform duration-300 hover:rotate-0 hover:scale-105 ${tilt} ${className}`}
    >
      {children}
    </span>
  )
}

export function MiniCodeWindow({
  filename,
  lines,
  className = '',
}: {
  filename: string
  lines: { key: string; value: string; tone?: string }[]
  className?: string
}) {
  return (
    <div
      className={`rounded-2xl border border-plum/14 bg-cream-soft/96 p-3 shadow-[0_14px_30px_-16px_rgba(56,44,67,0.25)] backdrop-blur-sm transition-transform duration-300 hover:rotate-0 ${className}`}
    >
      <div className="flex items-center justify-between gap-3 border-b border-plum/8 pb-2">
        <span className="inline-flex items-center gap-1">
          <span className="h-2 w-2 rounded-full bg-pink" />
          <span className="h-2 w-2 rounded-full bg-butter" />
          <span className="h-2 w-2 rounded-full bg-mint" />
        </span>
        <span className="font-mono text-[9.5px] font-semibold text-plum-muted">
          {filename}
        </span>
      </div>
      <div className="mt-2 space-y-1 font-mono text-[10.5px] leading-snug">
        {lines.map((line) => (
          <div key={line.key} className="flex items-baseline gap-1.5 whitespace-nowrap">
            <span className="text-violet">{line.key}:</span>
            <span className={line.tone ?? 'font-semibold text-plum'}>
              {line.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
