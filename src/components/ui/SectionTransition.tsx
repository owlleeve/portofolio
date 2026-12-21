interface SectionTransitionProps {
  from: string
  to: string
  variant?: 'wave-left' | 'wave-right' | 'celestial-arc' | 'cloud-sweep'
}

/**
 * Seamless organic SVG divider connecting two sections with distinct pastel atmospheres,
 * accented with subtle orbital threads and tiny stars.
 */
export function SectionTransition({
  from,
  to,
  variant = 'wave-left',
}: SectionTransitionProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative z-10 -my-px w-full overflow-hidden leading-none"
      style={{ backgroundColor: from }}
    >
      {variant === 'wave-left' && (
        <svg
          viewBox="0 0 1440 84"
          fill="none"
          preserveAspectRatio="none"
          className="h-10 w-full sm:h-14 md:h-16"
        >
          <path
            d="M0 38 C 240 84, 520 4, 860 48 C 1100 78, 1300 36, 1440 20 L 1440 84 L 0 84 Z"
            fill={to}
          />
          <path
            d="M0 32 C 240 78, 520 -2, 860 42 C 1100 72, 1300 30, 1440 14"
            stroke="#C8B6F0"
            strokeOpacity="0.45"
            strokeWidth="1.5"
            strokeDasharray="5 8"
          />
          <circle cx="860" cy="42" r="3.5" fill="#FFE59A" />
        </svg>
      )}

      {variant === 'wave-right' && (
        <svg
          viewBox="0 0 1440 88"
          fill="none"
          preserveAspectRatio="none"
          className="h-10 w-full sm:h-14 md:h-16"
        >
          <path
            d="M0 20 C 220 4, 460 76, 780 42 C 1040 14, 1260 68, 1440 36 L 1440 88 L 0 88 Z"
            fill={to}
          />
          <path
            d="M0 14 C 220 -2, 460 70, 780 36 C 1040 8, 1260 62, 1440 30"
            stroke="#F5B8C8"
            strokeOpacity="0.55"
            strokeWidth="1.75"
            strokeDasharray="6 8"
          />
          <circle cx="460" cy="46" r="3.5" fill="#C8B6F0" />
          <circle cx="1040" cy="24" r="3.5" fill="#FFE59A" />
        </svg>
      )}

      {variant === 'celestial-arc' && (
        <svg
          viewBox="0 0 1440 84"
          fill="none"
          preserveAspectRatio="none"
          className="h-10 w-full sm:h-14 md:h-16"
        >
          <path
            d="M0 58 Q 720 -10, 1440 58 L 1440 84 L 0 84 Z"
            fill={to}
          />
          <path
            d="M0 54 Q 720 -14, 1440 54"
            stroke="#C8B6F0"
            strokeOpacity="0.48"
            strokeWidth="1.75"
            strokeDasharray="6 8"
          />
          <circle cx="720" cy="20" r="4" fill="#FFE59A" />
        </svg>
      )}

      {variant === 'cloud-sweep' && (
        <svg
          viewBox="0 0 1440 88"
          fill="none"
          preserveAspectRatio="none"
          className="h-11 w-full sm:h-15 md:h-18"
        >
          <path
            d="M0 60 C 160 22, 300 26, 420 54 C 540 20, 720 14, 860 48 C 1000 18, 1180 24, 1320 52 C 1375 42, 1412 44, 1440 50 L 1440 88 L 0 88 Z"
            fill={to}
            fillOpacity="0.45"
          />
          <path
            d="M0 70 C 190 34, 370 42, 520 66 C 680 32, 880 36, 1040 64 C 1190 38, 1330 44, 1440 60 L 1440 88 L 0 88 Z"
            fill={to}
          />
        </svg>
      )}
    </div>
  )
}
