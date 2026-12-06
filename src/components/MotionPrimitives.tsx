import { useRef, type CSSProperties, type ReactNode } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { useCanHover, usePrefersReducedMotion } from '../hooks/useMotion';

export const ORGANIC_EASE = [0.22, 1, 0.36, 1] as const;

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.14,
} as const;

interface EditorialRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function EditorialReveal({
  children,
  className,
  delay = 0,
  y = 20,
}: EditorialRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_CONFIG}
      transition={{ duration: 0.6, delay, ease: ORGANIC_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface MaskedLineProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function MaskedLine({ children, delay = 0, className }: MaskedLineProps) {
  return (
    <span className={`block overflow-hidden ${className ?? ''}`}>
      <motion.span
        className="block origin-left"
        initial={{ y: '115%', rotate: 1.5, opacity: 0 }}
        animate={{ y: '0%', rotate: 0, opacity: 1 }}
        transition={{ duration: 0.72, delay, ease: ORGANIC_EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

interface WaveTextProps {
  text: string;
  className?: string;
  accentColor?: string;
  liftPx?: number;
}

/**
 * Native 120fps CSS-composited per-letter swirl wave.
 */
export function WaveText({
  text,
  className = '',
  accentColor = '#f4e3a4',
  liftPx = 5,
}: WaveTextProps) {
  const reduced = usePrefersReducedMotion();
  const canHover = useCanHover();

  if (reduced || !canHover || text.length > 72) {
    return <span className={className}>{text}</span>;
  }

  const words = text.split(' ');
  const liftMode = liftPx >= 4 ? 'lg' : 'sm';

  return (
    <span
      aria-label={text}
      data-lift={liftMode}
      style={{ '--wave-accent': accentColor } as CSSProperties}
      className={`wave-phrase inline ${className}`}
    >
      {words.map((word, wIdx) => (
        <span key={`${word}-${wIdx}`} className="inline-block whitespace-nowrap">
          {Array.from(word).map((char, cIdx) => (
            <span key={cIdx} aria-hidden="true" className="wave-char">
              {char}
            </span>
          ))}
          {wIdx < words.length - 1 && <span aria-hidden="true">&nbsp;</span>}
        </span>
      ))}
    </span>
  );
}

/** Organic swirling SVG horizon wave with glowing constellation nodes. */
export function ConstellationDivider({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`relative w-full overflow-hidden py-2 ${className}`}>
      <svg
        viewBox="0 0 1200 32"
        fill="none"
        preserveAspectRatio="none"
        className="h-6 w-full"
      >
        <motion.path
          d="M0 16 C 180 4, 320 28, 520 16 C 720 4, 920 26, 1200 14"
          stroke="url(#starry-wave-grad)"
          strokeWidth="1.25"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 1.1, ease: ORGANIC_EASE }}
        />
        <motion.circle
          cx="260"
          cy="17"
          r="2.4"
          fill="#f4e3a4"
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 0.9 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.4, delay: 0.45 }}
        />
        <motion.circle
          cx="695"
          cy="11"
          r="2"
          fill="#7eb3f7"
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 0.85 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.4, delay: 0.65 }}
        />
        <motion.circle
          cx="980"
          cy="19"
          r="2.6"
          fill="#f6c453"
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 0.9 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.4, delay: 0.8 }}
        />
        <defs>
          <linearGradient id="starry-wave-grad" x1="0" y1="0" x2="1200" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="rgba(147,197,253,0.08)" />
            <stop offset="35%" stopColor="rgba(126,179,247,0.45)" />
            <stop offset="68%" stopColor="rgba(244,227,164,0.5)" />
            <stop offset="100%" stopColor="rgba(147,197,253,0.08)" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

interface TiltFrameProps {
  children: ReactNode;
  className?: string;
  maxDeg?: number;
  preserve3d?: boolean;
}

/** Smooth spring-driven 3D tilt wrapper for cards (desktop fine pointer only). */
export function TiltFrame({ children, className, maxDeg = 4, preserve3d = false }: TiltFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const canHover = useCanHover();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(py, [0, 1], [maxDeg, -maxDeg]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(px, [0, 1], [-maxDeg * 1.1, maxDeg * 1.1]), {
    stiffness: 180,
    damping: 22,
  });

  if (reduced || !canHover) {
    return <div className={className}>{children}</div>;
  }

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width);
    py.set((e.clientY - rect.top) / rect.height);
  };

  const onPointerLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <div style={{ perspective: 1700 }} className={className}>
      <motion.div
        ref={ref}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        style={
          reduced
            ? undefined
            : {
                rotateX,
                rotateY,
                ...(preserve3d ? { transformStyle: 'preserve-3d' as const } : {}),
              }
        }
        className="relative h-full w-full"
      >
        {children}
      </motion.div>
    </div>
  );
}

interface SparkSeed {
  left: string;
  top: string;
  dx: number;
  dy: number;
  arcX: number;
  arcY: number;
  size: number;
  rot: number;
  delay: number;
  duration: number;
  endOpacity: number;
  color: string;
  kind: 'star' | 'diamond' | 'dot';
}

