import { useState } from 'react';
import { Code2, RotateCcw, Search } from 'lucide-react';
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
  const [query, setQuery] = useState('');
  const { ref, visible } = useSectionReveal<HTMLElement>();

  const normalizedQuery = query.trim().toLowerCase();

  const visibleProjects = PROJECTS.filter((project) => {
    const matchesCategory = filter === 'all' || project.category === filter;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    return (
      project.name.toLowerCase().includes(normalizedQuery) ||
      project.summary.toLowerCase().includes(normalizedQuery) ||
      project.stack.some((tech) => tech.toLowerCase().includes(normalizedQuery))
    );
  });

  const handleReset = () => {
    setFilter('all');
    setQuery('');
  };

  return (
    <section
      id="repositories"
      ref={ref}
      data-visible={visible}
      className="section-reveal px-6 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 border-b border-[var(--border-line)] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-medium uppercase tracking-[0.04em] text-[var(--cobalt-ink)]">
              Selected Repositories
            </p>
            <h2 className="fluid-h2 mt-2 text-[var(--text-main)]">
              Six systems across Go, Python, and Laravel
            </h2>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <div>
              <label
                htmlFor="repo-search"
                className="block text-xs font-medium text-[var(--text-muted)]"
              >
                Search stack or project
              </label>
              <div className="relative mt-1.5">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
                  aria-hidden="true"
                />
                <input
                  id="repo-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Go, pgvector, MLflow..."
                  className="min-h-11 w-full rounded-md border border-[var(--border-strong)] bg-[var(--bg-card)] pl-9 pr-3 text-sm text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cobalt-accent)] sm:w-56"
                />
              </div>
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
                    className={`min-h-11 rounded-md px-3.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cobalt-accent)] focus-visible:ring-offset-2 ${
                      active
                        ? 'bg-[var(--cobalt-accent)] text-white'
                        : 'border border-[var(--border-strong)] bg-[var(--bg-card)] text-[var(--text-main)] hover:border-[var(--cobalt-accent)] hover:text-[var(--cobalt-ink)]'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {visibleProjects.length === 0 ? (
          <div
            role="status"
            aria-live="polite"
            className="mt-10 rounded-lg border border-[var(--border-line)] bg-[var(--bg-card)] p-8 text-left"
          >
            <h3 className="font-sans text-base font-medium text-[var(--text-main)]">
              No repositories match &ldquo;{query}&rdquo;
              {filter !== 'all' ? ` in ${filter}` : ''}.
            </h3>
            <p className="mt-1.5 text-sm text-[var(--text-muted)]">
              Try another technology keyword (such as Go, Laravel, Qdrant, or Redis) or reset the
              active filter.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-md bg-[var(--cobalt-accent)] px-4 text-xs font-medium text-white transition-colors duration-150 hover:bg-[var(--cobalt-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cobalt-accent)]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset filters</span>
            </button>
          </div>
        ) : (
          <div
            key={`${filter}-${normalizedQuery}`}
            className="panel-swap-in mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12"
          >
            {visibleProjects.map((project) => {
              const gridSpan =
                filter === 'all' && !normalizedQuery
                  ? `md:col-span-1 ${project.spanClass}`
                  : 'md:col-span-1 lg:col-span-6';

              return (
                <article
                  key={project.id}
                  className={`${gridSpan} group flex flex-col justify-between rounded-lg border border-[var(--border-line)] bg-[var(--bg-card)] p-6 transition-[border-color,box-shadow] duration-150 hover:border-[var(--cobalt-accent)] hover:shadow-md`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-medium text-[var(--cobalt-ink)]">
                        {project.categoryLabel}
                      </span>
                      <span className="rounded-sm border border-[var(--border-line)] bg-[var(--bg-page)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                        {project.repoFolder}
                      </span>
                    </div>

                    <h3 className="mt-3 text-xl text-[var(--text-main)] transition-colors duration-150 group-hover:text-[var(--cobalt-ink)]">
                      {project.name}
                    </h3>
                    <p className="mt-2.5 max-w-prose text-sm leading-relaxed text-[var(--text-muted)]">
                      {project.summary}
                    </p>

                    <p className="mt-3 text-xs leading-relaxed text-[var(--text-muted)]">
                      {project.problemSolved}
                    </p>
                  </div>

                  <div className="mt-6">
                    <ul className="flex flex-wrap gap-1.5" aria-label={`${project.name} tech stack`}>
                      {project.stack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-sm border border-[var(--border-line)] bg-[var(--bg-page)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-line)] pt-4">
                      <button
                        type="button"
                        onClick={() => onInspectProject(project)}
                        className="inline-flex min-h-11 items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-page)] px-3.5 text-xs font-medium text-[var(--text-main)] transition-colors duration-150 hover:border-[var(--cobalt-accent)] hover:bg-[var(--bg-tint)] hover:text-[var(--cobalt-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cobalt-accent)]"
                      >
                        <Code2 className="h-3.5 w-3.5 text-[var(--cobalt-ink)]" aria-hidden="true" />
                        <span>Inspect architecture</span>
                      </button>

                      <div className="flex items-center gap-4">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex min-h-11 items-center px-1 text-xs font-medium text-[var(--cobalt-ink)] underline underline-offset-4 hover:text-[var(--text-main)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cobalt-accent)] rounded-sm"
                          >
                            Live site
                          </a>
                        )}
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex min-h-11 items-center px-1 text-xs font-medium text-[var(--text-main)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--cobalt-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cobalt-accent)] rounded-sm"
                        >
                          GitHub
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
