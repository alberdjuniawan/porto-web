import { useState } from 'react';
import { ArrowDownRight, FolderGit2, Pause, Play } from 'lucide-react';
import { OWNER_PROFILE, PROJECTS, type ProjectItem } from '../data/projects';

interface HeroSectionProps {
  onInspectProject: (project: ProjectItem) => void;
}

export function HeroSection({ onInspectProject }: HeroSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(PROJECTS[0].id);
  const [tracePaused, setTracePaused] = useState(false);
  const activeProject = PROJECTS.find((item) => item.id === selectedId) ?? PROJECTS[0];

  return (
    <section id="top" className="px-6 py-12 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-start">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.04em] text-[var(--cobalt-ink)]">
            {OWNER_PROFILE.locationNote}
          </p>

          <h1 className="fluid-h1 mt-4 text-[var(--text-main)]">
            <span className="hero-line-reveal">Backend systems,</span>
            <span className="hero-line-reveal hero-line-reveal-delay-1">
              LLM &amp; MLOps pipelines,
            </span>
            <span className="hero-line-reveal hero-line-reveal-delay-2">
              built for production telemetry.
            </span>
          </h1>

          <p className="mt-6 max-w-prose text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
            I am <strong className="font-medium text-[var(--text-main)]">{OWNER_PROFILE.displayName}</strong>,
            an Informatics Engineering undergraduate at Universitas Brawijaya (GPA 3.93). I work on
            LLM pipelines at AITF (KOMDIGI x UB), lead Cloud Infra Ops at BCC, and teach Computer
            Networks, DSA, and Databases while shipping Go, Python, and Laravel systems.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#repositories"
              className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[var(--cobalt-accent)] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[var(--cobalt-hover)] active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cobalt-accent)] focus-visible:ring-offset-2"
            >
              <span>Inspect 6 repositories</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={OWNER_PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center rounded-sm px-2 text-sm font-medium text-[var(--text-main)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors duration-150 hover:text-[var(--cobalt-ink)] hover:decoration-[var(--cobalt-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cobalt-accent)]"
            >
              GitHub profile
            </a>

            <a
              href={OWNER_PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center rounded-sm px-2 text-sm font-medium text-[var(--text-main)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors duration-150 hover:text-[var(--cobalt-ink)] hover:decoration-[var(--cobalt-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cobalt-accent)]"
            >
              LinkedIn profile
            </a>
          </div>
        </div>

        <aside
          aria-label="Interactive architecture topology and repository switcher"
          className="topology-card rounded-lg border border-[var(--border-line)] bg-[var(--bg-card)] p-5 shadow-xs"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-line)] pb-3">
            <div className="flex items-center gap-2">
              <FolderGit2 className="h-4 w-4 text-[var(--cobalt-ink)]" aria-hidden="true" />
              <span className="font-mono text-xs font-medium text-[var(--text-muted)]">
                ~/porto: live architecture trace
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setTracePaused((prev) => !prev)}
                aria-pressed={tracePaused}
                aria-label={tracePaused ? 'Resume pipeline signal animation' : 'Pause pipeline signal animation'}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-md border border-[var(--border-line)] bg-[var(--bg-page)] px-2.5 text-[11px] font-medium text-[var(--text-muted)] transition-colors duration-150 hover:border-[var(--cobalt-accent)] hover:text-[var(--cobalt-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cobalt-accent)]"
              >
                {tracePaused ? (
                  <>
                    <Play className="h-3 w-3" aria-hidden="true" />
                    <span>Play trace</span>
                  </>
                ) : (
                  <>
                    <Pause className="h-3 w-3" aria-hidden="true" />
                    <span>Pause trace</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Custom Cobalt 4-stage pipeline topology SVG */}
          <div className="mt-4 rounded-md border border-[var(--border-tint)] bg-[var(--bg-tint)] p-3.5">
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
                stroke="var(--border-tint)"
                strokeWidth="2"
              />
              <line
                x1="52"
                y1="18"
                x2="368"
                y2="18"
                stroke="var(--cobalt-accent)"
                strokeWidth="2"
                strokeLinecap="round"
                data-paused={tracePaused ? 'true' : 'false'}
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
                      fill="var(--cobalt-diagram-node)"
                      stroke="var(--cobalt-accent)"
                      strokeWidth="2.5"
                    />
                    <circle cx={x} cy="18" r="2.5" fill="var(--cobalt-accent)" />
                    <text
                      x={x}
                      y="44"
                      textAnchor="middle"
                      fill="var(--cobalt-ink)"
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

          <ul className="mt-3 divide-y divide-[var(--border-line)]" role="list">
            {PROJECTS.map((project) => {
              const isSelected = project.id === activeProject.id;
              return (
                <li key={project.id}>
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedId(project.id)}
                    className={`flex min-h-11 w-full items-center justify-between gap-3 rounded-md px-2.5 py-2 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cobalt-accent)] ${
                      isSelected
                        ? 'bg-[var(--bg-tint)] ring-1 ring-[var(--border-tint)]'
                        : 'hover:bg-[var(--bg-subtle)]'
                    }`}
                  >
                    <span className="min-w-0">
                      <span className="block truncate font-mono text-xs font-medium text-[var(--text-main)]">
                        {project.repoFolder}/
                      </span>
                      <span className="block truncate text-xs text-[var(--text-muted)]">
                        {project.categoryLabel}
                      </span>
                    </span>
                    <span
                      className={`shrink-0 rounded-sm px-2 py-0.5 font-mono text-[11px] font-medium transition-colors duration-150 ${
                        isSelected
                          ? 'bg-[var(--cobalt-accent)] text-white'
                          : 'border border-[var(--border-line)] bg-[var(--bg-page)] text-[var(--text-muted)]'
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
            className="panel-swap-in mt-4 border-t border-[var(--border-line)] pt-4"
          >
            <p className="text-sm font-medium text-[var(--text-main)]">{activeProject.name}</p>
            <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
              {activeProject.summary}
            </p>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => onInspectProject(activeProject)}
                className="inline-flex min-h-11 items-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-page)] px-3.5 text-xs font-medium text-[var(--text-main)] transition-colors duration-150 hover:border-[var(--cobalt-accent)] hover:text-[var(--cobalt-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cobalt-accent)]"
              >
                Inspect architecture
              </button>
              <a
                href={activeProject.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center px-2 font-mono text-xs text-[var(--text-muted)] underline underline-offset-4 hover:text-[var(--cobalt-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cobalt-accent)] rounded-sm"
              >
                Open repository
              </a>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
