import { ArrowRight, Mail } from 'lucide-react'
import { site } from '../data'
import { Reveal } from '../components/ui/Reveal'
import { GitHubIcon, LinkedInIcon } from '../components/ui/SocialIcons'
import { StarMark } from '../components/ui/StarMark'

export function Contact() {
  const primaryHref = site.links.email
    ? `mailto:${site.links.email}`
    : site.links.github
  const primaryLabel = site.links.email ? 'Send Message' : 'Visit My GitHub'

  return (
    <section
      id="contact"
      className="relative border-t border-plum/8 bg-cream py-20 sm:py-28"
    >
      <div className="shell">
        <Reveal>
          {/* Editorial Cosmic Postcard Finale */}
          <div className="relative overflow-hidden rounded-[2.25rem] border border-plum/12 bg-cream-soft p-4 sm:p-5">
            <div className="relative rounded-[1.75rem] border border-dashed border-plum/14 bg-gradient-to-br from-cream via-cream-soft to-lavender-soft/45 p-6 sm:p-10 lg:p-12">
              {/* Postcard cosmic stamp top-right */}
              <div className="mb-6 flex items-center justify-between gap-4 sm:mb-8">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-plum-muted">
                  05 / Contact
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-plum/14 bg-cream px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-plum-soft">
                  <StarMark className="h-2.5 w-2.5 text-pink" />
                  Postcard · Semarang, ID
                </span>
              </div>

              <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
                {/* Left column: personal invitation & verified links */}
                <div className="lg:col-span-7">
                  <h2 className="font-display text-[clamp(2.25rem,5vw,3.4rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-plum">
                    Let&apos;s Connect!
                  </h2>

                  <p className="mt-4 max-w-[44ch] text-base leading-[1.75] text-plum-soft sm:text-[17px]">
                    {site.contactIntro}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <a
                      href={primaryHref}
                      target={site.links.email ? undefined : '_blank'}
                      rel={site.links.email ? undefined : 'noopener noreferrer'}
                      className="btn-plum px-6 py-3.5 text-sm sm:px-7 sm:text-[15px]"
                    >
                      <span>{primaryLabel}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>

                  {/* Verified & transparent social channels */}
                  <div className="mt-8 flex flex-wrap items-center gap-2.5 border-t border-plum/10 pt-6">
                    <a
                      href={site.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub profile"
                      className="inline-flex items-center gap-2 rounded-full border border-plum/15 bg-cream px-4 py-2 text-xs font-semibold text-plum transition-colors hover:border-plum hover:bg-plum hover:text-cream"
                    >
                      <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>

                    {site.links.email ? (
                      <a
                        href={`mailto:${site.links.email}`}
                        aria-label="Send email"
                        className="inline-flex items-center gap-2 rounded-full border border-plum/15 bg-cream px-4 py-2 text-xs font-semibold text-plum transition-colors hover:border-plum hover:bg-plum hover:text-cream"
                      >
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        <span>Email</span>
                      </a>
                    ) : (
                      <span
                        aria-disabled="true"
                        className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-dashed border-plum/18 px-4 py-2 text-xs font-medium text-plum-muted"
                      >
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        <span>Email · Updating</span>
                      </span>
                    )}

                    {site.links.linkedin ? (
                      <a
                        href={site.links.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn profile"
                        className="inline-flex items-center gap-2 rounded-full border border-plum/15 bg-cream px-4 py-2 text-xs font-semibold text-plum transition-colors hover:border-plum hover:bg-plum hover:text-cream"
                      >
                        <LinkedInIcon className="h-4 w-4" aria-hidden="true" />
                        <span>LinkedIn</span>
                      </a>
                    ) : (
                      <span
                        aria-disabled="true"
                        className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-dashed border-plum/18 px-4 py-2 text-xs font-medium text-plum-muted"
                      >
                        <LinkedInIcon className="h-4 w-4" aria-hidden="true" />
                        <span>LinkedIn · Updating</span>
                      </span>
                    )}
                  </div>

                  {site.contactNote && (
                    <p className="mt-3 text-xs font-medium text-plum-muted">
                      {site.contactNote}
                    </p>
                  )}
                </div>

                {/* Right column: Grounded waving cosmic owl */}
                <div className="mx-auto flex w-full max-w-[260px] flex-col items-center sm:max-w-[300px] lg:col-span-5">
                  <img
                    src="/illustrations/owl-contact.png"
                    alt="owlleeve cosmic owl mascot smiling warmly and waving hello"
                    className="h-auto w-[86%] max-w-[250px] object-contain select-none"
                    loading="lazy"
                  />
                  <div
                    aria-hidden="true"
                    className="owl-ground-shadow -mt-2 h-5 w-[68%] rounded-full"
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
