import { useState } from 'react';
import type { ProfileData } from '../data/projects';
import { handleSpotlightMove } from '../hooks/useMotion';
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

  return (
    <section
      id="about"
      className="relative border-t border-[var(--border-celestial)] bg-[#050a18]/64 px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="relative mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
          <EditorialReveal>
            <h2 className="fluid-h2 font-bold text-[#f8fafc] drop-shadow-[0_3px_16px_rgba(4,7,18,0.85)]">
              <WaveText text="About me" />
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#94a3b8]">
              {profile.university}
            </p>
          </EditorialReveal>

          <EditorialReveal delay={0.08} className="relative">
            <CardStarBurst active={hovered} />
            <TiltFrame maxDeg={3} className="relative z-10">
              <div
                onPointerMove={handleSpotlightMove}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                className="celestial-card starlight-surface magical-border-rim space-y-5 p-6 sm:p-8"
              >
                <p className="relative z-10 text-xl font-medium leading-relaxed text-[#f8fafc] sm:text-2xl">
                  {profile.aboutHook}
                </p>
                <p className="relative z-10 text-base leading-relaxed text-[#cbd5e1]">
                  {profile.aboutBio}
                </p>
                <ConstellationDivider className="relative z-10 my-2" />
                <p className="relative z-10 text-base leading-relaxed text-[#94a3b8]">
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