const SPARK_CLUSTERS: SparkSeed[][] = [
  // Variant 0: Top-right splash & lower-left tail (leaves top-left & bottom-right calm)
  [
    { left: '84%', top: '10%', dx: 68, dy: -64, arcX: 24, arcY: -44, size: 15, rot: 46, delay: 0.01, duration: 1.0, endOpacity: 0.92, color: '#faf0ca', kind: 'star' },
    { left: '92%', top: '14%', dx: 136, dy: -94, arcX: 56, arcY: -72, size: 11, rot: 88, delay: 0.03, duration: 1.24, endOpacity: 0.78, color: '#f4e3a4', kind: 'star' },
    { left: '96%', top: '22%', dx: 196, dy: -74, arcX: 102, arcY: -54, size: 8, rot: 120, delay: 0.06, duration: 1.38, endOpacity: 0.65, color: '#7eb3f7', kind: 'star' },
    { left: '97%', top: '34%', dx: 154, dy: -24, arcX: 82, arcY: -30, size: 7, rot: -42, delay: 0.04, duration: 1.18, endOpacity: 0.76, color: '#f6c453', kind: 'diamond' },
    { left: '72%', top: '6%', dx: 46, dy: -96, arcX: 10, arcY: -56, size: 8, rot: 30, delay: 0.07, duration: 1.2, endOpacity: 0.72, color: '#93c5fd', kind: 'diamond' },
    { left: '90%', top: '8%', dx: 178, dy: -112, arcX: 84, arcY: -80, size: 5.5, rot: 0, delay: 0.1, duration: 1.44, endOpacity: 0.58, color: '#faf0ca', kind: 'dot' },
    // Lower-left asymmetric trail
    { left: '12%', top: '92%', dx: -74, dy: 72, arcX: -48, arcY: 26, size: 13, rot: -55, delay: 0.03, duration: 1.12, endOpacity: 0.88, color: '#7eb3f7', kind: 'star' },
    { left: '6%', top: '86%', dx: -138, dy: 88, arcX: -76, arcY: 36, size: 9, rot: -96, delay: 0.07, duration: 1.34, endOpacity: 0.7, color: '#f4e3a4', kind: 'star' },
    { left: '4%', top: '76%', dx: -178, dy: 44, arcX: -94, arcY: 16, size: 5.5, rot: 0, delay: 0.11, duration: 1.42, endOpacity: 0.56, color: '#93c5fd', kind: 'dot' },
  ],
  // Variant 1: Upper-left diagonal spray + distant lower-right tail
  [
    { left: '14%', top: '10%', dx: -78, dy: -68, arcX: -28, arcY: -48, size: 14, rot: -58, delay: 0.02, duration: 1.02, endOpacity: 0.9, color: '#f4e3a4', kind: 'star' },
    { left: '8%', top: '16%', dx: -148, dy: -92, arcX: -68, arcY: -66, size: 10, rot: -108, delay: 0.04, duration: 1.28, endOpacity: 0.76, color: '#7eb3f7', kind: 'star' },
    { left: '4%', top: '26%', dx: -194, dy: -42, arcX: -98, arcY: -38, size: 7.5, rot: -34, delay: 0.08, duration: 1.4, endOpacity: 0.64, color: '#faf0ca', kind: 'star' },
    { left: '26%', top: '6%', dx: -48, dy: -104, arcX: -12, arcY: -62, size: 7, rot: 45, delay: 0.05, duration: 1.18, endOpacity: 0.74, color: '#f6c453', kind: 'diamond' },
    { left: '10%', top: '6%', dx: -122, dy: -112, arcX: -54, arcY: -78, size: 5.5, rot: 0, delay: 0.11, duration: 1.44, endOpacity: 0.58, color: '#93c5fd', kind: 'dot' },
    // Lower-right trailing burst
    { left: '88%', top: '90%', dx: 82, dy: 74, arcX: 52, arcY: 28, size: 13, rot: 68, delay: 0.03, duration: 1.12, endOpacity: 0.88, color: '#f4e3a4', kind: 'star' },
    { left: '94%', top: '82%', dx: 156, dy: 64, arcX: 88, arcY: 22, size: 9, rot: 40, delay: 0.07, duration: 1.32, endOpacity: 0.72, color: '#7eb3f7', kind: 'star' },
    { left: '82%', top: '95%', dx: 124, dy: 118, arcX: 72, arcY: 66, size: 6, rot: 22, delay: 0.1, duration: 1.42, endOpacity: 0.6, color: '#faf0ca', kind: 'diamond' },
  ],
  // Variant 2: Sweeping right-edge flare + subtle upper edge glint (left & bottom quiet)
  [
    { left: '95%', top: '22%', dx: 96, dy: -54, arcX: 50, arcY: -40, size: 15, rot: 54, delay: 0.02, duration: 1.02, endOpacity: 0.92, color: '#faf0ca', kind: 'star' },
    { left: '97%', top: '40%', dx: 176, dy: -18, arcX: 90, arcY: -36, size: 11, rot: 92, delay: 0.04, duration: 1.28, endOpacity: 0.76, color: '#7eb3f7', kind: 'star' },
    { left: '96%', top: '58%', dx: 152, dy: 44, arcX: 82, arcY: 8, size: 8, rot: 24, delay: 0.07, duration: 1.36, endOpacity: 0.68, color: '#f6c453', kind: 'diamond' },
    { left: '84%', top: '8%', dx: 78, dy: -94, arcX: 30, arcY: -64, size: 9, rot: 36, delay: 0.03, duration: 1.18, endOpacity: 0.78, color: '#f4e3a4', kind: 'star' },
    { left: '93%', top: '74%', dx: 198, dy: 88, arcX: 108, arcY: 36, size: 6, rot: 0, delay: 0.1, duration: 1.46, endOpacity: 0.58, color: '#93c5fd', kind: 'dot' },
    { left: '62%', top: '6%', dx: 24, dy: -92, arcX: -6, arcY: -54, size: 9, rot: -32, delay: 0.06, duration: 1.22, endOpacity: 0.74, color: '#f4e3a4', kind: 'star' },
  ],
  // Variant 3: Wide lower-left splash + soft upper-center glint (right & top corners calm)
  [
    { left: '16%', top: '92%', dx: -82, dy: 76, arcX: -54, arcY: 32, size: 15, rot: -48, delay: 0.02, duration: 1.04, endOpacity: 0.9, color: '#f4e3a4', kind: 'star' },
    { left: '8%', top: '84%', dx: -162, dy: 98, arcX: -90, arcY: 44, size: 11, rot: -92, delay: 0.04, duration: 1.3, endOpacity: 0.76, color: '#7eb3f7', kind: 'star' },
    { left: '4%', top: '68%', dx: -194, dy: 38, arcX: -104, arcY: 6, size: 7, rot: -22, delay: 0.07, duration: 1.4, endOpacity: 0.64, color: '#faf0ca', kind: 'star' },
    { left: '34%', top: '95%', dx: -36, dy: 118, arcX: -30, arcY: 64, size: 8, rot: 34, delay: 0.03, duration: 1.2, endOpacity: 0.74, color: '#f6c453', kind: 'diamond' },
    { left: '4%', top: '50%', dx: -136, dy: -16, arcX: -70, arcY: -24, size: 5.5, rot: 0, delay: 0.1, duration: 1.36, endOpacity: 0.6, color: '#93c5fd', kind: 'dot' },
    { left: '48%', top: '5%', dx: 28, dy: -88, arcX: 4, arcY: -48, size: 10, rot: 42, delay: 0.05, duration: 1.16, endOpacity: 0.78, color: '#f4e3a4', kind: 'star' },
    { left: '58%', top: '7%', dx: 96, dy: -108, arcX: 42, arcY: -68, size: 6.5, rot: 20, delay: 0.09, duration: 1.38, endOpacity: 0.62, color: '#7eb3f7', kind: 'diamond' },
  ],
];

