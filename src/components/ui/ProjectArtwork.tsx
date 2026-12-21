import type { ReactNode } from 'react'
import type { ArtworkVariant } from '../../types'

interface ProjectArtworkProps {
  variant: ArtworkVariant
  className?: string
}

const chalk = '#f1f1ec'
const lime = '#c4f36a'
const mono = 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace'
const sans = 'Inter Tight, Helvetica Neue, Arial, sans-serif'

function Frame({
  children,
  background = '#0d0d0d',
  label,
  sublabel,
}: {
  children: ReactNode
  background?: string
  label: string
  sublabel: string
}) {
  return (
    <svg
      viewBox="0 0 480 360"
      className="h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      role="presentation"
      focusable="false"
    >
      <rect width="480" height="360" fill={background} />
      <g stroke={chalk} strokeOpacity="0.055">
        <path d="M0 80H480M0 160H480M0 240H480M0 320H480M80 0V360M160 0V360M240 0V360M320 0V360M400 0V360" />
      </g>
      {children}
      <rect
        x="12"
        y="12"
        width="456"
        height="336"
        fill="none"
        stroke={chalk}
        strokeOpacity="0.13"
      />
      <text
        x="28"
        y="38"
        fill={chalk}
        fillOpacity="0.82"
        fontFamily={mono}
        fontSize="8.5"
        letterSpacing="2.4"
      >
        {label}
      </text>
      <text
        x="28"
        y="328"
        fill={chalk}
        fillOpacity="0.42"
        fontFamily={mono}
        fontSize="7.5"
        letterSpacing="2"
      >
        {sublabel}
      </text>
    </svg>
  )
}

function DriftArtwork() {
  return (
    <Frame background="#0b0d0c" label="PAVANA" sublabel="AIR / WIND / HOTSPOT">
      <defs>
        <radialGradient id="drift-orb" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor={lime} stopOpacity="0.95" />
          <stop offset="55%" stopColor={lime} stopOpacity="0.16" />
          <stop offset="100%" stopColor={lime} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="drift-line" x1="0" x2="1">
          <stop offset="0%" stopColor={chalk} stopOpacity="0" />
          <stop offset="50%" stopColor={chalk} stopOpacity="0.8" />
          <stop offset="100%" stopColor={chalk} stopOpacity="0.05" />
        </linearGradient>
      </defs>
      <circle cx="342" cy="148" r="128" fill="url(#drift-orb)" />
      <circle cx="342" cy="148" r="59" fill="none" stroke={lime} strokeWidth="1.5" />
      <circle
        cx="342"
        cy="148"
        r="84"
        fill="none"
        stroke={chalk}
        strokeOpacity="0.2"
        strokeDasharray="2 8"
      />
      <circle cx="342" cy="148" r="112" fill="none" stroke={chalk} strokeOpacity="0.08" />
      <path
        d="M-20 256C76 214 118 288 208 246S356 178 500 232"
        fill="none"
        stroke="url(#drift-line)"
        strokeWidth="1.2"
      />
      <path
        d="M-20 284C76 242 118 316 208 274S356 206 500 260"
        fill="none"
        stroke={chalk}
        strokeOpacity="0.12"
        strokeWidth="1"
      />
      <path
        d="M-20 228C76 186 118 260 208 218S356 150 500 204"
        fill="none"
        stroke={lime}
        strokeOpacity="0.48"
        strokeWidth="1"
        strokeDasharray="2 7"
      />
      <g fill={chalk}>
        <circle cx="86" cy="86" r="2.4" />
        <circle cx="108" cy="86" r="2.4" opacity="0.4" />
        <circle cx="130" cy="86" r="2.4" opacity="0.16" />
      </g>
      <text x="86" y="70" fill={chalk} fillOpacity="0.42" fontFamily={mono} fontSize="6.5" letterSpacing="1.6">
        PM2.5
      </text>
      <text x="304" y="292" fill={lime} fillOpacity="0.85" fontFamily={mono} fontSize="6.5" letterSpacing="1.6">
        06.97 S / 110.42 E
      </text>
    </Frame>
  )
}

