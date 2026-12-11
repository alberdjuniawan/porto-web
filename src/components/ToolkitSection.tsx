import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import type { ProfileData, ToolkitColumn } from '../data/projects';
import { handleSpotlightMove, useCanHover } from '../hooks/useMotion';
import {
  CardStarBurst,
  ConstellationDivider,
  EditorialReveal,
  ORGANIC_EASE,
  TiltFrame,
  VIEWPORT_CONFIG,
  WaveText,
} from './MotionPrimitives';
import { resolveTechMeta, splitToolkitTokens, TechBadge } from './TechIcons';

interface ToolkitSectionProps {
  profile: ProfileData;
  toolkit: ToolkitColumn[];
  certifications: string[];
}

export function ToolkitSection({ profile, toolkit, certifications }: ToolkitSectionProps) {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const canHover = useCanHover();

  return (
    <section
      id="toolkit"
      className="relative scroll-mt-20 border-t border-[var(--border-celestial)] bg-gradient-to-b from-[#050a18]/48 via-[#050a18]/32 to-[#050a18]/18 px-4 py-14 sm:scroll-mt-24 sm:px-6 sm:py-24 lg:px-10"
    >
      <div className="section-container">
        <EditorialReveal className="pb-4">
          <h2 className="fluid-h2 font-bold text-[#f8fafc] drop-shadow-[0_3px_16px_rgba(4,7,18,0.85)]">
            <WaveText text="What I explore & build with" />
          </h2>
          <p className="mt-2 text-sm text-[#e2e8f0] drop-shadow-[0_2px_10px_rgba(4,7,18,0.85)] sm:text-base">
            Tools and stacks across backend services, LLM pipelines, and infrastructure.
          </p>
        </EditorialReveal>

        <ConstellationDivider />

        <div className="mt-6 grid gap-4 sm:mt-8 sm:gap-6 md:grid-cols-3">
          {toolkit.map((col, colIdx) => {
            const active = canHover && hoveredCard === col.id;
            const tokens = splitToolkitTokens(col.items);
            const logoTokens = tokens.filter((t) => resolveTechMeta(t) !== null);
            const domainTokens = tokens.filter((t) => resolveTechMeta(t) === null);

            return (
              <motion.div
                key={col.id}
                initial={canHover ? { opacity: 0, y: 18 } : { opacity: 1, y: 0 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: canHover ? 0.5 : 0, delay: canHover ? colIdx * 0.08 : 0, ease: ORGANIC_EASE }}
                className="relative"
              >
                {canHover && <CardStarBurst active={active} variant={colIdx} />}
                <TiltFrame maxDeg={4.5} className="relative z-10 h-full">
                  <div
                    onPointerMove={canHover ? handleSpotlightMove : undefined}
                    onMouseEnter={canHover ? () => setHoveredCard(col.id) : undefined}
                    onMouseLeave={canHover ? () => setHoveredCard(null) : undefined}
                    className="celestial-card starlight-surface magical-border-rim relative flex h-full flex-col justify-between p-5 sm:p-6"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3 top-3 h-2.5 w-2.5 border-r border-t border-[#f4e3a4]/35"
                    />
                    <div className="relative z-10">
                      <h3 className="text-sm font-semibold text-[#f4e3a4]">
                        {col.heading}
                      </h3>

                      {domainTokens.length > 0 && (
                        <div className="mt-3.5 flex flex-wrap gap-1.5">
                          {domainTokens.map((token) => (
                            <TechBadge key={token} name={token} variant="compact" />
                          ))}
                        </div>
                      )}

                      {logoTokens.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {logoTokens.map((token) => (
                            <TechBadge key={token} name={token} variant="tile" />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </TiltFrame>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-4 grid gap-4 sm:mt-6 sm:gap-6 md:grid-cols-2">
          <EditorialReveal className="relative">
            {canHover && <CardStarBurst active={hoveredCard === 'certs'} variant={1} />}
            <TiltFrame maxDeg={3.5} className="relative z-10 h-full">
              <div
                onPointerMove={canHover ? handleSpotlightMove : undefined}
                onMouseEnter={canHover ? () => setHoveredCard('certs') : undefined}
                onMouseLeave={canHover ? () => setHoveredCard(null) : undefined}
                className="celestial-card starlight-surface magical-border-rim h-full p-5 sm:p-6"
              >
                <h3 className="relative z-10 text-sm font-semibold text-[#7eb3f7]">
                  Certifications
                </h3>
                <ul className="relative z-10 mt-3.5 space-y-2 text-xs text-[#cbd5e1] sm:mt-4 sm:text-sm">
                  {certifications.map((cert) => (
                    <li key={cert} className="transition-colors md:hover:text-[#f4e3a4]">
                      {cert}
                    </li>
                  ))}
                </ul>
              </div>
            </TiltFrame>
          </EditorialReveal>

          <EditorialReveal delay={0.08} className="relative">
            {canHover && <CardStarBurst active={hoveredCard === 'cp'} variant={2} />}
            <TiltFrame maxDeg={3.5} className="relative z-10 h-full">
              <div
                onPointerMove={canHover ? handleSpotlightMove : undefined}
                onMouseEnter={canHover ? () => setHoveredCard('cp') : undefined}
                onMouseLeave={canHover ? () => setHoveredCard(null) : undefined}
                className="celestial-card starlight-surface magical-border-rim h-full p-5 sm:p-6"
              >
                <h3 className="relative z-10 text-sm font-semibold text-[#7eb3f7]">
                  Competitive Programming
                </h3>
                <ul className="relative z-10 mt-3.5 space-y-2.5 text-xs font-medium text-[#e2e8f0] sm:mt-4 sm:space-y-3 sm:text-sm">
                  <li>
                    <a
                      href={profile.leetcodeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="hover-underline-wipe inline-flex min-h-9 items-center gap-1.5 hover:text-[#f4e3a4]"
                    >
                      <span>LeetCode (@alberdjuniawan)</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#94a3b8]" aria-hidden="true" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={profile.codeforcesUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="hover-underline-wipe inline-flex min-h-9 items-center gap-1.5 hover:text-[#f4e3a4]"
                    >
                      <span>Codeforces (@alberdjuniawan)</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#94a3b8]" aria-hidden="true" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={profile.hackerrankUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="hover-underline-wipe inline-flex min-h-9 items-center gap-1.5 hover:text-[#f4e3a4]"
                    >
                      <span>HackerRank (@alberdpasunda)</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#94a3b8]" aria-hidden="true" />
                    </a>
                  </li>
                </ul>
              </div>
            </TiltFrame>
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
}
