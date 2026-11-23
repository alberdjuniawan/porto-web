import { CAPABILITIES } from '../data/projects';
import { useSectionReveal } from '../hooks/useMotion';

export function CapabilitiesSection() {
  const { ref, visible } = useSectionReveal<HTMLElement>();

  return (
    <section
      id="capabilities"
      ref={ref}
      data-visible={visible}
      className="section-reveal border-t border-slate-200 bg-[#F1F5F9] px-6 py-20 sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <div className="lg:sticky lg:top-24">
          <p className="text-xs font-medium uppercase tracking-[0.06em] text-[#1D4ED8]">
            Engineering Scope
          </p>
          <h2 className="fluid-h2 mt-2 text-zinc-950">
            How these repositories are structured
          </h2>
          <p className="mt-4 max-w-prose text-base leading-relaxed text-slate-700">
            Across Go microservices, Python LLM and forecasting pipelines, Laravel backends, and
            university networking labs, the focus stays consistent: explicit domain boundaries,
            reproducible containers, and measurable runtime telemetry.
          </p>
        </div>

        <ul className="divide-y divide-slate-300 border-y border-slate-300" role="list">
          {CAPABILITIES.map((cap, index) => (
            <li key={cap.id} className="py-6 first:pt-2 last:pb-2">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-sans text-lg font-medium text-zinc-950">
                  <span className="mr-3 font-mono text-xs text-[#1D4ED8]">
                    0{index + 1}
                  </span>
                  {cap.title}
                </h3>
                <span className="font-mono text-xs text-slate-600">{cap.appliedIn}</span>
              </div>

              <p className="mt-2 max-w-prose text-sm leading-relaxed text-slate-700">
                {cap.description}
              </p>

              <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={`${cap.title} tools`}>
                {cap.tools.map((tool) => (
                  <li
                    key={tool}
                    className="rounded-sm border border-slate-300 bg-white px-2.5 py-0.5 font-mono text-[11px] text-zinc-800"
                  >
                    {tool}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
