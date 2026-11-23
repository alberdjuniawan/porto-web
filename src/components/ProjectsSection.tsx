import { useState } from 'react';
import { ArrowUpRight, Code2, ExternalLink } from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/projects';
import { useSectionReveal } from '../hooks/useMotion';

type FilterValue = 'all' | ProjectCategory;

const FILTER_OPTIONS: { value: FilterValue; label: string }[] = [
  { value: 'all', label: 'All (6)' },
  { value: 'systems', label: 'Systems & Go' },
  { value: 'ai', label: 'AI & MLOps' },
  { value: 'web', label: 'Web Platforms' },
];

interface ProjectsSectionProps {
  onInspectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onInspectProject }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<FilterValue>('all');
  const { ref, visible } = useSectionReveal<HTMLElement>();

  const visibleProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((project) => project.category === filter);

  return (
    <section
      id="repositories"
      ref={ref}
      data-visible={visible}
      className="section-reveal px-6 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 border-b border-slate-200 pb-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-medium uppercase tracking-[0.06em] text-[#1D4ED8]">
              Selected Repositories
            </p>
            <h2 className="fluid-h2 mt-2 text-zinc-950">
              Six systems across Go, Python, and Laravel
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter repositories by category"
            className="flex flex-wrap gap-2"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = filter === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(option.value)}
                  className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 ${
                    active
                      ? 'bg-[#1D4ED8] text-white'
                      : 'border border-slate-300 bg-white text-zinc-800 hover:border-[#1D4ED8]/50 hover:text-[#1D4ED8]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          key={filter}
          className="panel-swap-in mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12"
        >
          {visibleProjects.map((project) => {
            const gridSpan =
              filter === 'all' ? project.spanClass : 'lg:col-span-6';

            return (
              <article
                key={project.id}
                className={`${gridSpan} group relative flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-6 transition-[border-color,box-shadow] duration-150 hover:border-[#1D4ED8]/60 hover:shadow-md`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-medium text-[#1D4ED8]">
                      {project.categoryLabel}
                    </span>
                    <span className="rounded-sm border border-slate-200 bg-[#F8FAFC] px-2 py-0.5 font-mono text-[11px] text-slate-700">
                      {project.repoFolder}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl text-zinc-950 transition-colors duration-150 group-hover:text-[#1E3A8A]">
                    {project.name}
                  </h3>
                  <p className="mt-2.5 max-w-prose text-sm leading-relaxed text-slate-700">
                    {project.summary}
                  </p>

                  <p className="mt-3 border-l-2 border-[#BFDBFE] pl-3 text-xs leading-relaxed text-slate-600">
                    {project.problemSolved}
                  </p>
                </div>

                <div className="mt-6">
                  <ul className="flex flex-wrap gap-1.5" aria-label={`${project.name} tech stack`}>
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-sm border border-slate-200 bg-[#F8FAFC] px-2 py-0.5 font-mono text-[11px] text-slate-700"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                    <button
                      type="button"
                      onClick={() => onInspectProject(project)}
                      className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-zinc-900 transition-colors duration-150 hover:border-[#1D4ED8] hover:bg-[#EFF6FF] hover:text-[#1E3A8A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
                    >
                      <Code2 className="h-3.5 w-3.5 text-[#1D4ED8]" aria-hidden="true" />
                      <span>Inspect architecture</span>
                    </button>

                    <div className="flex items-center gap-4">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#1D4ED8] underline underline-offset-4 hover:text-[#1E3A8A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] rounded-sm"
                        >
                          <span>Live site</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-zinc-800 hover:text-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] rounded-sm"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
