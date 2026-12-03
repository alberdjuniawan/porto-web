import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import type { ProfileData, ToolkitColumn } from '../data/projects';
import { handleSpotlightMove } from '../hooks/useMotion';
import {
  CardStarBurst,
  ConstellationDivider,
  EditorialReveal,
  ORGANIC_EASE,
  TiltFrame,
  VIEWPORT_CONFIG,
  WaveText,
} from './MotionPrimitives';

interface ToolkitSectionProps {
  profile: ProfileData;
  toolkit: ToolkitColumn[];
  certifications: string[];
}

export function ToolkitSection({ profile, toolkit, certifications }: ToolkitSectionProps) {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  return (
    <section
      id="toolkit"
      className="relative border-t border-[var(--border-celestial)] bg-gradient-to-b from-[#050a18]/48 via-[#050a18]/32 to-[#050a18]/18 px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <EditorialReveal className="pb-4">
          <h2 className="fluid-h2 font-bold text-[#f8fafc] drop-shadow-[0_3px_16px_rgba(4,7,18,0.85)]">
            <WaveText text="What I explore & build with" />
          </h2>
          <p className="mt-2 text-base text-[#e2e8f0] drop-shadow-[0_2px_10px_rgba(4,7,18,0.85)]">
            Tools and stacks across backend services, LLM pipelines, and infrastructure.
          </p>
        </EditorialReveal>

        <ConstellationDivider />

        <div
          onMouseLeave={() => setHoveredItem(null)}
          className="mt-8 grid gap-6 md:grid-cols-3"
        >
          {toolkit.map((col, colIdx) => {
            const active = hoveredCard === col.id;
            return (
              <motion.div
                key={col.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.5, delay: colIdx * 0.08, ease: ORGANIC_EASE }}
                className="relative"
              >
                <CardStarBurst active={active} variant={colIdx} />
                <TiltFrame maxDeg={4.5} className="relative z-10 h-full">
                  <div
                    onPointerMove={handleSpotlightMove}
                    onMouseEnter={() => setHoveredCard(col.id)}
                    onMouseLeave={() => setHoveredCard(null)}
                    className="celestial-card starlight-surface magical-border-rim h-full p-6"
                  >
                    <h3 className="relative z-10 text-sm font-semibold text-[#f4e3a4]">
                      {col.heading}
                    </h3>
                    <ul className="relative z-10 mt-4 space-y-2.5">
                      {col.items.map((item) => {
                        const isDimmed = hoveredItem !== null && hoveredItem !== item;
                        return (
                          <li
                            key={item}
                            onMouseEnter={() => setHoveredItem(item)}
                            style={{ opacity: isDimmed ? 0.35 : 1 }}
                            className="text-sm font-medium text-[#e2e8f0] transition-[opacity,transform,color] duration-250 hover:translate-x-1.5 hover:text-[#f4e3a4] sm:text-base"
                          >
                            {item}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </TiltFrame>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <EditorialReveal className="relative">
            <CardStarBurst active={hoveredCard === 'certs'} variant={1} />
            <TiltFrame maxDeg={3.5} className="relative z-10 h-full">
              <div
                onPointerMove={handleSpotlightMove}
                onMouseEnter={() => setHoveredCard('certs')}
                onMouseLeave={() => setHoveredCard(null)}
                className="celestial-card starlight-surface magical-border-rim h-full p-6"
              >
                <h3 className="relative z-10 text-sm font-semibold text-[#7eb3f7]">
                  Certifications
                </h3>
                <ul className="relative z-10 mt-4 space-y-2 text-sm text-[#cbd5e1]">
                  {certifications.map((cert) => (
                    <li key={cert} className="transition-colors hover:text-[#f4e3a4]">
                      {cert}
                    </li>
                  ))}
                </ul>
              </div>
            </TiltFrame>
          </EditorialReveal>

          <EditorialReveal delay={0.08} className="relative">
            <CardStarBurst active={hoveredCard === 'cp'} variant={2} />
            <TiltFrame maxDeg={3.5} className="relative z-10 h-full">
              <div
                onPointerMove={handleSpotlightMove}
                onMouseEnter={() => setHoveredCard('cp')}
                onMouseLeave={() => setHoveredCard(null)}
                className="celestial-card starlight-surface magical-border-rim h-full p-6"
              >
                <h3 className="relative z-10 text-sm font-semibold text-[#7eb3f7]">
                  Competitive Programming
                </h3>
                <ul className="relative z-10 mt-4 space-y-3 text-sm font-medium text-[#e2e8f0]">
                  <li>
                    <a
                      href={profile.leetcodeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="hover-underline-wipe inline-flex items-center gap-1.5 hover:text-[#f4e3a4]"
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
                      className="hover-underline-wipe inline-flex items-center gap-1.5 hover:text-[#f4e3a4]"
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
                      className="hover-underline-wipe inline-flex items-center gap-1.5 hover:text-[#f4e3a4]"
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
