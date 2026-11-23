import { useState } from 'react';
import { Award, ArrowUpRight, GraduationCap, Terminal } from 'lucide-react';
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
      className="section-reveal border-t border-slate-200 bg-white px-6 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.06em] text-[#1D4ED8]">
              Experience &amp; Academic Track
            </p>
            <h2 className="fluid-h2 mt-2 text-zinc-950">
              Research, cloud operations, and lab instruction
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 rounded-md border border-[#BFDBFE] bg-[#EFF6FF] px-3.5 py-2 text-xs font-medium text-[#1E3A8A]">
            <GraduationCap className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
            <span>{OWNER_PROFILE.university}</span>
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          {/* Interactive vertical Cobalt rail */}
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-0 top-2 hidden w-[2px] bg-slate-200 lg:block"
            >
              <div
                className="h-1/4 w-full bg-[#1D4ED8] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
                style={{ transform: `translateY(${activeIndex * 100}%)` }}
              />
            </div>

            <div
              role="tablist"
              aria-label="Experience roles"
              className="flex flex-col gap-2 lg:pl-5"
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
                    className={`rounded-lg border px-4 py-3.5 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                      isSelected
                        ? 'border-[#1D4ED8] bg-[#EFF6FF]'
                        : 'border-slate-200 bg-[#F8FAFC] hover:border-slate-300 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-medium text-[#1D4ED8]">
                        {item.period}
                      </span>
                      <span className="text-[11px] text-slate-600">{item.shortLabel}</span>
                    </div>
                    <span className="mt-1 block text-sm font-medium text-zinc-950">
                      {item.organization}
                    </span>
                    <span className="mt-0.5 block text-xs text-slate-700">{item.role}</span>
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
              className="panel-swap-in rounded-lg border border-slate-200 bg-[#F8FAFC] p-6"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-4">
                <div>
                  <p className="font-mono text-xs text-[#1D4ED8]">{activeRole.organization}</p>
                  <h3 className="mt-1 text-xl text-zinc-950">{activeRole.role}</h3>
                </div>
                <span className="font-mono text-xs text-slate-600">
                  {activeRole.period} · {activeRole.location}
                </span>
              </div>

              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-700">
                {activeRole.highlights.map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1D4ED8]"
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <ul
                className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-200 pt-4"
                aria-label="Role focus areas"
              >
                {activeRole.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-sm border border-[#BFDBFE] bg-white px-2.5 py-0.5 font-mono text-[11px] text-[#1E3A8A]"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </article>

            {/* Verified certifications & CP links */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-slate-200 bg-white p-4">
                <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.05em] text-[#1D4ED8]">
                  <Award className="h-4 w-4" aria-hidden="true" />
                  <span>Verified Certificates</span>
                </div>
                <ul className="mt-3 space-y-1.5 text-xs text-slate-700">
                  {CERTIFICATIONS.map((cert) => (
                    <li key={cert} className="truncate">
                      · {cert}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg border border-slate-200 bg-white p-4">
                <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.05em] text-[#1D4ED8]">
                  <Terminal className="h-4 w-4" aria-hidden="true" />
                  <span>Competitive Coding</span>
                </div>
                <ul className="mt-3 space-y-2 text-xs font-medium text-zinc-900">
                  <li>
                    <a
                      href={OWNER_PROFILE.leetcodeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 hover:text-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] rounded-sm"
                    >
                      <span>LeetCode (@alberdjuniawan)</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={OWNER_PROFILE.codeforcesUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 hover:text-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] rounded-sm"
                    >
                      <span>Codeforces (@alberdjuniawan)</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={OWNER_PROFILE.hackerrankUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 hover:text-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] rounded-sm"
                    >
                      <span>HackerRank (@alberdpasunda)</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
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
