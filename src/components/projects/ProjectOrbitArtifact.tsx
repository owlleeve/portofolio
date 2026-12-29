import { useId } from 'react'
import type { Project } from '../../types'

interface ProjectOrbitArtifactProps {
  projectId: Project['id']
  size?: 'node' | 'preview'
  active?: boolean
}

/**
 * Four distinct celestial planets whose planet centers sit at the EXACT geometric center
 * (50%, 50%) of their viewBox so they lock onto their parametric orbital paths with 0px offset.
 */
export function ProjectOrbitArtifact({
  projectId,
  size = 'node',
  active = false,
}: ProjectOrbitArtifactProps) {
  const uid = useId()
  const isPreview = size === 'preview'

  // 1. TandaIU — Rose-Blush Planet (center exact: 70, 60 in 140x120)
  if (projectId === 'tandaiu') {
    const dim = isPreview ? 'h-30 w-35' : 'h-[62px] w-[72px] sm:h-[98px] sm:w-[114px]'
    return (
      <svg viewBox="0 0 140 120" fill="none" aria-hidden="true" className={dim}>
        <defs>
          <radialGradient id={`tanda-body-${uid}`} cx="36%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FDE2EA" />
            <stop offset="60%" stopColor="#F5B8C8" />
            <stop offset="100%" stopColor="#DF92AA" />
          </radialGradient>
        </defs>

        <ellipse
          cx="70"
          cy="60"
          rx="54"
          ry="16"
          transform="rotate(-18 70 60)"
          stroke="#FFF9EF"
          strokeWidth="2.8"
          opacity="0.92"
        />
        <circle
          cx="70"
          cy="60"
          r="30"
          fill={`url(#tanda-body-${uid})`}
          stroke="#382C43"
          strokeOpacity={active ? '0.32' : '0.18'}
          strokeWidth="1.5"
        />
        <path
          d="M 48 47 C 57 39, 72 38, 83 44"
          stroke="#FFFDF9"
          strokeOpacity="0.65"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <circle cx="83" cy="56" r="4.5" fill="#D989A3" fillOpacity="0.35" />
        <circle cx="59" cy="71" r="6.5" fill="#D989A3" fillOpacity="0.28" />

        <path
          d="M 19 76 C 42 82, 95 65, 121 44"
          stroke="#FFF9EF"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="114" cy="36" r="7" fill="#B8DDC5" stroke="#382C43" strokeOpacity="0.22" strokeWidth="1.2" />
      </svg>
    )
  }

  // 2. Ruvana — Mint-Sage Planet (center exact: 78, 64 in 156x128)
  if (projectId === 'ruvana') {
    const dim = isPreview ? 'h-32 w-38' : 'h-[66px] w-[80px] sm:h-[110px] sm:w-[132px]'
    return (
      <svg viewBox="0 0 156 128" fill="none" aria-hidden="true" className={dim}>
        <defs>
          <radialGradient id={`ruva-body-${uid}`} cx="34%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#E4F5EA" />
            <stop offset="58%" stopColor="#B8DDC5" />
            <stop offset="100%" stopColor="#8BBF9E" />
          </radialGradient>
        </defs>

        <ellipse
          cx="78"
          cy="64"
          rx="64"
          ry="18"
          transform="rotate(13 78 64)"
          stroke="#EFE8FC"
          strokeWidth="7"
          opacity="0.92"
        />
        <ellipse
          cx="78"
          cy="64"
          rx="64"
          ry="18"
          transform="rotate(13 78 64)"
          stroke="#382C43"
          strokeOpacity="0.16"
          strokeWidth="1.1"
        />
        <circle
          cx="78"
          cy="64"
          r="34"
          fill={`url(#ruva-body-${uid})`}
          stroke="#382C43"
          strokeOpacity={active ? '0.32' : '0.18'}
          strokeWidth="1.5"
        />
        <ellipse
          cx="78"
          cy="64"
          rx="17"
          ry="33"
          stroke="#FFFDF9"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <path
          d="M 47 56 C 63 63, 93 63, 109 56"
          stroke="#FFFDF9"
          strokeOpacity="0.5"
          strokeWidth="1.3"
        />
        <path
          d="M 16 50 C 40 78, 112 92, 140 78"
          stroke="#EFE8FC"
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        <path
          d="M 16 50 C 40 78, 112 92, 140 78"
          stroke="#C8B6F0"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx="30" cy="36" r="5.5" fill="#FFE59A" stroke="#382C43" strokeOpacity="0.2" strokeWidth="1.1" />
        <circle cx="128" cy="94" r="4.8" fill="#FFB99E" stroke="#382C43" strokeOpacity="0.2" strokeWidth="1.1" />
      </svg>
    )
  }

  // 3. FuriosaRacing — Peach-Apricot Planet (center exact: 72, 58 in 144x116)
  if (projectId === 'furiosa-racing') {
    const dim = isPreview ? 'h-28 w-35' : 'h-[58px] w-[72px] sm:h-[92px] sm:w-[114px]'
    return (
      <svg viewBox="0 0 144 116" fill="none" aria-hidden="true" className={dim}>
        <defs>
          <radialGradient id={`furi-body-${uid}`} cx="38%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FFE1D4" />
            <stop offset="58%" stopColor="#FFB99E" />
            <stop offset="100%" stopColor="#E68F70" />
          </radialGradient>
        </defs>

        <ellipse
          cx="72"
          cy="58"
          rx="52"
          ry="15"
          transform="rotate(-26 72 58)"
          stroke="#FFE59A"
          strokeWidth="3.2"
        />
        <circle
          cx="72"
          cy="58"
          r="28"
          fill={`url(#furi-body-${uid})`}
          stroke="#382C43"
          strokeOpacity={active ? '0.32' : '0.18'}
          strokeWidth="1.5"
        />
        <path
          d="M 51 45 C 63 41, 80 45, 93 52"
          stroke="#FFF9EF"
          strokeOpacity="0.65"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M 48 58 C 63 56, 80 60, 96 67"
          stroke="#382C43"
          strokeOpacity="0.14"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M 27 80 C 54 76, 95 54, 117 36"
          stroke="#FFE59A"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M 118 27 L 120 32 L 125 34 L 120 36 L 118 41 L 116 36 L 111 34 L 116 32 Z"
          fill="#FFE59A"
          stroke="#382C43"
          strokeOpacity="0.2"
          strokeWidth="1"
        />
      </svg>
    )
  }

  // 4. Board-Game — Lilac-Plum Dice Planet (center exact: 74, 60 in 148x120)
  if (projectId === 'board-game') {
    const dim = isPreview ? 'h-30 w-36' : 'h-[62px] w-[76px] sm:h-[98px] sm:w-[120px]'
    return (
      <svg viewBox="0 0 148 120" fill="none" aria-hidden="true" className={dim}>
        <defs>
          <radialGradient id={`board-body-${uid}`} cx="35%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#F2E9FE" />
            <stop offset="58%" stopColor="#D9C2F5" />
            <stop offset="100%" stopColor="#B190DE" />
          </radialGradient>
        </defs>

        <ellipse
          cx="74"
          cy="60"
          rx="58"
          ry="17"
          transform="rotate(15 74 60)"
          stroke="#B8DDC5"
          strokeWidth="3.2"
          opacity="0.92"
        />
        <circle
          cx="74"
          cy="60"
          r="30"
          fill={`url(#board-body-${uid})`}
          stroke="#382C43"
          strokeOpacity={active ? '0.32' : '0.18'}
          strokeWidth="1.5"
        />
        <path
          d="M 53 45 C 63 39, 77 39, 88 45"
          stroke="#FFFDF9"
          strokeOpacity="0.65"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {/* Playful board-game dice pips */}
        <circle cx="64" cy="54" r="3" fill="#FFF9EF" fillOpacity="0.88" />
        <circle cx="84" cy="54" r="3" fill="#FFF9EF" fillOpacity="0.88" />
        <circle cx="74" cy="64" r="3.2" fill="#FFE59A" />
        <circle cx="64" cy="73" r="3" fill="#FFF9EF" fillOpacity="0.88" />
        <circle cx="84" cy="73" r="3" fill="#FFF9EF" fillOpacity="0.88" />

        <path
          d="M 19 46 C 42 74, 108 86, 129 74"
          stroke="#B8DDC5"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <circle cx="28" cy="40" r="5.5" fill="#F5B8C8" stroke="#382C43" strokeOpacity="0.22" strokeWidth="1.1" />
        <circle cx="122" cy="78" r="4.5" fill="#FFE59A" stroke="#382C43" strokeOpacity="0.22" strokeWidth="1.1" />
      </svg>
    )
  }

  // 5. Owlleeve Journal — Butter-Gold Story Planet (center exact: 72, 60 in 144x120)
  if (projectId === 'owlleeve-journal') {
    const dim = isPreview ? 'h-30 w-35' : 'h-[62px] w-[74px] sm:h-[98px] sm:w-[116px]'
    return (
      <svg viewBox="0 0 144 120" fill="none" aria-hidden="true" className={dim}>
        <defs>
          <radialGradient id={`journal-body-${uid}`} cx="36%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#FFF6D6" />
            <stop offset="58%" stopColor="#FFE59A" />
            <stop offset="100%" stopColor="#EBC567" />
          </radialGradient>
        </defs>

        <ellipse
          cx="72"
          cy="60"
          rx="55"
          ry="16"
          transform="rotate(-14 72 60)"
          stroke="#F5B8C8"
          strokeWidth="3"
          opacity="0.92"
        />
        <circle
          cx="72"
          cy="60"
          r="29"
          fill={`url(#journal-body-${uid})`}
          stroke="#382C43"
          strokeOpacity={active ? '0.32' : '0.18'}
          strokeWidth="1.5"
        />
        <path
          d="M 52 46 C 61 40, 75 40, 86 46"
          stroke="#FFFDF9"
          strokeOpacity="0.72"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {/* Subtle notebook lines on planet */}
        <path
          d="M 55 60 H 89 M 58 68 H 84"
          stroke="#382C43"
          strokeOpacity="0.18"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M 20 72 C 44 80, 98 66, 124 48"
          stroke="#F5B8C8"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M 116 32 L 118 37 L 123 39 L 118 41 L 116 46 L 114 41 L 109 39 L 114 37 Z"
          fill="#FFF9EF"
          stroke="#382C43"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
        <circle cx="28" cy="76" r="5" fill="#C8B6F0" stroke="#382C43" strokeOpacity="0.22" strokeWidth="1.1" />
      </svg>
    )
  }

  // 6. BPI Challenge 2017 Analyzer — Lavender Constellation Planet (center exact: 72, 61 in 144x122)
  const dim = isPreview ? 'h-30 w-35' : 'h-[64px] w-[76px] sm:h-[100px] sm:w-[118px]'
  return (
    <svg viewBox="0 0 144 122" fill="none" aria-hidden="true" className={dim}>
      <defs>
        <radialGradient id={`bpi-body-${uid}`} cx="36%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#ECE3FC" />
          <stop offset="58%" stopColor="#C8B6F0" />
          <stop offset="100%" stopColor="#9E87D4" />
        </radialGradient>
      </defs>

      <ellipse
        cx="72"
        cy="61"
        rx="56"
        ry="19"
        transform="rotate(8 72 61)"
        stroke="#382C43"
        strokeOpacity="0.2"
        strokeWidth="1.35"
        strokeDasharray="4 6"
      />
      <circle
        cx="72"
        cy="61"
        r="31"
        fill={`url(#bpi-body-${uid})`}
        stroke="#382C43"
        strokeOpacity={active ? '0.32' : '0.18'}
        strokeWidth="1.5"
      />
      <path
        d="M 53 54 L 68 45 L 85 55 L 74 73 L 53 54 Z M 68 45 L 74 73"
        stroke="#FFFDF9"
        strokeOpacity="0.72"
        strokeWidth="1.35"
      />
      <circle cx="53" cy="54" r="2.6" fill="#FFFDF9" />
      <circle cx="68" cy="45" r="3" fill="#FFE59A" />
      <circle cx="85" cy="55" r="2.6" fill="#F5B8C8" />
      <circle cx="74" cy="73" r="2.6" fill="#B8DDC5" />
      <circle cx="24" cy="54" r="4.6" fill="#FFF9EF" stroke="#382C43" strokeOpacity="0.22" strokeWidth="1.1" />
      <circle cx="120" cy="68" r="5" fill="#F5B8C8" stroke="#382C43" strokeOpacity="0.22" strokeWidth="1.1" />
    </svg>
  )
}

