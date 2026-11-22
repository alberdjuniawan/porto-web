import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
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
      <section id="contact" className="bg-zinc-900 px-6 py-16 text-zinc-50 sm:py-20">
        <div className="mx-auto flex max-w-5xl flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-medium uppercase tracking-[0.06em] text-[#A3E635]">
              Contact
            </p>
            <h2 className="fluid-h2 mt-2 text-white">
              Available for backend, MLOps, or full-stack engineering roles.
            </h2>
            <p className="mt-4 max-w-prose text-sm leading-relaxed text-zinc-300">
              Reach out directly by email or browse source code, Docker setups, and benchmarks
              across the repositories linked above.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${OWNER_PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-md bg-[#4D7C0F] px-5 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#3F6212] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3E635] focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-900"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Send email</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-md border border-zinc-700 bg-zinc-800 px-4 py-3 font-mono text-xs text-zinc-100 transition-colors duration-150 hover:bg-zinc-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3E635] focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-900"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#A3E635]" aria-hidden="true" />
                  <span>Copied address</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-zinc-300" aria-hidden="true" />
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

      <footer className="border-t border-zinc-200 bg-[#FAFAFA] px-6 py-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <span className="font-mono text-sm font-medium text-zinc-950">
              {OWNER_PROFILE.handle}
            </span>
            <span className="text-xs text-zinc-600">
              © {new Date().getFullYear()} {OWNER_PROFILE.displayName}
            </span>
          </div>

          <ul className="flex flex-wrap items-center gap-6 text-xs font-medium text-zinc-700">
            <li>
              <a
                href="#case-study"
                className="hover:text-[#3F6212] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] rounded-sm"
              >
                Case Study
              </a>
            </li>
            <li>
              <a
                href="#repositories"
                className="hover:text-[#3F6212] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] rounded-sm"
              >
                Repositories
              </a>
            </li>
            <li>
              <a
                href="#capabilities"
                className="hover:text-[#3F6212] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] rounded-sm"
              >
                Capabilities
              </a>
            </li>
            <li>
              <a
                href={OWNER_PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#3F6212] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] rounded-sm"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>
      </footer>
    </>
  );
}
