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
      className="m-auto w-[min(42rem,calc(100%-2rem))] rounded-xl border border-slate-200 bg-white p-0 text-zinc-950 shadow-xl"
    >
      {project && (
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
            <div>
              <p className="font-mono text-xs text-[#1D4ED8]">
                {project.categoryLabel} · {project.repoFolder}
              </p>
              <h2 id="project-dialog-title" className="mt-1.5 text-2xl text-zinc-950">
                {project.name}
              </h2>
              <p className="mt-1 text-xs text-slate-600">{project.role}</p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="rounded-md border border-slate-200 bg-slate-50 p-2 text-slate-700 transition-colors duration-150 hover:bg-slate-100 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-5 space-y-5">
            <div>
              <h3 className="font-sans text-xs font-medium uppercase tracking-[0.05em] text-slate-600">
                Pipeline Flow
              </h3>
              <div className="mt-2 flex flex-wrap items-center gap-2 rounded-md border border-[#BFDBFE] bg-[#EFF6FF]/60 px-3 py-2.5 font-mono text-xs text-[#1E3A8A]">
                {project.topologyStages.map((stage, idx) => (
                  <span key={stage} className="inline-flex items-center gap-2">
                    <span>{stage}</span>
                    {idx < project.topologyStages.length - 1 && (
                      <span aria-hidden="true" className="text-[#1D4ED8]">
                        -&gt;
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-sans text-xs font-medium uppercase tracking-[0.05em] text-slate-600">
                System Summary
              </h3>
              <p className="mt-1.5 max-w-prose text-sm leading-relaxed text-zinc-800">
                {project.summary}
              </p>
              <p className="mt-2 max-w-prose text-sm leading-relaxed text-slate-700">
                {project.problemSolved}
              </p>
            </div>

            <div>
              <h3 className="font-sans text-xs font-medium uppercase tracking-[0.05em] text-slate-600">
                Architecture Notes
              </h3>
              <ul className="mt-2 space-y-2 text-sm leading-relaxed text-slate-700">
                {project.architecturePoints.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1D4ED8]"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-sans text-xs font-medium uppercase tracking-[0.05em] text-slate-600">
                Stack
              </h3>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-sm border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 font-mono text-xs text-zinc-800"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md bg-[#1D4ED8] px-4 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#1E40AF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
              >
                <span>Open on GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-zinc-900 transition-colors duration-150 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
                >
                  <span>Visit live site</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="text-xs font-medium text-slate-600 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] rounded-sm px-2 py-1"
            >
              Close (Esc)
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
