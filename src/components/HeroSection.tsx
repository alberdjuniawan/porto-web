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
    <section id="top" className="px-6 py-16 sm:py-24 lg:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.06em] text-[#1D4ED8]">
            {OWNER_PROFILE.locationNote}
          </p>

          <h1 className="fluid-h1 mt-4 text-zinc-950">
            <span className="hero-line-clip">
              <span className="hero-line-reveal">Backend systems,</span>
            </span>
            <span className="hero-line-clip">
              <span className="hero-line-reveal hero-line-reveal-delay-1">
                LLM &amp; MLOps pipelines,
              </span>
            </span>
            <span className="hero-line-clip">
              <span className="hero-line-reveal hero-line-reveal-delay-2">
                built for production telemetry.
              </span>
            </span>
          </h1>

          <p className="mt-6 max-w-prose text-base leading-relaxed text-slate-700 sm:text-lg">
            I am <strong className="font-medium text-zinc-950">{OWNER_PROFILE.displayName}</strong>,
            an Informatics Engineering undergraduate at Universitas Brawijaya (GPA 3.93). I work on
            LLM pipelines at AITF (KOMDIGI × UB), lead Cloud Infra Ops at BCC, and teach Computer
            Networks, DSA, and Databases while shipping Go, Python, and Laravel systems.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <a
              href="#repositories"
              className="inline-flex items-center gap-2 rounded-md bg-[#1D4ED8] px-5 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1E40AF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
            >
              <span>Explore 6 repositories</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={OWNER_PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-900 underline decoration-slate-300 underline-offset-4 transition-colors duration-150 hover:text-[#1D4ED8] hover:decoration-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 rounded-sm"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={OWNER_PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-900 underline decoration-slate-300 underline-offset-4 transition-colors duration-150 hover:text-[#1D4ED8] hover:decoration-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 rounded-sm"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <aside
          aria-label="Interactive architecture topology and repository switcher"
          className="topology-card rounded-lg border border-slate-200 bg-white p-5 shadow-xs"
        >
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <div className="flex items-center gap-2">
              <FolderGit2 className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
              <span className="font-mono text-xs font-medium text-slate-700">
                ~/porto — live architecture trace
              </span>
            </div>
            <span className="rounded-sm bg-[#EFF6FF] px-2 py-0.5 font-mono text-[11px] font-medium text-[#1E3A8A]">
              {activeProject.repoFolder}
            </span>
          </div>

          {/* Custom Cobalt 4-stage pipeline topology SVG */}
          <div className="mt-4 rounded-md border border-[#BFDBFE] bg-[#EFF6FF]/60 p-3.5">
            <svg
              viewBox="0 0 420 56"
              className="h-auto w-full"
              role="img"
              aria-label={`Pipeline flow for ${activeProject.name}: ${activeProject.topologyStages.join(' to ')}`}
            >
              <line
                x1="52"
                y1="18"
                x2="368"
                y2="18"
                stroke="#BFDBFE"
                strokeWidth="2"
              />
              <line
                x1="52"
                y1="18"
                x2="368"
                y2="18"
                stroke="#1D4ED8"
                strokeWidth="2"
                strokeLinecap="round"
                className="cobalt-packet-trace"
              />
              {activeProject.topologyStages.map((stage, idx) => {
                const x = 52 + idx * 105;
                return (
                  <g key={stage}>
                    <circle
                      cx={x}
                      cy="18"
                      r="7"
                      fill="#FFFFFF"
                      stroke="#1D4ED8"
                      strokeWidth="2.5"
                    />
                    <circle cx={x} cy="18" r="2.5" fill="#1D4ED8" />
                    <text
                      x={x}
                      y="44"
                      textAnchor="middle"
                      fill="#1E3A8A"
                      fontSize="10"
                      fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                      fontWeight="500"
                    >
                      {stage}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <ul className="mt-3 divide-y divide-slate-100" role="list">
            {PROJECTS.map((project) => {
              const isSelected = project.id === activeProject.id;
              return (
                <li key={project.id}>
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedId(project.id)}
                    className={`flex w-full items-center justify-between gap-3 rounded-md border-l-2 px-2.5 py-2.5 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                      isSelected
                        ? 'border-l-[#1D4ED8] bg-[#EFF6FF]'
                        : 'border-l-transparent hover:bg-slate-50'
                    }`}
                  >
                    <span className="min-w-0">
                      <span className="block truncate font-mono text-xs font-medium text-zinc-950">
                        {project.repoFolder}/
                      </span>
                      <span className="block truncate text-xs text-slate-600">
                        {project.categoryLabel}
                      </span>
                    </span>
                    <span
                      className={`shrink-0 rounded-sm px-2 py-0.5 font-mono text-[11px] font-medium transition-colors duration-150 ${
                        isSelected
                          ? 'bg-[#1D4ED8] text-white'
                          : 'border border-slate-200 bg-slate-50 text-slate-700'
                      }`}
                    >
                      {project.stack[0]}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div
            key={activeProject.id}
            className="panel-swap-in mt-4 border-t border-slate-200 pt-4"
          >
            <p className="text-sm font-medium text-zinc-950">{activeProject.name}</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-700">
              {activeProject.summary}
            </p>
            <div className="mt-3 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => onInspectProject(activeProject)}
                className="text-xs font-medium text-[#1D4ED8] underline underline-offset-4 hover:text-[#1E3A8A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] rounded-sm"
              >
                Inspect architecture
              </button>
              <a
                href={activeProject.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs text-slate-700 hover:text-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] rounded-sm"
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
