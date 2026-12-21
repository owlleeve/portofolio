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
      className="relative overflow-hidden bg-cream pb-20 pt-10 sm:pb-28 sm:pt-14"
    >
      <div className="shell relative z-10">
        <Reveal>
          <div className="pastel-surface relative overflow-hidden rounded-[2.5rem] p-6 sm:p-10 lg:p-14">
            {/* Soft pastel aurora */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-butter/35 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-lavender/35 blur-3xl"
            />

            <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Left column: friendly message & links */}
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 rounded-full bg-butter-soft px-3.5 py-1 text-xs font-bold text-plum">
                  <StarMark className="h-3 w-3 text-peach" />
                  <span>Say Hello</span>
                </div>

                <h2 className="mt-3 font-display text-[clamp(2.3rem,5.5vw,3.6rem)] font-bold leading-[1.04] tracking-[-0.025em] text-plum">
                  Let&apos;s Connect!
                </h2>

                <p className="mt-4 max-w-[42ch] text-base leading-relaxed text-plum-soft sm:text-[18px]">
                  {site.contactIntro}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <a
                    href={primaryHref}
                    target={site.links.email ? undefined : '_blank'}
                    rel={site.links.email ? undefined : 'noopener noreferrer'}
                    className="btn-plum px-7 py-3.5 text-[15px]"
                  >
                    <span>{primaryLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>

                {/* Social icon pills */}
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={site.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile"
                    title="GitHub — owlleeve"
                    className="inline-flex items-center gap-2 rounded-full bg-plum px-4 py-2.5 text-xs font-bold text-cream shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#493957]"
                  >
                    <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>

                  {site.links.email ? (
                    <a
                      href={`mailto:${site.links.email}`}
                      aria-label="Send email"
                      className="inline-flex items-center gap-2 rounded-full bg-plum px-4 py-2.5 text-xs font-bold text-cream shadow-sm transition-transform duration-200 hover:-translate-y-0.5"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Email</span>
                    </a>
                  ) : (
                    <span
                      aria-disabled="true"
                      title="Email link is being updated"
                      className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-dashed border-plum/20 bg-cream px-4 py-2.5 text-xs font-bold text-plum-muted"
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
                      className="inline-flex items-center gap-2 rounded-full bg-plum px-4 py-2.5 text-xs font-bold text-cream shadow-sm transition-transform duration-200 hover:-translate-y-0.5"
                    >
                      <LinkedInIcon className="h-4 w-4" aria-hidden="true" />
                      <span>LinkedIn</span>
                    </a>
                  ) : (
                    <span
                      aria-disabled="true"
                      title="LinkedIn link is being updated"
                      className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-dashed border-plum/20 bg-cream px-4 py-2.5 text-xs font-bold text-plum-muted"
                    >
                      <LinkedInIcon className="h-4 w-4" aria-hidden="true" />
                      <span>LinkedIn · Updating</span>
                    </span>
                  )}
                </div>

                {site.contactNote && (
                  <p className="mt-4 text-xs font-semibold text-plum-muted">
                    {site.contactNote}
                  </p>
                )}
              </div>

              {/* Right column: Launching pastel rocket illustration */}
              <div className="relative mx-auto w-full max-w-[380px] sm:max-w-[460px] lg:col-span-6 lg:max-w-none">
                <div className="animate-float-gentle relative aspect-[4/3] w-full">
                  <img
                    src="/illustrations/contact-rocket.jpg"
                    alt="Whimsical pastel rocket launching through soft lavender and pink clouds"
                    className="illustration-blend h-full w-full object-contain select-none"
                    loading="lazy"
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
