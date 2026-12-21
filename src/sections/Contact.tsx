import { ArrowRight, Mail, MapPin } from 'lucide-react'
import { site } from '../data'
import { DoodleSparkBurst, StickerTag } from '../components/ui/EditorialDecor'
import { InteractiveOwl } from '../components/ui/InteractiveOwl'
import { Reveal } from '../components/ui/Reveal'
import { GitHubIcon } from '../components/ui/SocialIcons'
import { PastelPlanet } from '../components/ui/SpaceDecor'
import { StarMark } from '../components/ui/StarMark'

export function Contact() {
  const primaryHref = site.links.email
    ? `mailto:${site.links.email}`
    : site.links.github
  const primaryLabel = site.links.email ? 'Send Message' : 'Visit My GitHub'

  return (
    <section
      id="contact"
      className="bg-atmo-contact relative overflow-hidden py-14 text-cream sm:py-20"
    >
      {/* Night-sky concentric orbital arcs */}
      <svg
        viewBox="0 0 1440 560"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
      >
        <ellipse
          cx="1080"
          cy="290"
          rx="410"
          ry="190"
          transform="rotate(-14 1080 290)"
          stroke="#C8B6F0"
          strokeOpacity="0.28"
          strokeWidth="1.5"
          strokeDasharray="6 8"
        />
        <ellipse
          cx="1080"
          cy="290"
          rx="275"
          ry="128"
          transform="rotate(-14 1080 290)"
          stroke="#F5B8C8"
          strokeOpacity="0.24"
          strokeWidth="1.25"
        />
      </svg>

      {/* Ambient twinkling night stars & floating pastel planet */}
      <StarMark className="animate-star-pulse pointer-events-none absolute left-[9%] top-16 h-3.5 w-3.5 text-butter/85" />
      <StarMark className="animate-star-pulse-alt pointer-events-none absolute right-[12%] top-14 h-4 w-4 text-pink/85" />
      <StarMark className="animate-star-pulse pointer-events-none absolute bottom-16 left-[42%] h-3 w-3 text-lavender/80" />
      <StarMark className="animate-star-pulse-alt pointer-events-none absolute bottom-20 right-[6%] h-3.5 w-3.5 text-butter/80" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[6%] top-10 hidden opacity-75 lg:block"
      >
        <PastelPlanet palette="pink" ring ringTilt={-20} className="h-14 w-14" craters={false} />
      </div>

      <div className="shell relative z-10">
        <Reveal>
          {/* Starry Night Cosmic Postcard */}
          <div className="group/card relative rounded-[2.25rem] border border-white/14 bg-white/[0.06] p-4 backdrop-blur-sm sm:p-5">
            {/* Overlapping status sticker on top-left corner */}
            <StickerTag
              tilt="-rotate-3"
              className="absolute -top-3.5 left-8 z-20 border-white/25 bg-butter text-plum"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-plum" />
              {site.availability}
            </StickerTag>

            <div className="relative rounded-[1.75rem] border border-dashed border-lavender/25 bg-gradient-to-br from-white/[0.05] via-transparent to-pink/[0.08] p-6 sm:p-10 lg:p-12">
              {/* Postcard night stamp with postal cancellation waves */}
              <div className="mb-6 flex items-center justify-between gap-4 sm:mb-8">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-lavender/85">
                  05 / Contact
                </span>
                <div className="flex items-center gap-2.5">
                  <svg
                    viewBox="0 0 64 20"
                    fill="none"
                    aria-hidden="true"
                    className="hidden h-4 w-14 text-lavender/45 sm:block"
                  >
                    <path d="M2 5 Q 16 1, 30 5 T 62 5" stroke="currentColor" strokeWidth="1.4" />
                    <path d="M2 10 Q 16 6, 30 10 T 62 10" stroke="currentColor" strokeWidth="1.4" />
                    <path d="M2 15 Q 16 11, 30 15 T 62 15" stroke="currentColor" strokeWidth="1.4" />
                  </svg>
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/18 bg-white/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-cream transition-transform duration-300 group-hover/card:-rotate-2">
                    <StarMark className="h-2.5 w-2.5 text-butter" />
                    Postcard · Semarang, ID
                  </span>
                </div>
              </div>

              <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
                {/* Left column: high-contrast warm cream copy on deep plum */}
                <div className="lg:col-span-7">
                  <div className="relative inline-block">
                    <h2 className="font-display text-[clamp(2.25rem,5vw,3.45rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-cream">
                      Let&apos;s Connect!
                    </h2>
                    <DoodleSparkBurst className="pointer-events-none absolute -right-9 -top-3 hidden h-7 w-7 text-butter/90 sm:block" />
                  </div>

                  <p className="mt-4 max-w-[44ch] text-base leading-[1.75] text-lavender-soft/88 sm:text-[17px]">
                    {site.contactIntro}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <a
                      href={primaryHref}
                      target={site.links.email ? undefined : '_blank'}
                      rel={site.links.email ? undefined : 'noopener noreferrer'}
                      className="group inline-flex items-center justify-center gap-2 rounded-full bg-pink px-6 py-3.5 text-sm font-semibold text-plum shadow-[0_12px_28px_-10px_rgba(245,184,200,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-cream sm:px-7 sm:text-[15px]"
                    >
                      <span>{primaryLabel}</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </div>

                  {/* Verified clickable contact channels from CV */}
                  <div className="mt-8 flex flex-wrap items-center gap-2.5 border-t border-white/12 pt-6">
                    {site.links.email && (
                      <a
                        href={`mailto:${site.links.email}`}
                        aria-label="Send email to Olivia Oktaviani"
                        className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-cream transition-all duration-200 hover:-translate-y-0.5 hover:bg-cream hover:text-plum"
                      >
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        <span>{site.links.email}</span>
                      </a>
                    )}

                    <a
                      href={site.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub profile"
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-cream transition-all duration-200 hover:-translate-y-0.5 hover:bg-cream hover:text-plum"
                    >
                      <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                      <span>github.com/owlleeve</span>
                    </a>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/6 px-4 py-2 text-xs font-medium text-lavender-soft/90">
                      <MapPin className="h-3.5 w-3.5 text-pink" aria-hidden="true" />
                      <span>{site.location}</span>
                    </span>
                  </div>

                  {site.contactNote && (
                    <p className="mt-3 text-xs font-medium text-lavender-soft/65">
                      {site.contactNote}
                    </p>
                  )}
                </div>

                {/* Right column: Single waving cosmic owl illuminated by soft lunar glow */}
                <div className="relative mx-auto w-full max-w-[260px] pt-8 sm:max-w-[300px] lg:col-span-5 lg:pt-4">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-4 rounded-full bg-lavender/22 blur-2xl"
                  />

                  <InteractiveOwl
                    src="/illustrations/owl-contact.png"
                    alt="owlleeve cosmic owl mascot smiling warmly and waving hello"
                    messages={[
                      'Say hi anytime ✦',
                      'Always happy to chat about projects!',
                      'See you on GitHub!',
                    ]}
                    idle="float"
                    imgClassName="relative z-10 h-auto w-[84%] max-w-[245px] object-contain select-none drop-shadow-[0_20px_28px_rgba(18,10,36,0.45)]"
                    shadowClassName="mx-auto -mt-2 h-5 w-[64%] rounded-full bg-black/25 blur-md"
                  />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
