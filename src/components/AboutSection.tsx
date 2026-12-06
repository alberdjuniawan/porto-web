import { useState } from 'react';
import type { ProfileData } from '../data/projects';
import { handleSpotlightMove, useCanHover } from '../hooks/useMotion';
import {
  CardStarBurst,
  ConstellationDivider,
  EditorialReveal,
  TiltFrame,
  WaveText,
} from './MotionPrimitives';

interface AboutSectionProps {
  profile: ProfileData;
}

export function AboutSection({ profile }: AboutSectionProps) {
  const [hovered, setHovered] = useState(false);
  const canHover = useCanHover();

  return (
    <section
      id="about"
      className="relative scroll-mt-20 border-t border-[var(--border-celestial)] bg-[#050a18]/64 px-4 py-14 sm:scroll-mt-24 sm:px-6 sm:py-24 lg:px-10"
    >
      <div className="section-container relative">
        <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-start lg:gap-10">
          <EditorialReveal>
            <h2 className="fluid-h2 font-bold text-[#f8fafc] drop-shadow-[0_3px_16px_rgba(4,7,18,0.85)]">
              <WaveText text="About me" />
            </h2>
            <p className="mt-2.5 text-xs leading-relaxed text-[#94a3b8] sm:mt-3 sm:text-sm">
              {profile.university}
            </p>
          </EditorialReveal>

          <EditorialReveal delay={0.08} className="relative">
            {canHover && <CardStarBurst active={hovered} />}
            <TiltFrame maxDeg={3} className="relative z-10">
              <div
                onPointerMove={canHover ? handleSpotlightMove : undefined}
                onMouseEnter={canHover ? () => setHovered(true) : undefined}
                onMouseLeave={canHover ? () => setHovered(false) : undefined}
                className="celestial-card starlight-surface magical-border-rim space-y-4 p-5 sm:space-y-5 sm:p-8"
              >
                <p className="relative z-10 text-lg font-medium leading-snug text-[#f8fafc] sm:text-2xl sm:leading-relaxed">
                  {profile.aboutHook}
                </p>
                <p className="relative z-10 text-sm leading-relaxed text-[#cbd5e1] sm:text-base">
                  {profile.aboutBio}
                </p>
                <ConstellationDivider className="relative z-10 my-1 sm:my-2" />
                <p className="relative z-10 text-sm leading-relaxed text-[#94a3b8] sm:text-base">
                  {profile.aboutOpenLoop}
                </p>
              </div>
            </TiltFrame>
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
}
