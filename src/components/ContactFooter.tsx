import { useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { OWNER_PROFILE } from '../data/projects';

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(OWNER_PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <>
      <section id="contact" className="bg-[#0B1120] px-6 py-14 text-slate-50 sm:py-20">
        <div className="mx-auto flex max-w-5xl flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-medium uppercase tracking-[0.04em] text-[#60A5FA]">
              Contact
            </p>
            <h2 className="fluid-h2 mt-2 text-white">
              Open for backend, MLOps, LLM systems, or full-stack engineering roles.
            </h2>
            <p className="mt-4 max-w-prose text-sm leading-relaxed text-slate-300">
              Reach out directly via email or inspect repositories, Docker Compose setups, and
              benchmark results linked across this site.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${OWNER_PROFILE.email}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[#1D4ED8] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1E40AF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1120]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Send email</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex min-h-11 items-center gap-2 rounded-md border border-slate-700 bg-slate-900 px-4 py-2.5 font-mono text-xs text-slate-100 transition-colors duration-150 hover:border-[#60A5FA] hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1120]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
                  <span>Copied address</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-slate-300" aria-hidden="true" />
                  <span>{OWNER_PROFILE.email}</span>
                </>
              )}
            </button>

            <span className="sr-only" aria-live="polite">
              {copied ? 'Email address copied to clipboard.' : ''}
            </span>
          </div>
        </div>
      </section>

      <footer className="border-t border-[var(--border-line)] bg-[var(--bg-page)] px-6 py-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <span className="font-mono text-sm font-medium text-[var(--text-main)]">
              {OWNER_PROFILE.handle}
            </span>
            <span className="text-xs text-[var(--text-muted)]">
              © {new Date().getFullYear()} {OWNER_PROFILE.displayName}
            </span>
          </div>

          <ul className="flex flex-wrap items-center gap-5 text-xs font-medium text-[var(--text-muted)]">
            <li>
              <a
                href="#experience"
                className="inline-flex min-h-11 items-center hover:text-[var(--cobalt-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cobalt-accent)] rounded-sm"
              >
                Experience
              </a>
            </li>
            <li>
              <a
                href="#case-study"
                className="inline-flex min-h-11 items-center hover:text-[var(--cobalt-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cobalt-accent)] rounded-sm"
              >
                Case Study
              </a>
            </li>
            <li>
              <a
                href="#repositories"
                className="inline-flex min-h-11 items-center hover:text-[var(--cobalt-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cobalt-accent)] rounded-sm"
              >
                Repositories
              </a>
            </li>
            <li>
              <a
                href={OWNER_PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center hover:text-[var(--cobalt-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cobalt-accent)] rounded-sm"
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                href={OWNER_PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center hover:text-[var(--cobalt-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cobalt-accent)] rounded-sm"
              >
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </footer>
    </>
  );
}
