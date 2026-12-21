import { useId } from 'react'

export type PlanetPalette =
  | 'pink'
  | 'lavender'
  | 'butter'
  | 'mint'
  | 'peach'
  | 'lilac'
  | 'apricot'

const PALETTES: Record<
  PlanetPalette,
  { main: string; light: string; shade: string; ring: string; crater: string }
> = {
  pink: {
    main: '#F5B8C8',
    light: '#FCE0E8',
    shade: '#E193AA',
    ring: '#C8B6F0',
    crater: '#E59CB2',
  },
  lavender: {
    main: '#C8B6F0',
    light: '#E7DEFA',
    shade: '#A792DC',
    ring: '#FFE59A',
    crater: '#B29CE4',
  },
  butter: {
    main: '#FFE59A',
    light: '#FFF3CC',
    shade: '#F1CA6B',
    ring: '#F5B8C8',
    crater: '#F3D07A',
  },
  mint: {
    main: '#B8DDC5',
    light: '#DFF2E6',
    shade: '#8EC1A1',
    ring: '#C8B6F0',
    crater: '#9BCBAD',
  },
  peach: {
    main: '#FFB99E',
    light: '#FFD9C9',
    shade: '#EC9576',
    ring: '#FFE59A',
    crater: '#F29F81',
  },
  lilac: {
    main: '#D9C2F5',
    light: '#EFE4FC',
    shade: '#B798E0',
    ring: '#B8DDC5',
    crater: '#C4A8E9',
  },
  apricot: {
    main: '#FFD0A6',
    light: '#FFE7D1',
    shade: '#EEA973',
    ring: '#F5B8C8',
    crater: '#F3B685',
  },
}

interface PastelPlanetProps {
  palette: PlanetPalette
  ring?: boolean
  ringTilt?: number
  className?: string
  craters?: boolean
}

export function PastelPlanet({
  palette,
  ring = false,
  ringTilt = -18,
  className = 'h-16 w-16',
  craters = true,
}: PastelPlanetProps) {
  const id = useId()
  const colors = PALETTES[palette]

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <radialGradient id={`planet-grad-${id}`} cx="34%" cy="28%" r="70%">
          <stop offset="0%" stopColor={colors.light} />
          <stop offset="56%" stopColor={colors.main} />
          <stop offset="100%" stopColor={colors.shade} />
        </radialGradient>
      </defs>

      {ring && (
        <ellipse
          cx="60"
          cy="62"
          rx="52"
          ry="16"
          transform={`rotate(${ringTilt} 60 62)`}
          stroke={colors.ring}
          strokeWidth="6"
          strokeLinecap="round"
          opacity="0.72"
        />
      )}

      <circle
        cx="60"
        cy="60"
        r="34"
        fill={`url(#planet-grad-${id})`}
        stroke="#382C43"
        strokeWidth="2.2"
        strokeOpacity="0.18"
      />

      {/* Soft glossy highlight */}
      <ellipse
        cx="46"
        cy="44"
        rx="10"
        ry="6"
        transform="rotate(-28 46 44)"
        fill="#FFFDF9"
        fillOpacity="0.58"
      />
      <circle cx="38" cy="54" r="3" fill="#FFFDF9" fillOpacity="0.48" />

      {craters && (
        <>
          <circle cx="72" cy="52" r="5.5" fill={colors.crater} fillOpacity="0.45" />
          <circle cx="64" cy="73" r="4" fill={colors.crater} fillOpacity="0.4" />
          <circle cx="78" cy="68" r="2.6" fill={colors.crater} fillOpacity="0.38" />
        </>
      )}

      {/* Front ring arc overlapping planet */}
      {ring && (
        <path
          d="M 10 66 A 52 16 0 0 0 110 58"
          transform={`rotate(${ringTilt} 60 62)`}
          stroke={colors.ring}
          strokeWidth="6"
          strokeLinecap="round"
          opacity="0.92"
        />
      )}
    </svg>
  )
}

