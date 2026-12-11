import { useEffect, useState } from 'react';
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

function getDefaultOpenExperienceId(experiences: ExperienceRole[]): string | null {
  const cnTa = experiences.find(
    (item) =>
      item.id === 'filkom-cn-ta' ||
      item.role.toLowerCase().includes('computer networks teaching assistant'),
  );
  return cnTa?.id ?? experiences[0]?.id ?? null;
}

export function ExperienceSection({ experiences, profile }: ExperienceSectionProps) {
  const [openId, setOpenId] = useState<string | null>(() => getDefaultOpenExperienceId(experiences));
  const canHover = useCanHover();

  useEffect(() => {
    setOpenId((prev) => {
      if (prev && experiences.some((item) => item.id === prev)) {
        return prev;
      }
      return getDefaultOpenExperienceId(experiences);
    });
  }, [experiences]);

  return (
    <section
      id="experience"
      className="relative scroll-mt-20 border-t border-[var(--border-celestial)] bg-gradient-to-b from-[#050a18]/64 via-[#050a18]/58 to-[#050a18]/48 px-4 py-14 sm:scroll-mt-24 sm:px-6 sm:py-24 lg:px-10"
    >
      <div className="section-container">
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
                onPointerMove={canHover ? handleSpotlightMove : undefined}
                className={`group celestial-card starlight-surface magical-border-rim relative overflow-hidden rounded-lg border transition-colors duration-200 ${
                  isOpen
                    ? 'border-[#f4e3a4]/45 bg-[#08122b]/96 shadow-[0_16px_38px_-18px_rgba(4,7,18,0.92)]'
                    : 'border-[var(--border-celestial)] bg-[#070e23]/92 md:hover:border-[#f4e3a4]/32 md:hover:bg-[#08122c]/95'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-y-2.5 left-0 w-[2px] rounded-full bg-gradient-to-b from-[#f4e3a4] via-[#7eb3f7] to-transparent transition-opacity duration-200 ${
                    isOpen ? 'opacity-90' : 'opacity-25 md:group-hover:opacity-75'
                  }`}
                />

                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="relative z-10 flex w-full touch-manipulation flex-col gap-2.5 px-4 py-4 text-left md:flex-row md:items-center md:justify-between md:gap-4 sm:px-6 sm:py-5"
                >
                  <div className="flex items-start gap-3 sm:gap-3.5">
                    <span
                      aria-hidden="true"
                      className={`mt-1 shrink-0 transition-colors duration-200 sm:mt-1.5 ${
                        isOpen
                          ? 'text-[#f4e3a4] drop-shadow-[0_0_8px_rgba(244,227,164,0.65)]'
                          : 'text-[#7eb3f7]/55 md:group-hover:text-[#f4e3a4]'
                      }`}
                    >
                      <SparkStar className="h-3 w-3" />
                    </span>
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

                  <div className="flex w-full items-center justify-between gap-4 pl-6 text-xs text-[#94a3b8] md:w-auto md:justify-end md:pl-0 sm:text-sm">
                    <span
                      className={`font-mono text-[11px] transition-colors duration-200 sm:text-xs ${
                        isOpen ? 'text-[#f4e3a4]/90' : 'md:group-hover:text-[#cbd5e1]'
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
                  <div className="accordion-reveal relative z-10 px-4 pb-5 sm:px-6 sm:pb-6 sm:pl-12">
                    <div
                      aria-hidden="true"
                      className="mb-3.5 h-px w-full bg-gradient-to-r from-[#f4e3a4]/45 via-[#7eb3f7]/25 to-transparent sm:mb-4"
                    />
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
            );
          })}
        </div>
      </div>
    </section>
  );
}