function SignalArtwork() {
  return (
    <Frame background="#0c0c0b" label="TANDAIU" sublabel="PRESENSI / MOBILE">
      <path
        d="M42 312C42 206 120 128 218 128"
        fill="none"
        stroke={lime}
        strokeWidth="22"
        strokeLinecap="round"
        strokeOpacity="0.1"
      />
      <path
        d="M62 328C62 224 140 142 238 142"
        fill="none"
        stroke={lime}
        strokeOpacity="0.45"
        strokeWidth="1"
        strokeDasharray="2 8"
      />
      <rect
        x="158"
        y="34"
        width="164"
        height="292"
        rx="18"
        fill="#121310"
        stroke={chalk}
        strokeOpacity="0.34"
      />
      <rect
        x="168"
        y="44"
        width="144"
        height="272"
        rx="12"
        fill="none"
        stroke={chalk}
        strokeOpacity="0.09"
      />
      <circle cx="240" cy="56" r="2.5" fill={chalk} fillOpacity="0.55" />
      <rect x="182" y="76" width="116" height="46" rx="5" fill={lime} />
      <text x="194" y="95" fill="#0a0a0a" fontFamily={sans} fontSize="11" fontWeight="600" letterSpacing="0.4">
        PRACTICUM
      </text>
      <text x="194" y="109" fill="#0a0a0a" fillOpacity="0.7" fontFamily={mono} fontSize="6" letterSpacing="1.3">
        ATTENDANCE / LIVE
      </text>
      <g>
        {[140, 178, 216, 254].map((y, index) => (
          <g key={y}>
            <circle
              cx="194"
              cy={y}
              r="7"
              fill="none"
              stroke={index < 2 ? lime : chalk}
              strokeOpacity={index < 2 ? 1 : 0.28}
              strokeWidth="1.2"
            />
            {index < 2 && (
              <path
                d={`M190.5 ${y}l2.4 2.4 4-5`}
                fill="none"
                stroke={lime}
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
            <rect
              x="210"
              y={y - 4}
              width={index === 0 ? 66 : index === 1 ? 54 : 62}
              height="4"
              rx="2"
              fill={chalk}
              fillOpacity={index < 2 ? 0.5 : 0.16}
            />
            <rect
              x="210"
              y={y + 4}
              width={index === 0 ? 40 : 48}
              height="3"
              rx="1.5"
              fill={chalk}
              fillOpacity="0.12"
            />
          </g>
        ))}
      </g>
      <rect x="182" y="284" width="116" height="1" fill={chalk} fillOpacity="0.12" />
      <circle cx="240" cy="301" r="2" fill={lime} />
      <text x="368" y="84" fill={lime} fontFamily={mono} fontSize="7" letterSpacing="1.6">
        14:32
      </text>
      <text x="368" y="98" fill={chalk} fillOpacity="0.35" fontFamily={mono} fontSize="6" letterSpacing="1.4">
        SESSION 04
      </text>
    </Frame>
  )
}

function GraphArtwork() {
  return (
    <Frame background="#0b0b0b" label="HAWK-EYE" sublabel="EVIDENCE / GRAPH">
      <defs>
        <radialGradient id="graph-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={lime} stopOpacity="0.22" />
          <stop offset="100%" stopColor={lime} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="240" cy="180" r="150" fill="url(#graph-glow)" />
      <g stroke={lime} strokeWidth="1.1" strokeOpacity="0.66">
        <path d="M92 262L172 172L262 220L352 118" />
        <path d="M172 172L236 86" />
        <path d="M262 220L342 286" />
        <path d="M172 172L262 220" strokeOpacity="0.28" />
        <path d="M262 220L236 86" strokeOpacity="0.28" />
      </g>
      <g fill={chalk}>
        <circle cx="92" cy="262" r="4" />
        <circle cx="172" cy="172" r="5" />
        <circle cx="236" cy="86" r="3.4" />
        <circle cx="262" cy="220" r="5" />
        <circle cx="342" cy="286" r="3.4" />
      </g>
      <circle cx="352" cy="118" r="6" fill={lime} />
      <circle cx="352" cy="118" r="18" fill="none" stroke={lime} strokeOpacity="0.55" />
      <circle cx="352" cy="118" r="30" fill="none" stroke={chalk} strokeOpacity="0.12" strokeDasharray="2 6" />
      <circle cx="172" cy="172" r="16" fill="none" stroke={lime} strokeOpacity="0.5" />
      <circle cx="262" cy="220" r="26" fill="none" stroke={chalk} strokeOpacity="0.14" strokeDasharray="2 6" />
      <path d="M352 70v-14M352 166v14M304 118h-14M400 118h14" stroke={chalk} strokeOpacity="0.24" />
      <text x="90" y="292" fill={chalk} fillOpacity="0.38" fontFamily={mono} fontSize="6" letterSpacing="1.4">
        NODE / 01
      </text>
      <text x="322" y="158" fill={lime} fillOpacity="0.9" fontFamily={mono} fontSize="6" letterSpacing="1.4">
        SOURCE
      </text>
    </Frame>
  )
}

function PressArtwork() {
  return (
    <Frame background="#0d0d0c" label="PUBLISHING" sublabel="ISSUE / ARCHIVE">
      <g transform="translate(130 54)">
        <rect x="38" y="36" width="188" height="242" fill="none" stroke={chalk} strokeOpacity="0.1" />
        <rect x="19" y="18" width="188" height="242" fill="#111210" stroke={chalk} strokeOpacity="0.18" />
        <rect x="0" y="0" width="188" height="242" fill="#151612" stroke={chalk} strokeOpacity="0.34" />
        <text x="18" y="78" fill={chalk} fontFamily={sans} fontSize="70" fontWeight="500" letterSpacing="-3">
          Aa
        </text>
        <rect x="18" y="98" width="52" height="5" fill={lime} />
        <g fill={chalk} fillOpacity="0.2">
          <rect x="18" y="122" width="148" height="3" />
          <rect x="18" y="132" width="128" height="3" />
          <rect x="18" y="142" width="138" height="3" />
          <rect x="18" y="152" width="92" height="3" />
        </g>
        <g fill={chalk} fillOpacity="0.08">
          <rect x="18" y="174" width="148" height="3" />
          <rect x="18" y="184" width="112" height="3" />
          <rect x="18" y="194" width="132" height="3" />
        </g>
        <text x="18" y="224" fill={chalk} fillOpacity="0.34" fontFamily={mono} fontSize="6.5" letterSpacing="1.6">
          MANUSCRIPT / 04
        </text>
      </g>
      <circle cx="390" cy="266" r="48" fill={lime} />
      <circle cx="390" cy="266" r="34" fill="none" stroke="#0a0a0a" strokeOpacity="0.35" />
      <text x="390" y="262" fill="#0a0a0a" fontFamily={mono} fontSize="6.5" letterSpacing="1.2" textAnchor="middle">
        EDITION
      </text>
      <text x="390" y="274" fill="#0a0a0a" fontFamily={mono} fontSize="8" letterSpacing="1.2" textAnchor="middle">
        VOL. 04
      </text>
      <path d="M352 64h76M352 76h52" stroke={chalk} strokeOpacity="0.18" />
    </Frame>
  )
}

function GridArtwork() {
  return (
    <Frame background="#0c0c0b" label="SKP / DPUPK" sublabel="SYSTEM / STRUCTURE">
      <rect
        x="70"
        y="66"
        width="340"
        height="238"
        fill="#121210"
        stroke={chalk}
        strokeOpacity="0.3"
      />
      <rect x="70" y="66" width="340" height="38" fill="#171713" />
      <circle cx="90" cy="85" r="3" fill={lime} />
      <rect x="104" y="82" width="66" height="5" rx="2.5" fill={chalk} fillOpacity="0.42" />
      <rect x="330" y="79" width="60" height="11" rx="2" fill={lime} fillOpacity="0.9" />
      <rect x="92" y="128" width="82" height="54" fill={lime} />
      <rect x="182" y="128" width="82" height="54" fill="none" stroke={chalk} strokeOpacity="0.18" />
      <rect x="272" y="128" width="112" height="54" fill="none" stroke={chalk} strokeOpacity="0.18" />
      <rect x="92" y="128" width="82" height="54" fill="none" stroke={lime} strokeOpacity="0.9" />
      <text x="104" y="150" fill="#0a0a0a" fontFamily={mono} fontSize="7" letterSpacing="1.2">
        ACTIVE
      </text>
      <text x="104" y="166" fill="#0a0a0a" fillOpacity="0.62" fontFamily={mono} fontSize="6" letterSpacing="1">
        08 RECORDS
      </text>
      <rect x="92" y="198" width="142" height="10" fill={chalk} fillOpacity="0.35" />
      <rect x="92" y="218" width="108" height="4" fill={chalk} fillOpacity="0.14" />
      <rect x="92" y="229" width="128" height="4" fill={chalk} fillOpacity="0.1" />
      <rect x="92" y="240" width="94" height="4" fill={chalk} fillOpacity="0.1" />
      <rect x="272" y="198" width="112" height="72" fill="none" stroke={chalk} strokeOpacity="0.13" strokeDasharray="3 5" />
      <circle cx="328" cy="234" r="18" fill="none" stroke={lime} strokeOpacity="0.7" strokeWidth="1.6" />
      <path d="M318 234h20M328 224v20" stroke={lime} strokeOpacity="0.7" strokeWidth="1.2" />
      <text x="92" y="282" fill={chalk} fillOpacity="0.3" fontFamily={mono} fontSize="6" letterSpacing="1.4">
        STATUS / IN PROGRESS
      </text>
      <text x="322" y="282" fill={lime} fillOpacity="0.7" fontFamily={mono} fontSize="6" letterSpacing="1.4">
        SYNC 100%
      </text>
    </Frame>
  )
}

function BoardArtwork() {
  const cells = []
  for (let row = 0; row < 4; row += 1) {
    for (let col = 0; col < 4; col += 1) {
      if ((row + col) % 2 === 0) {
        cells.push(
          <rect
            key={`${row}-${col}`}
            x={72 + col * 31}
            y={152 + row * 31}
            width="31"
            height="31"
            fill={chalk}
            fillOpacity="0.16"
          />,
        )
      }
    }
  }

  return (
    <Frame background="#0b0c0a" label="BOARD-GAME" sublabel="PLAY / COLLABORATE">
      <path
        d="M318 42a116 116 0 1 1-102 172"
        fill="none"
        stroke={lime}
        strokeWidth="22"
        strokeLinecap="round"
        strokeOpacity="0.13"
      />
      <g>{cells}</g>
      <rect x="72" y="152" width="124" height="124" fill="none" stroke={chalk} strokeOpacity="0.26" />
      <g transform="translate(278 70) rotate(9)">
        <rect x="0" y="0" width="82" height="82" rx="12" fill="#151612" stroke={chalk} strokeOpacity="0.36" />
        <circle cx="23" cy="23" r="4.5" fill={lime} />
        <circle cx="59" cy="23" r="4.5" fill={chalk} fillOpacity="0.7" />
        <circle cx="41" cy="41" r="4.5" fill={chalk} fillOpacity="0.7" />
        <circle cx="23" cy="59" r="4.5" fill={chalk} fillOpacity="0.7" />
        <circle cx="59" cy="59" r="4.5" fill={chalk} fillOpacity="0.7" />
      </g>
      <g transform="translate(338 214) rotate(-13)">
        <rect x="0" y="0" width="70" height="70" rx="10" fill={lime} />
        <circle cx="20" cy="20" r="4" fill="#0a0a0a" />
        <circle cx="50" cy="20" r="4" fill="#0a0a0a" />
        <circle cx="35" cy="35" r="4" fill="#0a0a0a" />
        <circle cx="20" cy="50" r="4" fill="#0a0a0a" />
        <circle cx="50" cy="50" r="4" fill="#0a0a0a" />
      </g>
      <path d="M214 306C274 292 330 274 398 236" fill="none" stroke={chalk} strokeOpacity="0.18" strokeDasharray="2 7" />
      <text x="72" y="132" fill={chalk} fillOpacity="0.35" fontFamily={mono} fontSize="6" letterSpacing="1.4">
        TURN 06
      </text>
    </Frame>
  )
}

function CycleArtwork() {
  return (
    <Frame background="#0c0d0a" label="ZERO-WASTE" sublabel="REDUCE / REUSE">
      <g fill="none" strokeLinecap="round">
        <path d="M240 92a100 100 0 0 1 100 100" stroke={lime} strokeWidth="12" />
        <path d="M340 192a100 100 0 0 1-100 100" stroke={chalk} strokeOpacity="0.35" strokeWidth="12" />
        <path d="M240 292a100 100 0 0 1-100-100" stroke={chalk} strokeOpacity="0.18" strokeWidth="12" />
        <path d="M140 192a100 100 0 0 1 100-100" stroke={lime} strokeOpacity="0.28" strokeWidth="12" />
      </g>
      <path d="M240 78l13 22h-26z" fill={lime} />
      <path d="M354 192l-22 13v-26z" fill={chalk} fillOpacity="0.6" />
      <path d="M240 306l-13-22h26z" fill={chalk} fillOpacity="0.3" />
      <path d="M126 192l22-13v26z" fill={lime} fillOpacity="0.4" />
      <path
        d="M240 146c38 22 50 60 32 86-38-14-50-50-32-86Z"
        fill={chalk}
        fillOpacity="0.88"
      />
      <path
        d="M240 170c-24 18-30 42-19 60 24-9 32-33 19-60Z"
        fill={lime}
      />
      <text x="330" y="86" fill={lime} fillOpacity="0.8" fontFamily={mono} fontSize="6.5" letterSpacing="1.4">
        CYCLE 04
      </text>
      <text x="330" y="100" fill={chalk} fillOpacity="0.32" fontFamily={mono} fontSize="6" letterSpacing="1.2">
        CLOSED LOOP
      </text>
      <g stroke={chalk} strokeOpacity="0.08">
        <path d="M0 56H480M0 304H480M56 0V360M424 0V360" />
      </g>
    </Frame>
  )
}

const artworkByVariant: Record<ArtworkVariant, () => ReactNode> = {
  drift: DriftArtwork,
  signal: SignalArtwork,
  graph: GraphArtwork,
  press: PressArtwork,
  grid: GridArtwork,
  board: BoardArtwork,
  cycle: CycleArtwork,
}

export function ProjectArtwork({ variant, className }: ProjectArtworkProps) {
  const Artwork = artworkByVariant[variant]

  return (
    <div className={className}>
      <Artwork />
    </div>
  )
}
