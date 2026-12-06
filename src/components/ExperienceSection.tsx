import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import type { ExperienceRole, ProfileData } from '../data/projects';
import { ConstellationDivider, EditorialReveal, WaveText } from './MotionPrimitives';

interface ExperienceSectionProps {
  experiences: ExperienceRole[];
  profile: ProfileData;
}

export function ExperienceSection({ experiences, profile }: ExperienceSectionProps) {
  const defaultRole =
    experiences.find(
      (item) =>
        item.id === 'filkom-cn-ta' ||
        item.role.toLowerCase().includes('computer networks teaching assistant'),
    ) ?? experiences[0];
  const [openId, setOpenId] = useState<string | null>(defaultRole?.id ?? null);

  return (
    <section
      id="experience"
      className="relative scroll-mt-20 border-t border-[var(--border-celestial)] bg-gradient-to-b from-[#050a18]/64 via-[#050a18]/58 to-[#050a18]/48 px-4 py-14 sm:scroll-mt-24 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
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

        <div className="mt-5 space-y-2.5 sm:mt-6 sm:space-y-3">
          {experiences.map((item) => {
            const isOpen = openId === item.id;

            return (
              <div
                key={item.id}
                className={`rounded-lg border transition-colors duration-200 ${
                  isOpen
                    ? 'border-[#f4e3a4]/40 bg-[#081027]/96 shadow-[0_14px_36px_-18px_rgba(4,7,18,0.9)]'
                    : 'border-[var(--border-celestial)] bg-[#070e23]/92 md:hover:border-[#f4e3a4]/28 md:hover:bg-[#081027]/95'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="group flex w-full flex-col gap-2.5 px-4 py-4 text-left md:flex-row md:items-center md:justify-between md:gap-4 sm:px-6 sm:py-5"
                >
                  <div className="flex items-start gap-3 sm:gap-3.5">
                    <span
                      aria-hidden="true"
                      className={`mt-1.5 h-2 w-2 shrink-0 rotate-45 rounded-[2px] transition-colors duration-200 sm:mt-2 ${
                        isOpen
                          ? 'bg-[#f4e3a4] shadow-[0_0_8px_rgba(244,227,164,0.7)]'
                          : 'bg-[#7eb3f7]/45 group-hover:bg-[#f4e3a4]'
                      }`}
                    />
                    <div>
                      <h3 className="text-base font-semibold leading-snug text-[#f8fafc] transition-colors duration-200 group-hover:text-[#f4e3a4] sm:text-xl">
                        {item.role}
                      </h3>
                      <p className="mt-1 text-xs text-[#b6c3db] sm:text-sm">{item.organization}</p>
                    </div>
                  </div>

                  <div className="flex w-full items-center justify-between gap-4 pl-5 text-xs text-[#94a3b8] md:w-auto md:justify-end md:pl-0 sm:text-sm">
                    <span className="font-mono text-[11px] sm:text-xs">{item.period}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#f4e3a4]' : 'group-hover:text-[#f4e3a4]'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                </button>

                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-[var(--border-celestial)] px-4 pb-5 pt-3.5 sm:px-6 sm:pb-6 sm:pl-11 sm:pt-4">
                      {item.summary ? (
                        <p className="mb-3 max-w-2xl text-xs text-[#e2e8f0] sm:text-sm">{item.summary}</p>
                      ) : null}
                      <ul className="max-w-3xl space-y-2 text-xs leading-relaxed text-[#cbd5e1] sm:text-sm">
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
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
