import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ExternalLink, X } from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import { ORGANIC_EASE, WaveText } from './MotionPrimitives';
import { TechBadge } from './TechIcons';

interface ProjectDialogProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDialog({ project, onClose }: ProjectDialogProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 40);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus();
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-dialog-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: ORGANIC_EASE }}
            onClick={onClose}
            className="fixed inset-0 bg-[#02040a]/82 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.965 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.975 }}
            transition={{ duration: 0.3, ease: ORGANIC_EASE }}
            className="relative z-10 max-h-[92dvh] w-[min(46rem,100%)] overflow-y-auto rounded-lg border border-[var(--border-starlight)] bg-[#080f24]/96 p-4 text-[#f8fafc] shadow-[0_32px_80px_-20px_rgba(4,7,18,0.95)] sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-celestial)] pb-5">
              <div>
                <p className="text-xs text-[#f4e3a4]">
                  {project.categoryLabel} · {project.year}
                </p>
                <h2
                  id="project-dialog-title"
                  className="mt-1 text-2xl font-bold tracking-tight text-[#f8fafc] sm:text-3xl"
                >
                  <WaveText text={project.name} />
                </h2>
                <p className="mt-1 text-sm text-[#cbd5e1]">{project.role}</p>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="btn-l2r btn-l2r-subtle inline-flex min-h-10 min-w-10 items-center justify-center rounded-md"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              <div className="overflow-hidden rounded-md border border-[var(--border-celestial)] bg-[#050a18]">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  decoding="async"
                  className="max-h-[48vh] w-full object-contain"
                />
              </div>

              <div className="space-y-3">
                <p className="text-base leading-relaxed text-[#f8fafc]">{project.summary}</p>
                <p className="text-sm leading-relaxed text-[#cbd5e1]">{project.problemSolved}</p>
              </div>

              {project.architecturePoints.length > 0 && (
                <div>
                  <h3 className="text-xs font-medium uppercase tracking-wider text-[#94a3b8]">
                    Highlights
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#cbd5e1]">
                    {project.architecturePoints.map((point, idx) => (
                      <motion.li
                        key={point}
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.24,
                          delay: 0.06 + idx * 0.04,
                          ease: ORGANIC_EASE,
                        }}
                        className="flex items-start gap-2.5"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f4e3a4]"
                        />
                        <span>{point}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <h3 className="text-xs font-medium uppercase tracking-wider text-[#94a3b8]">
                  Built with
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <TechBadge key={tech} name={tech} variant="pill" />
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-celestial)] pt-5">
              <div className="flex flex-wrap items-center gap-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-l2r btn-l2r-gold inline-flex min-h-10 items-center gap-1.5 rounded-md px-5 text-xs font-semibold"
                  >
                    <span>View on GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-l2r btn-l2r-subtle inline-flex min-h-10 items-center gap-1.5 rounded-md px-5 text-xs font-medium"
                  >
                    <span>Visit live site</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="min-h-10 px-2 text-xs font-medium text-[#94a3b8] transition-colors hover:text-[#f4e3a4]"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
