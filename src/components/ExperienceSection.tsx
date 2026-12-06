import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import type { ExperienceRole, ProfileData } from '../data/projects';
import { handleSpotlightMove, useCanHover } from '../hooks/useMotion';
import {
  ConstellationDivider,
  EditorialReveal,
  SparkStar,
  WaveText,
} from './MotionPrimitives';

interface ExperienceSectionProps {
  experiences: ExperienceRole[];
  profile: ProfileData;
}

export function ExperienceSection({ experiences, profile }: ExperienceSectionProps) {
  const [openId, setOpenId] = useState<string | null>(null);
  const canHover = useCanHover();

  return (
    <section
      id="experience"
      className="relative scroll-mt-20 overflow-hidden border-t border-[var(--border-celestial)] bg-gradient-to-b from-[#050a18]/64 via-[#050a18]/58 to-[#050a18]/48 px-4 py-14 sm:scroll-mt-24 sm:px-6 sm:py-24 lg:px-10"
    >
      {/* Subtle Van Gogh sweeping brushstroke linework across backdrop */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 620"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-40"
      >
        <path
          d="M-60 90 C 260 35, 520 155, 860 92 C 1140 40, 1320 120, 1500 72"
          stroke="url(#exp-sky-stroke-a)"
          strokeWidth="1.25"
        />
        <path
          d="M-40 315 C 300 250, 580 390, 920 310 C 1180 248, 1340 335, 1500 288"
          stroke="url(#exp-sky-stroke-b)"
          strokeWidth="1.15"
          strokeDasharray="6 7"
        />
        <path
          d="M-40 535 C 280 475, 620 595, 980 515 C 1220 462, 1360 540, 1500 500"
          stroke="url(#exp-sky-stroke-a)"
          strokeWidth="1.2"
        />
        <defs>
          <linearGradient id="exp-sky-stroke-a" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="rgba(126,179,247,0.06)" />
            <stop offset="35%" stopColor="rgba(126,179,247,0.28)" />
            <stop offset="72%" stopColor="rgba(244,227,164,0.32)" />
            <stop offset="100%" stopColor="rgba(126,179,247,0.06)" />
          </linearGradient>
          <linearGradient id="exp-sky-stroke-b" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="rgba(244,227,164,0.05)" />
            <stop offset="48%" stopColor="rgba(244,227,164,0.24)" />
            <stop offset="82%" stopColor="rgba(126,179,247,0.22)" />
            <stop offset="100%" stopColor="rgba(244,227,164,0.05)" />
          </linearGradient>
        </defs>
      </svg>

      <div className="section-container relative">
        <EditorialReveal className="flex flex-col gap-4 pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="fluid-h2 font-bold text-[#f8fafc] drop-shadow-[0_3px_16px_rgba(4,7,18,0.85)]">
              <WaveText text="Experience" />
            </h2>
            <p className="mt-2 text-sm text-[#e2e8f0] drop-shadow-[0_2px_10px_rgba(4,7,18,0.85)] sm:text-base">
              Research, cloud operations, and teaching roles along the way.
            </p>
          </div>

          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="hover-underline-wipe inline-flex min-h-9 items-center gap-1 self-start text-sm font-medium text-[#e2e8f0] hover:text-[#f4e3a4] sm:self-auto"
          >
            <span>LinkedIn profile</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </EditorialReveal>

        <ConstellationDivider />

        <div className="relative mt-6 sm:mt-8">
          {/* Primary vertical constellation thread connecting each milestone */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-6 left-2.5 top-5 w-[1.5px] bg-gradient-to-b from-[#f4e3a4]/75 via-[#7eb3f7]/50 to-[#f4e3a4]/18 sm:left-4"
          />

          <div className="space-y-3 sm:space-y-3.5">
            {experiences.map((item, idx) => {
              const isOpen = openId === item.id;
              const num = String(idx + 1).padStart(2, '0');

              return (
                <div key={item.id} className="group relative pl-7 sm:pl-12">
                  {/* Starlight node mounted directly on the constellation thread */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute left-2.5 top-6 z-10 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full border transition-all duration-200 sm:left-4 sm:top-6.5 ${
                      isOpen
                        ? 'scale-110 border-[#f4e3a4] bg-[#0e1a3d] text-[#f4e3a4] shadow-[0_0_14px_rgba(244,227,164,0.75)]'
                        : 'border-[#7eb3f7]/45 bg-[#050a18] text-[#7eb3f7]/80 md:group-hover:scale-110 md:group-hover:border-[#f4e3a4]/80 md:group-hover:text-[#f4e3a4] md:group-hover:shadow-[0_0_10px_rgba(244,227,164,0.45)]'
                    }`}
                  >
                    <SparkStar className="h-2.5 w-2.5" />
                  </span>

                  {/* Horizontal luminous branch line joining the node to the card */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute left-2.5 top-[33px] h-[1px] w-4.5 transition-colors duration-200 sm:left-4 sm:top-[35px] sm:w-8 ${
                      isOpen
                        ? 'bg-gradient-to-r from-[#f4e3a4] to-[#f4e3a4]/35'
                        : 'bg-gradient-to-r from-[#7eb3f7]/45 to-[#7eb3f7]/12 md:group-hover:from-[#f4e3a4]/75 md:group-hover:to-[#f4e3a4]/25'
                    }`}
                  />

                  <div
                    onPointerMove={canHover ? handleSpotlightMove : undefined}
                    className={`celestial-card starlight-surface magical-border-rim relative overflow-hidden rounded-lg border transition-colors duration-200 ${
                      isOpen
                        ? 'border-[#f4e3a4]/50 bg-[#08122b]/96 shadow-[0_16px_42px_-18px_rgba(244,227,164,0.22)]'
                        : 'border-[var(--border-celestial)] bg-[#070e23]/92 md:hover:border-[#f4e3a4]/35 md:hover:bg-[#08122c]/95'
                    }`}
                  >
                    {/* Subtle swirling corner line accent inside card */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 220 56"
                      fill="none"
                      className={`pointer-events-none absolute right-0 top-0 h-14 w-44 transition-opacity duration-300 sm:w-56 ${
                        isOpen ? 'opacity-70' : 'opacity-25 md:group-hover:opacity-55'
                      }`}
                    >
                      <path
                        d="M14 6 C 72 2, 128 32, 220 12"
                        stroke="rgba(244,227,164,0.35)"
                        strokeWidth="1"
                      />
                      <path
                        d="M52 24 C 106 14, 152 46, 220 34"
                        stroke="rgba(126,179,247,0.3)"
                        strokeWidth="1"
                        strokeDasharray="3 4"
                      />
                      <circle cx="152" cy="21" r="1.5" fill="#f4e3a4" />
                    </svg>

                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="relative z-10 flex w-full touch-manipulation flex-col gap-2.5 px-4 py-4 text-left md:flex-row md:items-center md:justify-between md:gap-4 sm:px-6 sm:py-5"
                    >
                      <div className="flex items-start gap-3 sm:gap-4">
                        <span
                          className={`mt-1 font-mono text-xs tracking-wider transition-colors duration-200 ${
                            isOpen
                              ? 'text-[#f4e3a4]'
                              : 'text-[#7eb3f7]/75 md:group-hover:text-[#f4e3a4]'
                          }`}
                        >
                          {num}
                        </span>
                        <span
                          aria-hidden="true"
                          className="mt-1.5 hidden h-4 w-[1px] shrink-0 bg-gradient-to-b from-[#f4e3a4]/45 to-transparent sm:block"
                        />
                        <div>
                          <h3
                            className={`text-base font-semibold leading-snug transition-colors duration-200 sm:text-xl ${
                              isOpen ? 'text-[#f4e3a4]' : 'text-[#f8fafc] md:group-hover:text-[#f4e3a4]'
                            }`}
                          >
                            {item.role}
                          </h3>
                          <p className="mt-1 text-xs text-[#b6c3db] sm:text-sm">{item.organization}</p>
                        </div>
                      </div>

                      <div className="flex w-full items-center justify-between gap-3 pl-7 text-xs text-[#94a3b8] md:w-auto md:justify-end md:pl-0 sm:gap-4 sm:text-sm">
                        <span
                          className={`rounded-md border px-2.5 py-0.5 font-mono text-[11px] transition-colors duration-200 sm:text-xs ${
                            isOpen
                              ? 'border-[#f4e3a4]/40 bg-[#0b1838]/90 text-[#f4e3a4]'
                              : 'border-[#7eb3f7]/20 bg-[#040817]/75 text-[#cbd5e1] md:group-hover:border-[#f4e3a4]/30 md:group-hover:text-[#f4e3a4]'
                          }`}
                        >
                          {item.period}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#f4e3a4]' : 'md:group-hover:text-[#f4e3a4]'
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                    </button>

                    {isOpen && (
                      <div className="accordion-reveal relative z-10 border-t border-[#f4e3a4]/20 bg-gradient-to-b from-[#0b1636]/45 to-transparent px-4 pb-5 pt-3.5 sm:px-6 sm:pb-6 sm:pl-14 sm:pt-4">
                        {item.summary ? (
                          <p className="mb-3 max-w-4xl text-xs text-[#e2e8f0] sm:text-sm">{item.summary}</p>
                        ) : null}
                        <ul className="max-w-4xl space-y-2 text-xs leading-relaxed text-[#cbd5e1] sm:text-sm">
                          {item.highlights.map((line) => (
                            <li key={line} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 rounded-[2px] bg-[#f4e3a4] sm:mt-2"
                              />
                              <span>{line}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