const SPARK_EASE = [0.16, 1, 0.3, 1] as const;

/** Four-point celestial star motif shared across hero marquee and card bursts. */
export function SparkStar({ className = 'h-3.5 w-3.5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 1L14.3 9.7L23 12L14.3 14.3L12 23L9.7 14.3L1 12L9.7 9.7L12 1Z" />
    </svg>
  );
}

/**
 * Natural asymmetric stardust/ember dispersion flinging stars far out from behind a hovered card.
 */
export function CardStarBurst({ active, variant = 0 }: { active: boolean; variant?: number }) {
  const reduced = usePrefersReducedMotion();
  const canHover = useCanHover();
  if (reduced || !canHover) return null;

  const cluster = SPARK_CLUSTERS[Math.abs(variant) % SPARK_CLUSTERS.length];

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-visible">
      {cluster.map((s, idx) => (
        <motion.span
          key={idx}
          style={{
            left: s.left,
            top: s.top,
            color: s.color,
            width: s.size,
            height: s.size,
            filter: `drop-shadow(0 0 8px ${s.color}) drop-shadow(0 0 14px rgba(244,227,164,0.35))`,
          }}
          initial={false}
          animate={
            active
              ? {
                  x: [0, s.arcX, s.dx],
                  y: [0, s.arcY, s.dy],
                  scale: [0.3, 1.18, 0.85],
                  opacity: [0, 0.98, s.endOpacity],
                  rotate: [0, s.rot * 0.55, s.rot],
                }
              : {
                  x: 0,
                  y: 0,
                  scale: 0.2,
                  opacity: 0,
                  rotate: 0,
                }
          }
          transition={
            active
              ? {
                  duration: s.duration,
                  delay: s.delay,
                  ease: SPARK_EASE,
                }
              : {
                  duration: 0.36,
                  ease: ORGANIC_EASE,
                }
          }
          className="absolute -translate-x-1/2 -translate-y-1/2"
        >
          {s.kind === 'star' ? (
            <SparkStar className="h-full w-full" />
          ) : s.kind === 'diamond' ? (
            <span className="block h-full w-full rotate-45 rounded-[1.5px] bg-current" />
          ) : (
            <span className="block h-full w-full rounded-full bg-current" />
          )}
        </motion.span>
      ))}
    </div>
  );
}
