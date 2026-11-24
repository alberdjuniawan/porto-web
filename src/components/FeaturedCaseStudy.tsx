import { useState } from 'react';
import { CheckCircle2, Layers } from 'lucide-react';
import { DENGUE_BENCHMARK, PROJECTS, type ProjectItem } from '../data/projects';
import { useSectionReveal } from '../hooks/useMotion';

type MetricFocus = 'testR2' | 'testMae' | 'valRmse';

const METRIC_OPTIONS: { value: MetricFocus; label: string }[] = [
  { value: 'testR2', label: 'Test R2' },
  { value: 'testMae', label: 'Test MAE' },
  { value: 'valRmse', label: 'Val RMSE' },
];

interface FeaturedCaseStudyProps {
  onInspectProject: (project: ProjectItem) => void;
}

export function FeaturedCaseStudy({ onInspectProject }: FeaturedCaseStudyProps) {
  const dengueProject = PROJECTS[0];
  const [metricFocus, setMetricFocus] = useState<MetricFocus>('testR2');
  const { ref, visible } = useSectionReveal<HTMLElement>();

  const sortedRows = [...DENGUE_BENCHMARK].sort((a, b) => {
    if (metricFocus === 'testR2') return b.testR2 - a.testR2;
    if (metricFocus === 'testMae') return a.testMae - b.testMae;
    return a.valRmse - b.valRmse;
  });

  return (
    <section
      id="case-study"
      ref={ref}
      data-visible={visible}
      className="section-reveal border-y border-[var(--border-line)] bg-[var(--bg-tint)] px-6 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.04em] text-[var(--cobalt-ink)]">
              Featured Architecture · 01
            </p>
            <h2 className="fluid-h2 mt-3 text-[var(--text-main)]">
              Indonesia Dengue MLOps across 38 provinces
            </h2>
            <p className="mt-4 max-w-prose text-base leading-relaxed text-[var(--text-muted)]">
              Weekly outbreak forecasting built from Ministry of Health SKDR surveillance bulletins,
              Copernicus ERA5-Land climate reanalysis, and BPS population census figures. Data
              ingestion, training sweeps, SLA gating, and multi-replica serving are versioned end to
              end.
            </p>

            <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-[var(--border-tint)] pt-5 sm:grid-cols-3">
              <div>
                <dt className="text-xs text-[var(--text-muted)]">Province coverage</dt>
                <dd className="mt-1 font-mono text-lg font-medium text-[var(--text-main)] tabular-nums">38</dd>
              </div>
              <div>
                <dt className="text-xs text-[var(--text-muted)]">Weekly split rows</dt>
                <dd className="mt-1 font-mono text-lg font-medium text-[var(--text-main)] tabular-nums">4,218</dd>
              </div>
              <div>
                <dt className="text-xs text-[var(--text-muted)]">Champion Test R2</dt>
                <dd className="mt-1 font-mono text-lg font-medium text-[var(--cobalt-ink)] tabular-nums">0.9658</dd>
              </div>
            </dl>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onInspectProject(dengueProject)}
                className="inline-flex min-h-11 items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 py-2 text-sm font-medium text-[var(--text-main)] transition-colors duration-150 hover:border-[var(--cobalt-accent)] hover:text-[var(--cobalt-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cobalt-accent)] focus-visible:ring-offset-2"
              >
                <Layers className="h-4 w-4 text-[var(--cobalt-ink)]" aria-hidden="true" />
                <span>Read pipeline breakdown</span>
              </button>

              <a
                href={dengueProject.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center px-2 text-sm font-medium text-[var(--cobalt-ink)] underline underline-offset-4 hover:text-[var(--text-main)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cobalt-accent)] rounded-sm"
              >
                View repository
              </a>
            </div>
          </div>

          <div className="rounded-lg border border-[var(--border-line)] bg-[var(--bg-card)] p-5 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-line)] pb-4">
              <div>
                <h3 className="font-sans text-sm font-medium text-[var(--text-main)]">
                  Chronological Holdout Benchmark
                </h3>
                <p className="text-xs text-[var(--text-muted)]">
                  Train: 1,824 · Val: 988 · Holdout Test: 1,406 rows
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-sm border border-[var(--border-tint)] bg-[var(--bg-tint)] px-2.5 py-1 text-xs font-medium text-[var(--cobalt-ink)]">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>SLA Gate Passed</span>
              </span>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs text-[var(--text-muted)]">Rank runs by:</span>
              <div role="group" aria-label="Sort benchmark runs by metric" className="flex flex-wrap gap-1.5">
                {METRIC_OPTIONS.map((opt) => {
                  const active = metricFocus === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setMetricFocus(opt.value)}
                      className={`min-h-11 rounded-md px-3 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cobalt-accent)] sm:min-h-9 ${
                        active
                          ? 'bg-[var(--cobalt-accent)] text-white'
                          : 'border border-[var(--border-line)] bg-[var(--bg-page)] text-[var(--text-muted)] hover:text-[var(--text-main)]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-3 overflow-x-auto">
              <table className="w-full min-w-[460px] text-left text-xs">
                <thead>
                  <tr className="border-b border-[var(--border-line)] text-[var(--text-muted)]">
                    <th scope="col" className="py-2.5 pr-3 font-medium">
                      MLflow Run
                    </th>
                    <th scope="col" className="py-2.5 px-2 text-right font-medium">
                      Val RMSE
                    </th>
                    <th scope="col" className="py-2.5 px-2 text-right font-medium">
                      Val R2
                    </th>
                    <th scope="col" className="py-2.5 px-2 text-right font-medium">
                      Test MAE
                    </th>
                    <th scope="col" className="py-2.5 pl-2 text-right font-medium">
                      Test R2
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-line)]">
                  {sortedRows.map((row) => (
                    <tr
                      key={row.runName}
                      className={row.isChampion ? 'bg-[var(--bg-tint)]' : 'bg-transparent'}
                    >
                      <td className="py-2.5 pr-3 font-mono text-[var(--text-main)]">
                        <span>{row.runName}</span>
                        {row.isChampion && (
                          <span className="ml-2 inline-block rounded-sm bg-[var(--cobalt-accent)] px-1.5 py-0.5 font-sans text-[10px] font-medium text-white">
                            Champion
                          </span>
                        )}
                      </td>
                      <td
                        className={`py-2.5 px-2 text-right font-mono tabular-nums ${
                          metricFocus === 'valRmse'
                            ? 'font-medium text-[var(--cobalt-ink)]'
                            : 'text-[var(--text-muted)]'
                        }`}
                      >
                        {row.valRmse.toFixed(2)}
                      </td>
                      <td className="py-2.5 px-2 text-right font-mono text-[var(--text-muted)] tabular-nums">
                        {row.valR2.toFixed(4)}
                      </td>
                      <td
                        className={`py-2.5 px-2 text-right font-mono tabular-nums ${
                          metricFocus === 'testMae'
                            ? 'font-medium text-[var(--cobalt-ink)]'
                            : 'text-[var(--text-main)]'
                        }`}
                      >
                        {row.testMae.toFixed(2)}
                      </td>
                      <td
                        className={`py-2.5 pl-2 text-right font-mono tabular-nums ${
                          metricFocus === 'testR2'
                            ? 'font-medium text-[var(--cobalt-ink)]'
                            : 'text-[var(--text-main)]'
                        }`}
                      >
                        {row.testR2.toFixed(4)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Animated SLA margin indicators */}
            <div className="mt-4 grid gap-3 border-t border-[var(--border-line)] pt-4 sm:grid-cols-2">
              <div>
                <div className="flex justify-between text-[11px] text-[var(--text-muted)]">
                  <span>Champion Test R2 (floor 0.80)</span>
                  <span className="font-mono font-medium text-[var(--cobalt-ink)] tabular-nums">
                    0.9658
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                  <div
                    className="h-full origin-left rounded-full bg-[var(--cobalt-accent)] transition-transform duration-300 ease-out"
                    style={{ transform: visible ? 'scaleX(0.9658)' : 'scaleX(0)' }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[11px] text-[var(--text-muted)]">
                  <span>Holdout MAE (limit 25.0)</span>
                  <span className="font-mono font-medium text-[var(--cobalt-ink)] tabular-nums">
                    13.67 cases
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                  <div
                    className="h-full origin-left rounded-full bg-[var(--cobalt-accent)] transition-transform duration-300 ease-out"
                    style={{ transform: visible ? 'scaleX(0.5468)' : 'scaleX(0)' }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
