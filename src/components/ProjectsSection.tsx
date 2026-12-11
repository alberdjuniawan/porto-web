import { useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react';
import { ArrowUpRight, LayoutGrid, List } from 'lucide-react';
import type { ProjectCategory, ProjectItem } from '../data/projects';
import { handleSpotlightMove, useCanHover, usePrefersReducedMotion } from '../hooks/useMotion';
import {
  CardStarBurst,
  ConstellationDivider,
  EditorialReveal,
  ORGANIC_EASE,
  VIEWPORT_CONFIG,
  WaveText,
} from './MotionPrimitives';
import { TechBadge } from './TechIcons';

type FilterValue = 'all' | ProjectCategory;
type ViewMode = 'grid' | 'index';

const FILTER_OPTIONS: { value: FilterValue; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'systems', label: 'Systems' },
  { value: 'ai', label: 'AI & Data' },
  { value: 'web', label: 'Web' },
];

interface ProjectsSectionProps {
  projects: ProjectItem[];
  onInspectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ projects, onInspectProject }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<FilterValue>('all');
  const [hasFiltered, setHasFiltered] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);
  const [hoveredIndexProject, setHoveredIndexProject] = useState<ProjectItem | null>(null);
  const reduced = usePrefersReducedMotion();
  const canHover = useCanHover();

  const handleFilterChange = (nextFilter: FilterValue) => {
    setHasFiltered(true);
    setHoveredCardId(null);
    setHoveredIndexProject(null);
    setFilter(nextFilter);
  };

  const listRef = useRef<HTMLDivElement>(null);
  const cursorX = useMotionValue(-200);
  const cursorY = useMotionValue(-200);
  const smoothX = useSpring(cursorX, { stiffness: 190, damping: 24 });
  const smoothY = useSpring(cursorY, { stiffness: 190, damping: 24 });

  const handleIndexMouseEnter = (project: ProjectItem, e: React.PointerEvent<HTMLButtonElement>) => {
    if (!reduced && listRef.current && hoveredIndexProject === null) {
      const rect = listRef.current.getBoundingClientRect();
      cursorX.jump(e.clientX - rect.left);
      cursorY.jump(e.clientY - rect.top);
    }
    setHoveredIndexProject(project);
  };

  const visibleProjects = projects.filter(
    (project) => filter === 'all' || project.category === filter,
  );

  return (
    <section
      id="work"
      className="relative scroll-mt-20 bg-gradient-to-b from-transparent via-[#050a18]/44 to-[#050a18]/64 px-4 py-14 sm:scroll-mt-24 sm:px-6 sm:py-24 lg:px-10"
    >
      <div className="section-container">
        <EditorialReveal className="flex flex-col gap-5 pb-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="fluid-h2 font-bold text-[#f8fafc] drop-shadow-[0_3px_16px_rgba(4,7,18,0.85)]">
              <WaveText text="Selected Work" />
            </h2>
            <p className="mt-2 text-sm text-[#e2e8f0] drop-shadow-[0_2px_10px_rgba(4,7,18,0.85)] sm:text-base">
              Experiments, production backends, and AI pipelines I have built.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end sm:gap-6">
            <div role="group" aria-label="Filter projects by category" className="flex flex-wrap items-center gap-3.5 sm:gap-6">
              {FILTER_OPTIONS.map((option) => {
                const active = filter === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleFilterChange(option.value)}
                    className={`relative min-h-9 pb-1.5 text-sm font-medium transition-colors ${
                      active ? 'text-[#f4e3a4]' : 'text-[#94a3b8] hover:text-[#f8fafc]'
                    }`}
                  >
                    <span>{option.label}</span>
                    {active && (
                      <motion.span
                        layoutId="work-filter-underline"
                        aria-hidden="true"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-[#f4e3a4] to-[#7eb3f7]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1 border-l border-[var(--border-celestial)] pl-4">
              <button
                type="button"
                aria-pressed={viewMode === 'grid'}
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
                className={`inline-flex h-8 w-8 items-center justify-center rounded-md transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-[#0e1a3d] text-[#f4e3a4]'
                    : 'text-[#94a3b8] hover:text-[#f8fafc]'
                }`}
              >
                <LayoutGrid className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-pressed={viewMode === 'index'}
                onClick={() => setViewMode('index')}
                aria-label="List view"
                className={`inline-flex h-8 w-8 items-center justify-center rounded-md transition-colors ${
                  viewMode === 'index'
                    ? 'bg-[#0e1a3d] text-[#f4e3a4]'
                    : 'text-[#94a3b8] hover:text-[#f8fafc]'
                }`}
              >
                <List className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </EditorialReveal>

        <ConstellationDivider />

        <AnimatePresence mode="wait">
          {viewMode === 'index' ? (
            <motion.div
              key="index-view"
              ref={listRef}
              onPointerMove={(e) => {
                if (reduced || !listRef.current) return;
                const rect = listRef.current.getBoundingClientRect();
                cursorX.set(e.clientX - rect.left);
                cursorY.set(e.clientY - rect.top);
              }}
              onPointerLeave={() => setHoveredIndexProject(null)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="relative mt-4 divide-y divide-[var(--border-celestial)] border-b border-[var(--border-celestial)]"
            >
              {visibleProjects.map((project) => {
                const isDimmed =
                  canHover && hoveredIndexProject !== null && hoveredIndexProject.id !== project.id;
                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => onInspectProject(project)}
                    onPointerEnter={canHover ? (e) => handleIndexMouseEnter(project, e) : undefined}
                    style={{ opacity: isDimmed ? 0.3 : 1 }}
                    className="group flex w-full flex-col gap-2 py-5 text-left transition-opacity duration-300 md:flex-row md:items-center md:justify-between sm:py-8"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-5">
                      <span className="font-mono text-xs text-[#f4e3a4]/75">{project.index}</span>
                      <h3 className="text-xl font-semibold tracking-tight text-[#f8fafc] transition-all duration-300 ease-out sm:text-3xl lg:text-4xl md:group-hover:translate-x-3 group-hover:text-[#f4e3a4]">
                        {project.name}
                      </h3>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pl-8 text-xs text-[#cbd5e1] sm:gap-6 sm:text-sm md:pl-0">
                      <span className="transition-colors group-hover:text-[#f8fafc]">
                        {project.categoryLabel}
                      </span>
                      <span className="text-[#94a3b8]">{project.year}</span>
                      <ArrowUpRight
                        className="h-4 w-4 text-[#94a3b8] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#f4e3a4]"
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                );
              })}

              <AnimatePresence>
                {hoveredIndexProject && !reduced && canHover && (
                  <motion.div
                    key="cursor-preview"
                    aria-hidden="true"
                    style={{
                      x: smoothX,
                      y: smoothY,
                      translateX: '18px',
                      translateY: '-55%',
                    }}
                    initial={{ scale: 0.72, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.78, opacity: 0 }}
                    transition={{ duration: 0.2, ease: ORGANIC_EASE }}
                    className="pointer-events-none absolute left-0 top-0 z-20 hidden w-80 overflow-hidden rounded-lg border border-[#f4e3a4]/45 bg-[#060c1d] shadow-[0_24px_60px_-15px_rgba(4,7,18,0.95)] lg:block"
                  >
                    <img
                      src={hoveredIndexProject.image}
                      alt=""
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              key="grid-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onMouseLeave={() => canHover && setHoveredCardId(null)}
              className="mt-8 grid grid-cols-1 gap-x-6 gap-y-6 md:grid-cols-2 lg:grid-cols-12 sm:mt-10 sm:gap-x-8 sm:gap-y-10"
            >
              {visibleProjects.map((project, idx) => {
                const gridSpan =
                  filter === 'all'
                    ? `md:col-span-1 ${project.spanClass}`
                    : 'md:col-span-1 lg:col-span-6';

                return (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    gridSpan={gridSpan}
                    delay={canHover && !hasFiltered ? Math.min(idx * 0.05, 0.24) : 0}
                    variant={idx}
                    canHover={canHover}
                    hasFiltered={hasFiltered}
                    isDimmed={canHover && hoveredCardId !== null && hoveredCardId !== project.id}
                    onHoverChange={(hovering) => canHover && setHoveredCardId(hovering ? project.id : null)}
                    onInspect={onInspectProject}
                  />
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

interface ProjectCardProps {
  project: ProjectItem;
  gridSpan: string;
  delay: number;
  variant: number;
  canHover: boolean;
  hasFiltered: boolean;
  isDimmed: boolean;
  onHoverChange: (hovering: boolean) => void;
  onInspect: (project: ProjectItem) => void;
}

function ProjectCard({
  project,
  gridSpan,
  delay,
  variant,
  canHover,
  hasFiltered,
  isDimmed,
  onHoverChange,
  onInspect,
}: ProjectCardProps) {
  const [cardHovered, setCardHovered] = useState(false);

  return (
    <motion.div
      initial={canHover ? { opacity: 0, y: hasFiltered ? 10 : 18 } : false}
      animate={hasFiltered ? { opacity: 1, y: 0 } : undefined}
      whileInView={hasFiltered ? undefined : { opacity: 1, y: 0 }}
      viewport={VIEWPORT_CONFIG}
      transition={{ duration: canHover ? (hasFiltered ? 0.24 : 0.5) : 0, delay, ease: ORGANIC_EASE }}
      className={`${gridSpan} relative ${cardHovered ? 'z-20' : 'z-0'}`}
    >
      {/* Natural stardust dispersion emerging from BEHIND the card (desktop only) */}
      {canHover && <CardStarBurst active={cardHovered} variant={variant} />}

      <article
        onPointerMove={canHover ? handleSpotlightMove : undefined}
        onMouseEnter={
          canHover
            ? () => {
                setCardHovered(true);
                onHoverChange(true);
              }
            : undefined
        }
        onMouseLeave={
          canHover
            ? () => {
                setCardHovered(false);
                onHoverChange(false);
              }
            : undefined
        }
        style={{ opacity: isDimmed ? 0.72 : 1 }}
        className="celestial-card starlight-surface magical-border-rim group relative z-10 flex h-full flex-col justify-between p-3.5 transition-opacity duration-300 sm:p-5 md:hover:-translate-y-1 md:hover:shadow-[0_26px_65px_-20px_rgba(8,16,39,0.95)]"
      >
          {/* Subtle architectural corner markers */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-2.5 top-2.5 h-2.5 w-2.5 border-r border-t border-[#f4e3a4]/35 transition-colors duration-300 group-hover:border-[#f4e3a4]/85"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2.5 left-2.5 h-2.5 w-2.5 border-b border-l border-[#7eb3f7]/35 transition-colors duration-300 group-hover:border-[#7eb3f7]/85"
          />

          <div className="relative z-10 flex flex-1 flex-col">
            {/* Simple clickable image showcase */}
            <div
              onClick={() => onInspect(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onInspect(project);
                }
              }}
              aria-label={`Open ${project.name} details`}
              className="brush-sheen relative aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-md border border-white/10 bg-[#050a18] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4e3a4]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-2.5 top-2.5 z-10 rounded border border-white/15 bg-[#050a18]/80 px-1.5 py-0.5 font-mono text-[10px] font-medium tracking-wider text-[#f4e3a4] backdrop-blur-sm"
              >
                {project.index}
              </span>
              <img
                src={project.image}
                alt={project.imageAlt}
                loading="eager"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Clean simple card info */}
            <div className="mt-3.5 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 sm:mt-4">
              <button
                type="button"
                onClick={() => onInspect(project)}
                className="text-left text-base font-bold tracking-tight text-[#f8fafc] transition-colors duration-300 group-hover:text-[#f4e3a4] sm:text-xl"
              >
                <WaveText text={project.name} liftPx={3} />
              </button>
              <span className="shrink-0 text-xs text-[#94a3b8]">
                {project.categoryLabel}
              </span>
            </div>

            <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#cbd5e1] sm:text-sm">
              {project.summary}
            </p>

            {/* Tech stack logo strip docked cleanly at bottom of card body */}
            {project.stack.length > 0 && (
              <div
                aria-label={`${project.name} tech stack`}
                className="mt-auto flex flex-wrap items-center gap-1.5 pt-3.5"
              >
                {project.stack.map((tech) => (
                  <TechBadge key={tech} name={tech} variant="compact" />
                ))}
              </div>
            )}
          </div>

          <div className="relative z-10 mt-3.5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-celestial)] pt-3 text-xs sm:mt-4 sm:pt-3.5">
            <button
              type="button"
              onClick={() => onInspect(project)}
              className="hover-underline-wipe inline-flex min-h-10 items-center gap-1 font-medium text-[#e2e8f0] hover:text-[#f4e3a4]"
            >
              <span>Details</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <div className="flex items-center gap-4">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover-underline-wipe inline-flex min-h-10 items-center gap-1 font-medium text-[#7eb3f7] hover:text-[#f4e3a4]"
                >
                  <span>Live</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              )}
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="hover-underline-wipe inline-flex min-h-10 items-center gap-1 font-medium text-[#cbd5e1] hover:text-[#f4e3a4]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>
    </motion.div>
  );
}