/** Quiet, refined celestial astrolabe focal mark that never competes with the project planets */
export function CelestialCore({
  label,
  sublabel,
}: {
  label: string
  sublabel: string
}) {
  return (
    <div className="pointer-events-none relative flex flex-col items-center justify-center">
      <svg
        viewBox="0 0 140 140"
        fill="none"
        aria-hidden="true"
        className="h-20 w-20 sm:h-28 sm:w-28"
      >
        <circle
          cx="70"
          cy="70"
          r="54"
          stroke="#382C43"
          strokeOpacity="0.1"
          strokeWidth="1"
          strokeDasharray="3 6"
        />
        <circle
          cx="70"
          cy="70"
          r="30"
          fill="#FFF9EF"
          fillOpacity="0.88"
          stroke="#382C43"
          strokeOpacity="0.14"
          strokeWidth="1.2"
        />
        <path
          d="M 70 46 C 70.6 50.5 72.5 52.4 77 53 C 72.5 53.6 70.6 55.5 70 60 C 69.4 55.5 67.5 53.6 63 53 C 67.5 52.4 69.4 50.5 70 46 Z"
          fill="#FFE59A"
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center pt-5 text-center">
        <span className="font-mono text-[8.5px] font-semibold uppercase tracking-[0.16em] text-plum-muted">
          {sublabel}
        </span>
        <span className="max-w-[90px] truncate font-display text-[11px] font-semibold text-plum">
          {label}
        </span>
      </div>
    </div>
  )
}
