import { ArrowUpRight, CheckCircle2, Layers } from 'lucide-react';
import { DENGUE_BENCHMARK, PROJECTS, type ProjectItem } from '../data/projects';
import { useSectionReveal } from '../hooks/useMotion';

interface FeaturedCaseStudyProps {
  onInspectProject: (project: ProjectItem) => void;
}

export function FeaturedCaseStudy({ onInspectProject }: FeaturedCaseStudyProps) {
  const dengueProject = PROJECTS[0];
  const { ref, visible } = useSectionReveal<HTMLElement>();

  return (
    <section
      id="case-study"
      ref={ref}
      data-visible={visible}
      className="section-reveal border-y border-slate-200 bg-[#EFF6FF]/45 px-6 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.06em] text-[#1D4ED8]">
              Featured Architecture · 01
            </p>
            <h2 className="fluid-h2 mt-3 text-zinc-950">
              Indonesia Dengue MLOps across 38 provinces
            </h2>
            <p className="mt-4 max-w-prose text-base leading-relaxed text-slate-700">
              Weekly outbreak forecasting built from Ministry of Health SKDR surveillance bulletins,
              Copernicus ERA5-Land climate reanalysis, and BPS population census figures. Data
              ingestion, training sweeps, SLA gating, and multi-replica serving are versioned end to
              end.
            </p>

            <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-200 pt-5 sm:grid-cols-3">
              <div>
                <dt className="text-xs text-slate-600">Province coverage</dt>
                <dd className="mt-1 font-mono text-lg font-medium text-zinc-950 tabular-nums">38</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-600">Weekly split rows</dt>
                <dd className="mt-1 font-mono text-lg font-medium text-zinc-950 tabular-nums">4,218</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-600">Champion Test R2</dt>
                <dd className="mt-1 font-mono text-lg font-medium text-[#1D4ED8] tabular-nums">0.9658</dd>
              </div>
            </dl>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onInspectProject(dengueProject)}
                className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-zinc-900 transition-colors duration-150 hover:border-[#1D4ED8] hover:text-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
              >
                <Layers className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
                <span>Read pipeline breakdown</span>
              </button>

              <a
                href={dengueProject.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1D4ED8] underline underline-offset-4 hover:text-[#1E3A8A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] rounded-sm"
              >
                <span>View repository</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200">
              <div>
                <h3 className="font-sans text-sm font-medium text-zinc-950">
                  Chronological Holdout Benchmark
                </h3>
                <p className="text-xs text-slate-600">
                  Train: 1,824 · Val: 988 · Holdout Test: 1,406 rows
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-sm border border-[#BFDBFE] bg-[#EFF6FF] px-2.5 py-1 text-xs font-medium text-[#1E3A8A]">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#1D4ED8]" aria-hidden="true" />
                <span>SLA Gate Passed</span>
              </span>
            </div>

            <div className="mt-3 overflow-x-auto">
              <table className="w-full min-w-[460px] text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-600">
                    <th scope="col" className="py-2.5 pr-3 font-medium">
                      MLflow Run
                    </th>
                    <th scope="col" className="py-2.5 px-2 font-medium text-right">
                      Val MAE
                    </th>
                    <th scope="col" className="py-2.5 px-2 font-medium text-right">
                      Val R2
                    </th>
                    <th scope="col" className="py-2.5 px-2 font-medium text-right">
                      Test MAE
                    </th>
                    <th scope="col" className="py-2.5 pl-2 font-medium text-right">
                      Test R2
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {DENGUE_BENCHMARK.map((row) => (
                    <tr
                      key={row.runName}
                      className={row.isChampion ? 'bg-[#EFF6FF]' : 'bg-transparent'}
                    >
                      <td className="py-2.5 pr-3 font-mono text-zinc-900">
                        <span>{row.runName}</span>
                        {row.isChampion && (
                          <span className="ml-2 inline-block rounded-sm bg-[#1D4ED8] px-1.5 py-0.5 font-sans text-[10px] font-medium text-white">
                            Champion
                          </span>
                        )}
                      </td>
                      <td className="py-2.5 px-2 text-right font-mono text-slate-700 tabular-nums">
                        {row.valMae}
                      </td>
                      <td className="py-2.5 px-2 text-right font-mono text-slate-700 tabular-nums">
                        {row.valR2}
                      </td>
                      <td className="py-2.5 px-2 text-right font-mono font-medium text-zinc-950 tabular-nums">
                        {row.testMae}
                      </td>
                      <td className="py-2.5 pl-2 text-right font-mono font-medium text-zinc-950 tabular-nums">
                        {row.testR2}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-4 text-xs text-slate-600">
              Quality gate thresholds enforced prior to MLflow @champion promotion: R2 &gt;= 0.80
              and MAE &lt;= 25.0 cases.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
