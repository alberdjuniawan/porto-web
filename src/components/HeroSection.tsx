import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDownRight } from 'lucide-react';
import type { ProfileData } from '../data/projects';
import { handleSpotlightMove, useCanHover, usePrefersReducedMotion } from '../hooks/useMotion';
import { CardStarBurst, MaskedLine, ORGANIC_EASE, SparkStar, WaveText } from './MotionPrimitives';

const MARQUEE_TOPICS = [
  { label: 'LLMOps', accent: 'cream' },
  { label: 'MLOps', accent: 'sky' },
  { label: 'AI Observability', accent: 'cream' },
  { label: 'Backend Development', accent: 'sky' },
  { label: 'Cloud Infrastructure', accent: 'cream' },
  { label: 'Go · Fiber · Gin', accent: 'sky' },
  { label: 'Python · FastAPI · RAG', accent: 'cream' },
  { label: 'Laravel · PostgreSQL · pgvector', accent: 'sky' },
  { label: 'Docker · OpenTelemetry · Grafana', accent: 'cream' },
] as const;

function GitHubIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function LinkedInIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

interface HeroSectionProps {
  profile: ProfileData;
}

export function HeroSection({ profile }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const [portraitHovered, setPortraitHovered] = useState(false);
  const reduced = usePrefersReducedMotion();
  const canHover = useCanHover();
  const enableParallax = canHover && !reduced;

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const textParallaxY = useTransform(scrollYProgress, [0, 1], [0, -44]);
  const textFade = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  return (
    <section
      ref={heroRef}
      id="top"
      className="relative overflow-hidden px-4 pb-8 pt-24 sm:px-6 sm:pb-14 sm:pt-28 lg:pt-30"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_74%_62%_at_34%_38%,rgba(5,10,24,0.78),rgba(5,10,24,0.34)_66%,transparent_100%)]"
      />

      <motion.div
        style={enableParallax ? { y: textParallaxY, opacity: textFade } : undefined}
        className="relative mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-[1.35fr_0.65fr] lg:gap-10"
      >
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: ORGANIC_EASE }}
            className="text-xs font-medium text-[#e2e8f0] drop-shadow-[0_2px_10px_rgba(4,7,18,0.85)] sm:text-sm"
          >
            <WaveText text="Alberd Juniawan · Dissecting & building real systems." />
          </motion.p>

          <h1 className="fluid-h1 mt-4 font-bold text-[#f8fafc] drop-shadow-[0_4px_24px_rgba(4,7,18,0.85)] sm:mt-5">
            <MaskedLine delay={0.06}>
              <WaveText text="Exploring how" />{' '}
              <span className="inline-block whitespace-nowrap">
                <WaveText text="systems work," />
              </span>
            </MaskedLine>
            <MaskedLine delay={0.14}>
              <WaveText text="building" />{' '}
              <span className="inline-block whitespace-nowrap text-[#f4e3a4]">
                <WaveText text="backends & AI" accentColor="#7eb3f7" />
              </span>
            </MaskedLine>
            <MaskedLine delay={0.22}>
              <WaveText text="that actually scale." />
            </MaskedLine>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.34, ease: ORGANIC_EASE }}
            className="mt-6 space-y-6 sm:mt-8"
          >
            <p className="max-w-xl text-sm leading-relaxed text-[#e2e8f0] drop-shadow-[0_2px_12px_rgba(4,7,18,0.9)] sm:text-lg">
              {profile.headlineIntro}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="btn-l2r btn-l2r-gold group inline-flex min-h-11 items-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold"
              >
                <span>See what I built</span>
                <ArrowDownRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                title="GitHub"
                className="btn-l2r btn-l2r-subtle inline-flex h-11 w-11 items-center justify-center rounded-md"
              >
                <GitHubIcon className="h-[18px] w-[18px]" />
              </a>

              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                title="LinkedIn"
                className="btn-l2r btn-l2r-subtle inline-flex h-11 w-11 items-center justify-center rounded-md"
              >
                <LinkedInIcon className="h-[18px] w-[18px]" />
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={canHover ? { opacity: 0, y: 14 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: canHover ? 0.65 : 0, delay: canHover ? 0.16 : 0, ease: ORGANIC_EASE }}
          onMouseEnter={canHover ? () => setPortraitHovered(true) : undefined}
          onMouseLeave={canHover ? () => setPortraitHovered(false) : undefined}
          className="relative mx-auto flex w-56 items-center justify-center sm:w-64 md:mx-0 md:ml-auto md:w-full md:max-w-[270px] lg:max-w-[300px]"
        >
          {canHover && <CardStarBurst active={portraitHovered} variant={0} />}
          <div
            onPointerMove={canHover ? handleSpotlightMove : undefined}
            className="celestial-card starlight-surface magical-border-rim relative z-10 w-full rounded-[4px] !border-[#f4e3a4]/45 bg-gradient-to-br from-[#101e42] via-[#08122b] to-[#040917] p-2 shadow-[0_24px_56px_-16px_rgba(3,6,18,0.95),inset_0_0_0_1px_rgba(244,227,164,0.14)] transition-colors duration-300 hover:!border-[#f4e3a4]/65 sm:p-2.5"
          >
            <div className="relative z-10 border border-[#f4e3a4]/22 bg-[#040814] p-1.5 sm:p-2">
              <div className="overflow-hidden rounded-[2px] border border-[#f4e3a4]/35 bg-[#040814]">
                <img
                  src="/images/alberd-frame.jpg"
                  alt={profile.displayName}
                  width={671}
                  height={1040}
                  fetchPriority="high"
                  decoding="async"
                  className="block h-auto w-full select-none brightness-[0.97] contrast-[1.03]"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      <div
        aria-hidden="true"
        className="marquee-wrap relative mx-auto mt-6 max-w-6xl overflow-hidden py-4 sm:mt-10 sm:py-6 md:mt-12 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
      >
        <svg
          viewBox="0 0 1200 18"
          fill="none"
          preserveAspectRatio="none"
          className="mb-3 h-3 w-full opacity-75"
        >
          <path
            d="M0 9 C 220 2, 420 16, 640 9 C 860 2, 1040 15, 1200 8"
            stroke="url(#ribbon-grad-top)"
            strokeWidth="1.2"
          />
          <defs>
            <linearGradient id="ribbon-grad-top" x1="0" y1="0" x2="1200" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="rgba(126,179,247,0.08)" />
              <stop offset="35%" stopColor="rgba(126,179,247,0.45)" />
              <stop offset="68%" stopColor="rgba(244,227,164,0.55)" />
              <stop offset="100%" stopColor="rgba(126,179,247,0.08)" />
            </linearGradient>
          </defs>
        </svg>

        <div className="animate-marquee items-center gap-6 py-2 sm:gap-10">
          {[...MARQUEE_TOPICS, ...MARQUEE_TOPICS].map((topic, i) => (
            <span
              key={`${topic.label}-${i}`}
              className="inline-flex items-center gap-6 whitespace-nowrap sm:gap-10"
            >
              <span
                className={`text-sm font-medium tracking-tight transition-colors duration-300 sm:text-lg ${
                  topic.accent === 'cream'
                    ? 'text-[#f8fafc] hover:text-[#f4e3a4]'
                    : 'italic text-[#93c5fd] hover:text-[#f4e3a4]'
                }`}
              >
                {topic.label}
              </span>
              <span className="text-[#f4e3a4]/75 drop-shadow-[0_0_8px_rgba(244,227,164,0.65)]">
                <SparkStar className="h-3.5 w-3.5" />
              </span>
            </span>
          ))}
        </div>

        <svg
          viewBox="0 0 1200 18"
          fill="none"
          preserveAspectRatio="none"
          className="mt-3 h-3 w-full opacity-75"
        >
          <path
            d="M0 10 C 200 16, 440 2, 660 10 C 880 17, 1060 3, 1200 10"
            stroke="url(#ribbon-grad-bot)"
            strokeWidth="1.2"
          />
          <defs>
            <linearGradient id="ribbon-grad-bot" x1="0" y1="0" x2="1200" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="rgba(244,227,164,0.08)" />
              <stop offset="35%" stopColor="rgba(244,227,164,0.5)" />
              <stop offset="68%" stopColor="rgba(126,179,247,0.45)" />
              <stop offset="100%" stopColor="rgba(244,227,164,0.08)" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </section>
  );
}
