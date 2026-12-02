import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import type { ExperienceRole, ProfileData } from '../data/projects';
import { ConstellationDivider, EditorialReveal, WaveText } from './MotionPrimitives';

interface ExperienceSectionProps {
  experiences: ExperienceRole[];
  profile: ProfileData;
}

export function ExperienceSection({ experiences, profile }: ExperienceSectionProps) {
  const [openId, setOpenId] = useState<string | null>(experiences[0]?.id ?? null);

  return (
    <section
      id="experience"
      className="relative border-t border-[var(--border-celestial)] bg-gradient-to-b from-[#050a18]/64 via-[#050a18]/58 to-[#050a18]/48 px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <EditorialReveal className="flex flex-col gap-4 pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="fluid-h2 font-bold text-[#f8fafc] drop-shadow-[0_3px_16px_rgba(4,7,18,0.85)]">
              <WaveText text="Experience" />
            </h2>
            <p className="mt-2 text-base text-[#e2e8f0] drop-shadow-[0_2px_10px_rgba(4,7,18,0.85)]">
              Research, cloud operations, and teaching roles along the way.
            </p>
          </div>

          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="hover-underline-wipe inline-flex items-center gap-1 text-sm font-medium text-[#e2e8f0] hover:text-[#f4e3a4]"
          >
            <span>LinkedIn profile</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </EditorialReveal>

        <ConstellationDivider />

        <div className="mt-6 space-y-3">
          {experiences.map((item) => {
            const isOpen = openId === item.id;

            return (
              <div
                key={item.id}
                className={`rounded-lg border backdrop-blur-sm transition-colors duration-200 ${
                  isOpen
                    ? 'border-[#f4e3a4]/35 bg-[#081027]/92'
                    : 'border-[var(--border-celestial)] bg-[#070e23]/80 hover:border-[#f4e3a4]/28 hover:bg-[#081027]/88'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="group flex w-full flex-col gap-2 px-5 py-5 text-left md:flex-row md:items-center md:justify-between sm:px-6 sm:py-6"
                >
                  <div className="flex items-start gap-3.5">
                    <span
                      aria-hidden="true"
                      className={`mt-2 h-2 w-2 shrink-0 rotate-45 rounded-[2px] transition-colors duration-200 ${
                        isOpen
                          ? 'bg-[#f4e3a4] shadow-[0_0_8px_rgba(244,227,164,0.7)]'
                          : 'bg-[#7eb3f7]/45 group-hover:bg-[#f4e3a4]'
                      }`}
                    />
                    <div>
                      <h3 className="text-lg font-semibold text-[#f8fafc] transition-colors duration-200 group-hover:text-[#f4e3a4] sm:text-xl">
                        {item.role}
                      </h3>
                      <p className="mt-1 text-sm text-[#b6c3db]">{item.organization}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 pl-5 text-xs text-[#94a3b8] md:pl-0 sm:text-sm">
                    <span className="font-mono text-xs">{item.period}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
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
                    <div className="border-t border-[var(--border-celestial)] px-5 pb-6 pt-4 sm:px-6 sm:pl-11">
                      {item.summary ? (
                        <p className="mb-3 max-w-2xl text-sm text-[#e2e8f0]">{item.summary}</p>
                      ) : null}
                      <ul className="max-w-3xl space-y-2 text-sm leading-relaxed text-[#cbd5e1]">
                        {item.highlights.map((line) => (
                          <li key={line} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 rounded-[2px] bg-[#f4e3a4]"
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
