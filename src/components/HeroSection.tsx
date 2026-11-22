import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, FolderGit2 } from 'lucide-react';
import { OWNER_PROFILE, PROJECTS, type ProjectItem } from '../data/projects';

interface HeroSectionProps {
  onInspectProject: (project: ProjectItem) => void;
}

export function HeroSection({ onInspectProject }: HeroSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(PROJECTS[0].id);
  const activeProject = PROJECTS.find((item) => item.id === selectedId) ?? PROJECTS[0];

  return (
    <section id="top" className="px-6 py-20 sm:py-28 lg:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.06em] text-[#3F6212]">
            {OWNER_PROFILE.locationNote}
          </p>

          <h1 className="fluid-h1 mt-4 text-zinc-950">
            Backend services, MLOps pipelines, and full-stack tools built to hold up in production.
          </h1>

          <p className="mt-6 max-w-prose text-base leading-relaxed text-zinc-700 sm:text-lg">
            I am {OWNER_PROFILE.displayName}, an engineer working across Go, Python, and Laravel. My
            recent repositories pair strict data and domain boundaries with Prometheus, Grafana, and
            automated quality gates so systems stay observable after deployment.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <a
              href="#repositories"
              className="inline-flex items-center gap-2 rounded-md bg-[#4D7C0F] px-5 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#3F6212] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] focus-visible:ring-offset-2"
            >
              <span>Explore 6 repositories</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={OWNER_PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-800 underline decoration-zinc-300 underline-offset-4 transition-colors duration-150 hover:text-[#3F6212] hover:decoration-[#3F6212] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] focus-visible:ring-offset-2 rounded-sm"
            >
              <span>github.com/{OWNER_PROFILE.handle}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <aside
          aria-label="Repository ledger switcher"
          className="rounded-lg border border-zinc-200 bg-white p-5 shadow-xs"
        >
          <div className="flex items-center justify-between border-b border-zinc-200 pb-3">
            <div className="flex items-center gap-2">
              <FolderGit2 className="h-4 w-4 text-[#3F6212]" aria-hidden="true" />
              <span className="font-mono text-xs font-medium text-zinc-700">
                ~/porto — workspace index
              </span>
            </div>
            <span className="font-mono text-xs text-zinc-600">{PROJECTS.length} repos</span>
          </div>

          <ul className="mt-3 divide-y divide-zinc-100" role="list">
            {PROJECTS.map((project) => {
              const isSelected = project.id === activeProject.id;
              return (
                <li key={project.id}>
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedId(project.id)}
                    className={`flex w-full items-center justify-between gap-3 rounded-md px-2.5 py-2.5 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] ${
                      isSelected ? 'bg-[#F4F7EE]' : 'hover:bg-zinc-50'
                    }`}
                  >
                    <span className="min-w-0">
                      <span className="block truncate font-mono text-xs font-medium text-zinc-950">
                        {project.repoFolder}/
                      </span>
                      <span className="block truncate text-xs text-zinc-600">
                        {project.categoryLabel}
                      </span>
                    </span>
                    <span
                      className={`shrink-0 rounded-sm px-2 py-0.5 font-mono text-[11px] font-medium ${
                        isSelected
                          ? 'bg-[#4D7C0F] text-white'
                          : 'border border-zinc-200 bg-zinc-50 text-zinc-700'
                      }`}
                    >
                      {project.stack[0]}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="mt-4 border-t border-zinc-200 pt-4">
            <p className="text-sm font-medium text-zinc-950">{activeProject.name}</p>
            <p className="mt-1 text-xs leading-relaxed text-zinc-700">
              {activeProject.summary}
            </p>
            <div className="mt-3 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => onInspectProject(activeProject)}
                className="text-xs font-medium text-[#3F6212] underline underline-offset-4 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] rounded-sm"
              >
                Inspect architecture
              </button>
              <a
                href={activeProject.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs text-zinc-700 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7C0F] rounded-sm"
              >
                <span>Source</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
