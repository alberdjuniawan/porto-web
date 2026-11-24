import { useEffect, useRef } from 'react';
import { ArrowUpRight, ExternalLink, X } from 'lucide-react';
import type { ProjectItem } from '../data/projects';

interface ProjectDialogProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDialog({ project, onClose }: ProjectDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project && !dialog.open) {
      dialog.showModal();
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          onClose();
        }
      }}
      aria-labelledby="project-dialog-title"
      className="m-auto w-[min(42rem,calc(100%-2rem))] rounded-xl border border-[var(--border-line)] bg-[var(--bg-card)] p-0 text-[var(--text-main)] shadow-xl"
    >
      {project && (
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4 border-b border-[var(--border-line)] pb-4">
            <div>
              <p className="font-mono text-xs text-[var(--cobalt-ink)]">
                {project.categoryLabel} · {project.repoFolder}
              </p>
              <h2 id="project-dialog-title" className="mt-1.5 text-2xl text-[var(--text-main)]">
                {project.name}
              </h2>
              <p className="mt-1 text-xs text-[var(--text-muted)]">{project.role}</p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-[var(--border-line)] bg-[var(--bg-page)] text-[var(--text-muted)] transition-colors duration-150 hover:bg-[var(--bg-subtle)] hover:text-[var(--text-main)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cobalt-accent)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-5 space-y-5">
            <div>
              <h3 className="font-sans text-xs font-medium uppercase tracking-[0.04em] text-[var(--text-muted)]">
                Pipeline Flow
              </h3>
              <div className="mt-2 flex flex-wrap items-center gap-2 rounded-md border border-[var(--border-tint)] bg-[var(--bg-tint)] px-3 py-2.5 font-mono text-xs text-[var(--cobalt-ink)]">
                {project.topologyStages.map((stage, idx) => (
                  <span key={stage} className="inline-flex items-center gap-2">
                    <span>{stage}</span>
                    {idx < project.topologyStages.length - 1 && (
                      <span aria-hidden="true">-&gt;</span>
                    )}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-sans text-xs font-medium uppercase tracking-[0.04em] text-[var(--text-muted)]">
                System Summary
              </h3>
              <p className="mt-1.5 max-w-prose text-sm leading-relaxed text-[var(--text-main)]">
                {project.summary}
              </p>
              <p className="mt-2 max-w-prose text-sm leading-relaxed text-[var(--text-muted)]">
                {project.problemSolved}
              </p>
            </div>

            <div>
              <h3 className="font-sans text-xs font-medium uppercase tracking-[0.04em] text-[var(--text-muted)]">
                Architecture Notes
              </h3>
              <ul className="mt-2 space-y-2 text-sm leading-relaxed text-[var(--text-muted)]">
                {project.architecturePoints.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--cobalt-accent)]"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-sans text-xs font-medium uppercase tracking-[0.04em] text-[var(--text-muted)]">
                Stack
              </h3>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-sm border border-[var(--border-line)] bg-[var(--bg-page)] px-2.5 py-1 font-mono text-xs text-[var(--text-main)]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-line)] pt-5">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-md bg-[var(--cobalt-accent)] px-4 text-xs font-medium text-white transition-colors duration-150 hover:bg-[var(--cobalt-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cobalt-accent)] focus-visible:ring-offset-2"
              >
                <span>Open on GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-page)] px-4 text-xs font-medium text-[var(--text-main)] transition-colors duration-150 hover:bg-[var(--bg-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cobalt-accent)]"
                >
                  <span>Visit live site</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="min-h-11 rounded-sm px-3 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-main)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cobalt-accent)]"
            >
              Close (Esc)
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