export function FlaggedMoon({ className = 'w-full max-w-[360px]' }: { className?: string }) {
  const id = useId()

  return (
    <svg
      viewBox="0 0 380 320"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <radialGradient id={`moon-${id}`} cx="35%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#FCE0E8" />
          <stop offset="58%" stopColor="#F5B8C8" />
          <stop offset="100%" stopColor="#E195AC" />
        </radialGradient>
        <linearGradient id={`cloud-back-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E7DEFA" />
          <stop offset="100%" stopColor="#C8B6F0" />
        </linearGradient>
        <linearGradient id={`cloud-front-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF6EC" />
          <stop offset="100%" stopColor="#FFE1D2" />
        </linearGradient>
      </defs>

      {/* Soft orbital halo */}
      <ellipse
        cx="205"
        cy="195"
        rx="158"
        ry="56"
        transform="rotate(-14 205 195)"
        stroke="#C8B6F0"
        strokeWidth="2.5"
        strokeDasharray="6 8"
        opacity="0.7"
      />

      {/* Little orbiting peach ringed planet */}
      <g transform="translate(46 92)">
        <ellipse
          cx="26"
          cy="26"
          rx="26"
          ry="8.5"
          transform="rotate(-18 26 26)"
          stroke="#FFE59A"
          strokeWidth="3.5"
        />
        <circle cx="26" cy="26" r="14" fill="#FFB99E" stroke="#382C43" strokeOpacity="0.2" strokeWidth="1.5" />
        <ellipse cx="21" cy="21" rx="4" ry="2.2" transform="rotate(-25 21 21)" fill="#FFFDF9" fillOpacity="0.55" />
      </g>

      {/* Little mint moon */}
      <circle cx="332" cy="118" r="11" fill="#B8DDC5" stroke="#382C43" strokeOpacity="0.18" strokeWidth="1.5" />
      <circle cx="328" cy="114" r="3" fill="#FFFDF9" fillOpacity="0.55" />

      {/* Sparkles */}
      <path
        d="M116 62c1.2 6.2 4.6 9.6 10.8 10.8-6.2 1.2-9.6 4.6-10.8 10.8-1.2-6.2-4.6-9.6-10.8-10.8 6.2-1.2 9.6-4.6 10.8-10.8Z"
        fill="#FFE59A"
      />
      <path
        d="M312 68c.8 4.2 3.1 6.5 7.3 7.3-4.2.8-6.5 3.1-7.3 7.3-.8-4.2-3.1-6.5-7.3-7.3 4.2-.8 6.5-3.1 7.3-7.3Z"
        fill="#F5B8C8"
      />

      {/* Flag planted on top of moon */}
      <g transform="translate(208 42)">
        <path
          d="M 4 74 L 4 8"
          stroke="#382C43"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M 6 10 C 24 6, 38 18, 56 14 C 46 25, 46 31, 56 40 C 38 42, 24 31, 6 36 Z"
          fill="#F5B8C8"
          stroke="#382C43"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <circle cx="4" cy="7" r="3.5" fill="#FFE59A" stroke="#382C43" strokeWidth="1.8" />
      </g>

      {/* Main pink cratered moon */}
      <circle
        cx="212"
        cy="202"
        r="92"
        fill={`url(#moon-${id})`}
        stroke="#382C43"
        strokeOpacity="0.18"
        strokeWidth="2.5"
      />
      <ellipse cx="174" cy="156" rx="22" ry="12" transform="rotate(-24 174 156)" fill="#FFFDF9" fillOpacity="0.45" />
      <circle cx="242" cy="166" r="14" fill="#DC8EA6" fillOpacity="0.45" />
      <circle cx="178" cy="212" r="18" fill="#DC8EA6" fillOpacity="0.38" />
      <circle cx="256" cy="216" r="10" fill="#DC8EA6" fillOpacity="0.42" />
      <circle cx="220" cy="186" r="6" fill="#DC8EA6" fillOpacity="0.4" />

      {/* Fluffy pastel clouds wrapping bottom of moon */}
      <path
        d="M 52 292 C 52 260, 82 240, 112 248 C 122 222, 158 214, 180 234 C 198 220, 232 224, 244 244 C 266 226, 306 232, 318 258 C 344 256, 362 272, 362 292 Z"
        fill={`url(#cloud-back-${id})`}
        opacity="0.88"
      />
      <path
        d="M 28 304 C 28 278, 54 264, 80 272 C 94 250, 130 248, 148 266 C 170 250, 206 256, 218 276 C 242 260, 282 266, 294 286 C 316 278, 344 288, 348 304 Z"
        fill={`url(#cloud-front-${id})`}
      />
    </svg>
  )
}

export function CloudDivider({ flip = false, className = '' }: { flip?: boolean; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none w-full overflow-hidden leading-none ${flip ? 'rotate-180' : ''} ${className}`}
    >
      <svg
        viewBox="0 0 1440 110"
        fill="none"
        preserveAspectRatio="none"
        className="h-12 w-full sm:h-16 md:h-20"
      >
        <path
          d="M0 78 C 110 38, 210 32, 310 62 C 400 22, 530 16, 630 56 C 740 18, 880 20, 980 58 C 1090 22, 1230 28, 1330 62 C 1380 48, 1415 52, 1440 64 L 1440 110 L 0 110 Z"
          fill="#EFE8FC"
          fillOpacity="0.65"
        />
        <path
          d="M0 92 C 140 54, 260 54, 380 82 C 500 44, 650 48, 760 82 C 880 46, 1040 48, 1150 82 C 1260 54, 1365 58, 1440 78 L 1440 110 L 0 110 Z"
          fill="#FFF9EF"
        />
      </svg>
    </div>
  )
}
