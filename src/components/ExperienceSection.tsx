import { useState } from 'react';
import { Award, GraduationCap, Terminal } from 'lucide-react';
import { CERTIFICATIONS, EXPERIENCES, OWNER_PROFILE } from '../data/projects';
import { useSectionReveal } from '../hooks/useMotion';

export function ExperienceSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const { ref, visible } = useSectionReveal<HTMLElement>();
  const activeRole = EXPERIENCES[activeIndex];

  return (
    <section
      id="experience"
      ref={ref}
      data-visible={visible}
      className="section-reveal border-t border-[var(--border-line)] bg-[var(--bg-card)] px-6 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-4 border-b border-[var(--border-line)] pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.04em] text-[var(--cobalt-ink)]">
              Experience &amp; Academic Track
            </p>
            <h2 className="fluid-h2 mt-2 text-[var(--text-main)]">
              Research, cloud operations, and lab instruction
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 rounded-md border border-[var(--border-tint)] bg-[var(--bg-tint)] px-3.5 py-2 text-xs font-medium text-[var(--cobalt-ink)]">
            <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{OWNER_PROFILE.university}</span>
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          {/* Interactive vertical Cobalt rail */}
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-0 top-2 hidden w-[2px] bg-[var(--border-line)] lg:block"
            >
              <div
                className="h-1/4 w-full bg-[var(--cobalt-accent)] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
                style={{ transform: `translateY(${activeIndex * 100}%)` }}
              />
            </div>

            <div
              role="tablist"
              aria-label="Experience roles"
              className="flex flex-col gap-2.5 lg:pl-5"
            >
              {EXPERIENCES.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    aria-controls={`exp-panel-${item.id}`}
                    id={`exp-tab-${item.id}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`min-h-11 rounded-lg border px-4 py-3.5 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cobalt-accent)] ${
                      isSelected
                        ? 'border-[var(--cobalt-accent)] bg-[var(--bg-tint)]'
                        : 'border-[var(--border-line)] bg-[var(--bg-page)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-card)]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-medium text-[var(--cobalt-ink)]">
                        {item.period}
                      </span>
                      <span className="text-[11px] text-[var(--text-muted)]">{item.shortLabel}</span>
                    </div>
                    <span className="mt-1 block text-sm font-medium text-[var(--text-main)]">
                      {item.organization}
                    </span>
                    <span className="mt-0.5 block text-xs text-[var(--text-muted)]">{item.role}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active experience detail card */}
          <div className="space-y-6">
            <article
              key={activeRole.id}
              role="tabpanel"
              id={`exp-panel-${activeRole.id}`}
              aria-labelledby={`exp-tab-${activeRole.id}`}
              className="panel-swap-in rounded-lg border border-[var(--border-line)] bg-[var(--bg-page)] p-6"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border-line)] pb-4">
                <div>
                  <p className="font-mono text-xs text-[var(--cobalt-ink)]">{activeRole.organization}</p>
                  <h3 className="mt-1 text-xl text-[var(--text-main)]">{activeRole.role}</h3>
                </div>
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  {activeRole.period} · {activeRole.location}
                </span>
              </div>

              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                {activeRole.highlights.map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--cobalt-accent)]"
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <ul
                className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--border-line)] pt-4"
                aria-label="Role focus areas"
              >
                {activeRole.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-sm border border-[var(--border-tint)] bg-[var(--bg-card)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--cobalt-ink)]"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </article>

            {/* Verified certifications & CP links */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-[var(--border-line)] bg-[var(--bg-card)] p-4">
                <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.04em] text-[var(--cobalt-ink)]">
                  <Award className="h-4 w-4" aria-hidden="true" />
                  <span>Verified Certificates</span>
                </div>
                <ul className="mt-3 space-y-1.5 text-xs text-[var(--text-muted)]">
                  {CERTIFICATIONS.map((cert) => (
                    <li key={cert} className="truncate">
                      · {cert}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg border border-[var(--border-line)] bg-[var(--bg-card)] p-4">
                <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.04em] text-[var(--cobalt-ink)]">
                  <Terminal className="h-4 w-4" aria-hidden="true" />
                  <span>Competitive Coding</span>
                </div>
                <ul className="mt-3 space-y-1 text-xs font-medium text-[var(--text-main)]">
                  <li>
                    <a
                      href={OWNER_PROFILE.leetcodeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-11 items-center underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--cobalt-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cobalt-accent)] rounded-sm"
                    >
                      LeetCode (@alberdjuniawan)
                    </a>
                  </li>
                  <li>
                    <a
                      href={OWNER_PROFILE.codeforcesUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-11 items-center underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--cobalt-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cobalt-accent)] rounded-sm"
                    >
                      Codeforces (@alberdjuniawan)
                    </a>
                  </li>
                  <li>
                    <a
                      href={OWNER_PROFILE.hackerrankUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-11 items-center underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--cobalt-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cobalt-accent)] rounded-sm"
                    >
                      HackerRank (@alberdpasunda)
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
