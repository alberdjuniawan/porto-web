import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, MapPin, Send } from 'lucide-react';
import type { ProfileData } from '../data/projects';
import { handleSpotlightMove, useCanHover } from '../hooks/useMotion';
import { CardStarBurst, EditorialReveal, ORGANIC_EASE, WaveText } from './MotionPrimitives';

interface ContactFooterProps {
  profile: ProfileData;
}

export function ContactFooter({ profile }: ContactFooterProps) {
  const [copied, setCopied] = useState(false);
  const [formHovered, setFormHovered] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [dispatched, setDispatched] = useState(false);
  const canHover = useCanHover();

  function buildComposeLinks() {
    const finalSubject =
      subject.trim() || `Hello Alberd, from ${senderName.trim() || 'your portfolio'}`;
    const bodyLines = [
      message.trim(),
      '',
      '---',
      senderName.trim() ? `From: ${senderName.trim()}` : '',
      senderEmail.trim() ? `Reply-to: ${senderEmail.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const encodedSubject = encodeURIComponent(finalSubject);
    const encodedBody = encodeURIComponent(bodyLines);

    return {
      mailtoHref: `mailto:${profile.email}?subject=${encodedSubject}&body=${encodedBody}`,
      gmailHref: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}&su=${encodedSubject}&body=${encodedBody}`,
    };
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  function handleFormSubmit(e: FormEvent) {
    e.preventDefault();
    const { mailtoHref } = buildComposeLinks();
    window.location.href = mailtoHref;
    setDispatched(true);
  }

  return (
    <>
      <section
        id="contact"
        className="relative scroll-mt-20 overflow-x-clip border-t border-[var(--border-celestial)] bg-[#050a18]/20 px-4 py-14 text-[#f8fafc] sm:scroll-mt-24 sm:px-6 sm:py-24 lg:px-10"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_68%_65%_at_25%_48%,rgba(5,10,24,0.78),rgba(5,10,24,0.34)_66%,transparent_100%)]"
        />
        <div className="section-container relative grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-12">
          <EditorialReveal className="flex flex-col justify-between space-y-6 sm:space-y-8">
            <div>
              <h2 className="fluid-h2 font-bold text-[#f8fafc] drop-shadow-[0_3px_18px_rgba(4,7,18,0.85)]">
                <WaveText text="Let's build something" />{' '}
                <span className="text-[#f4e3a4]">
                  <WaveText text="together." accentColor="#7eb3f7" />
                </span>
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#e2e8f0] drop-shadow-[0_2px_12px_rgba(4,7,18,0.9)] sm:mt-4 sm:text-base">
                Open to backend engineering, MLOps, LLM pipelines, or hard system challenges. Drop a message or grab my email directly.
              </p>
            </div>

            <div className="space-y-4 border-t border-[var(--border-celestial)] pt-6">
              <div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="group inline-flex items-center gap-3 text-left text-base font-medium text-[#f8fafc] transition-colors hover:text-[#f4e3a4] sm:text-lg"
                >
                  <span className="break-all">{profile.email}</span>
                  <AnimatePresence mode="wait" initial={false}>
                    {copied ? (
                      <motion.span
                        key="copied"
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.85 }}
                        transition={{ duration: 0.16, ease: ORGANIC_EASE }}
                        className="inline-flex items-center gap-1 rounded-md bg-emerald-500/15 px-2.5 py-0.5 text-xs text-emerald-300"
                      >
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copied</span>
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy"
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.85 }}
                        transition={{ duration: 0.16, ease: ORGANIC_EASE }}
                        className="inline-flex items-center text-[#94a3b8] transition-colors group-hover:text-[#f4e3a4]"
                      >
                        <Copy className="h-4 w-4" aria-hidden="true" />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </div>

              <div className="flex items-center gap-2 text-sm text-[#cbd5e1] drop-shadow-[0_1px_6px_rgba(4,7,18,0.85)]">
                <MapPin className="h-4 w-4 text-[#7eb3f7]" aria-hidden="true" />
                <span>{profile.location}</span>
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-2 text-sm font-medium text-[#cbd5e1]">
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover-underline-wipe inline-flex items-center gap-1 hover:text-[#f4e3a4]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover-underline-wipe inline-flex items-center gap-1 hover:text-[#f4e3a4]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <span className="sr-only" aria-live="polite">
              {copied ? 'Email address copied to clipboard.' : ''}
            </span>
          </EditorialReveal>

          <EditorialReveal delay={0.1} className="relative">
            {canHover && <CardStarBurst active={formHovered} variant={3} />}
            <form
              onSubmit={handleFormSubmit}
              onPointerMove={canHover ? handleSpotlightMove : undefined}
              onMouseEnter={canHover ? () => setFormHovered(true) : undefined}
              onMouseLeave={canHover ? () => setFormHovered(false) : undefined}
              className="celestial-card starlight-surface magical-border-rim relative z-10 p-5 sm:p-8"
            >
                <div className="relative z-10 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-medium text-[#cbd5e1]">
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        placeholder="Alex Rivera"
                        className="mt-1.5 w-full rounded-md border border-[var(--border-celestial)] bg-[#050a18]/85 px-3.5 py-2.5 text-sm text-[#f8fafc] placeholder:text-[#64748b] transition-colors focus:border-[#f4e3a4] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-medium text-[#cbd5e1]">
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        placeholder="alex@company.com"
                        className="mt-1.5 w-full rounded-md border border-[var(--border-celestial)] bg-[#050a18]/85 px-3.5 py-2.5 text-sm text-[#f8fafc] placeholder:text-[#64748b] transition-colors focus:border-[#f4e3a4] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block text-xs font-medium text-[#cbd5e1]">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Backend role, MLOps, or collaboration"
                      className="mt-1.5 w-full rounded-md border border-[var(--border-celestial)] bg-[#050a18]/85 px-3.5 py-2.5 text-sm text-[#f8fafc] placeholder:text-[#64748b] transition-colors focus:border-[#f4e3a4] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-medium text-[#cbd5e1]">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me what you are building, the technical problem you are exploring, or how we can work together..."
                      className="mt-1.5 w-full resize-none rounded-md border border-[var(--border-celestial)] bg-[#050a18]/85 px-3.5 py-2.5 text-sm text-[#f8fafc] placeholder:text-[#64748b] transition-colors focus:border-[#f4e3a4] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4">
                    <button
                      type="submit"
                      className="btn-l2r btn-l2r-gold inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold sm:w-auto"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Send email</span>
                    </button>

                    {dispatched && (
                      <p role="status" className="text-xs text-[#cbd5e1]">
                        Opening your email app. Not set up?{' '}
                        <a
                          href={buildComposeLinks().gmailHref}
                          target="_blank"
                          rel="noreferrer"
                          className="font-medium text-[#f4e3a4] underline decoration-[#f4e3a4]/50 underline-offset-2 hover:text-white"
                        >
                          Compose in Gmail web
                        </a>
                      </p>
                    )}
                  </div>
                </div>
            </form>
          </EditorialReveal>
        </div>
      </section>

      <footer className="relative border-t border-[var(--border-celestial)] bg-[#050a18]/58 px-4 py-7 backdrop-blur-sm sm:px-6 sm:py-8 lg:px-10">
        <div className="section-container flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3 text-xs text-[#94a3b8]">
            <img
              src="/images/brand-logo.png"
              alt="AJ Logo"
              className="h-6 w-auto object-contain opacity-90"
            />
            <span className="font-medium text-[#f8fafc]">{profile.displayName}</span>
            <span>© {new Date().getFullYear()}</span>
          </div>

          <ul className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#cbd5e1]">
            <li>
              <a href="#work" className="hover-underline-wipe inline-flex min-h-9 items-center hover:text-[#f4e3a4]">
                Work
              </a>
            </li>
            <li>
              <a href="#about" className="hover-underline-wipe inline-flex min-h-9 items-center hover:text-[#f4e3a4]">
                About
              </a>
            </li>
            <li>
              <a href="#experience" className="hover-underline-wipe inline-flex min-h-9 items-center hover:text-[#f4e3a4]">
                Experience
              </a>
            </li>
            <li>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="hover-underline-wipe inline-flex min-h-9 items-center gap-1 hover:text-[#f4e3a4]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="hover-underline-wipe inline-flex min-h-9 items-center gap-1 hover:text-[#f4e3a4]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>
      </footer>
    </>
  );
}
