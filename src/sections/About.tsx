import { useState } from 'react'
import { Code2, Lightbulb, Smartphone } from 'lucide-react'
import { site } from '../data'
import {
  DoodleSwirl,
  HandDrawnUnderline,
  StickerTag,
} from '../components/ui/EditorialDecor'
import { InteractiveOwl } from '../components/ui/InteractiveOwl'
import { Reveal } from '../components/ui/Reveal'
import { PastelPlanet } from '../components/ui/SpaceDecor'
import { StarMark } from '../components/ui/StarMark'

const FOCUS_ICONS = [Code2, Smartphone, Lightbulb]

const FOCUS_ACCENTS = [
  { border: 'border-t-lavender', active: 'bg-lavender-soft/60 border-lavender' },
  { border: 'border-t-pink', active: 'bg-pink-soft/60 border-pink' },
  { border: 'border-t-mint', active: 'bg-mint-soft/60 border-mint' },
]

const FOCUS_OWL_NOTES = [
  'Building responsive web & mobile interfaces + backend APIs!',
  'Connecting frontend state, REST APIs & databases cleanly ✦',
  'Testing workflows & edge cases for reliable releases!',
]

export function About() {
  const [activeFocus, setActiveFocus] = useState<number | null>(null)

  return (
    <section
      id="about"
      className="bg-atmo-about relative overflow-hidden py-14 sm:py-20"
    >
      {/* Organic constellation & soft ambient shapes unique to About */}
      <svg
        viewBox="0 0 600 320"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 top-6 w-[440px] opacity-65 sm:w-[560px]"
      >
        <path
          d="M 120 74 L 248 48 L 354 118 L 486 84"
          stroke="#C8B6F0"
          strokeWidth="1.5"
          strokeDasharray="4 6"
        />
        <circle cx="120" cy="74" r="4" fill="#FFF9EF" />
        <circle cx="248" cy="48" r="5" fill="#FFE59A" />
        <circle cx="354" cy="118" r="3.5" fill="#F5B8C8" />
        <circle cx="486" cy="84" r="4.5" fill="#B8DDC5" />
      </svg>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-8 top-14 hidden opacity-80 lg:block"
      >
        <PastelPlanet palette="mint" ring ringTilt={-18} className="h-12 w-12" craters={false} />
      </div>

      <div className="shell relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left column: Grounded storybook illustration frame */}
          <div className="order-2 lg:order-1 lg:col-span-5">
            <Reveal delay={0.08}>
              <div className="relative">
                {/* Overlapping editorial sticker top-left */}
                <StickerTag
                  tilt="-rotate-3"
                  className="absolute -left-2 -top-3.5 z-30 bg-butter-soft text-plum sm:-left-3"
                >
                  <StarMark className="h-2.5 w-2.5 text-peach" />
                  Curious Mind
                </StickerTag>

                {/* Overlapping mini note tag bottom-right */}
                <StickerTag
                  tilt="rotate-2"
                  className="absolute -bottom-3 right-5 z-30 bg-pink-soft text-plum"
                >
                  &lt;/&gt; Web &amp; Mobile
                </StickerTag>

                <div className="relative overflow-hidden rounded-[2rem] border border-plum/10 bg-cream-soft/92 p-6 pb-6 shadow-[var(--shadow-editorial)] sm:p-8 sm:pb-7">
                {/* Subtle orbital arc & ambient sparkles */}
                <svg
                  viewBox="0 0 400 280"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full opacity-75"
                >
                  <ellipse
                    cx="200"
                    cy="165"
                    rx="168"
                    ry="62"
                    transform="rotate(-9 200 165)"
                    stroke="#C8B6F0"
                    strokeWidth="1.25"
                    strokeDasharray="4 6"
                  />
                </svg>
                <StarMark className="animate-star-pulse pointer-events-none absolute left-7 top-7 h-3 w-3 text-butter" />
                <StarMark className="animate-star-pulse-alt pointer-events-none absolute right-8 top-10 h-2.5 w-2.5 text-pink" />

                {/* Single curious/thinking owl reacting to storytelling focus */}
                <div className="relative z-10 flex justify-center pt-10">
                  <InteractiveOwl
                    src="/illustrations/owl-about-curious.png"
                    alt="owlleeve cosmic owl mascot curiously holding a magnifying glass"
                    messages={[
                      'Always curious how things work!',
                      'Hover a focus pillar to read more ✦',
                    ]}
                    forcedMessage={
                      activeFocus !== null ? FOCUS_OWL_NOTES[activeFocus] : null
                    }
                    idle="sway"
                    className="w-[62%] max-w-[220px]"
                    imgClassName="h-auto w-full object-contain select-none"
                    shadowClassName="owl-ground-shadow -mt-2 h-4 w-[70%] rounded-full"
                  />
                </div>

                {/* Editorial field-note education strip */}
                <div className="relative z-10 mt-6 space-y-3 border-t border-plum/10 pt-4 text-xs">
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-plum-muted">
                      Education
                    </span>
                    <span className="mt-0.5 block font-semibold text-plum">
                      {site.degree} · {site.university}
                    </span>
                    <span className="mt-0.5 block font-mono text-[11px] text-plum-muted">
                      {site.educationPeriod}
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-t border-plum/8 pt-2.5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-plum-muted">
                      Location
                    </span>
                    <span className="font-semibold text-plum">
                      {site.location}
                    </span>
                  </div>
                </div>
              </div>
              </div>
            </Reveal>
          </div>

          {/* Right column: Personal storytelling with interactive focus pillars */}
          <div className="order-1 lg:order-2 lg:col-span-7">
            <Reveal>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-plum-muted">
                01 / About
              </span>

              <h2 className="mt-2 font-display text-[clamp(2.15rem,4.5vw,3.15rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-plum">
                A curious builder who cares about how software feels.
              </h2>
              <HandDrawnUnderline className="mt-2 w-36 text-lavender" />

              <p className="mt-5 max-w-[58ch] text-[15.5px] leading-[1.82] text-plum-soft">
                {site.about}
              </p>

              <div className="mt-6 flex items-center gap-3">
                <DoodleSwirl className="hidden h-7 w-7 shrink-0 text-pink sm:block" />
                <blockquote className="border-l-2 border-pink pl-4 font-display text-lg font-medium text-plum sm:text-xl">
                  “{site.aboutStatement}”
                </blockquote>
              </div>
            </Reveal>

            {/* Interactive focus pillars connected to the curious owl */}
            <Reveal delay={0.1}>
              <div className="mt-9 grid gap-4 sm:grid-cols-3">
                {site.focus.map((item, idx) => {
                  const accent = FOCUS_ACCENTS[idx % FOCUS_ACCENTS.length]
                  const FocusIcon = FOCUS_ICONS[idx % FOCUS_ICONS.length]
                  const isActive = activeFocus === idx

                  return (
                    <button
                      key={item.title}
                      type="button"
                      onMouseEnter={() => setActiveFocus(idx)}
                      onMouseLeave={() => setActiveFocus(null)}
                      onFocus={() => setActiveFocus(idx)}
                      onBlur={() => setActiveFocus(null)}
                      onClick={() =>
                        setActiveFocus((prev) => (prev === idx ? null : idx))
                      }
                      aria-pressed={isActive}
                      className={`rounded-2xl border border-plum/8 border-t-2 bg-cream-soft/75 p-4 text-left transition-all duration-200 ${
                        isActive
                          ? `${accent.active} -translate-y-1 shadow-[var(--shadow-editorial)]`
                          : `${accent.border} hover:-translate-y-0.5 hover:bg-cream-soft`
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="grid h-7 w-7 place-items-center rounded-xl bg-cream text-plum shadow-2xs">
                          <FocusIcon className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span className="font-mono text-[10.5px] font-semibold text-plum-muted">
                          0{idx + 1}
                        </span>
                      </div>
                      <h3 className="mt-2.5 font-display text-[15px] font-semibold leading-snug text-plum">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-plum-soft">
                        {item.description}
                      </p>
                    </button>
                  )
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
