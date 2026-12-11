import {
  siCloudflare,
  siCplusplus,
  siCss,
  siDocker,
  siDvc,
  siExpress,
  siFastapi,
  siFramer,
  siGin,
  siGit,
  siGithubactions,
  siGo,
  siGooglecolab,
  siGooglegemini,
  siGrafana,
  siHtml5,
  siJenkins,
  siJupyter,
  siK6,
  siKaggle,
  siLaravel,
  siLinux,
  siMinio,
  siMlflow,
  siMongodb,
  siMysql,
  siNextdotjs,
  siNginx,
  siNodedotjs,
  siOpenjdk,
  siOpentelemetry,
  siPhp,
  siPostgresql,
  siPostman,
  siPrisma,
  siPrometheus,
  siPydantic,
  siPython,
  siPytorch,
  siQdrant,
  siReact,
  siRedis,
  siSocketdotio,
  siStreamlit,
  siSwagger,
  siTailwindcss,
  siTypescript,
  siVite,
  type SimpleIcon,
} from 'simple-icons';

interface TechIconMeta {
  icon: SimpleIcon;
  color: string;
  label: string;
}

const DARK_HEX_REPLACEMENTS: Record<string, string> = {
  '000000': '#f8fafc',
  '0A0A0A': '#f8fafc',
  '010101': '#e2e8f0',
  '2D3748': '#cbd5e1',
  '00599C': '#60a5fa',
  '3776AB': '#60a5fa',
  '4169E1': '#7eb3f7',
  '4479A1': '#7dd3fc',
  '0055FF': '#60a5fa',
  '0194E2': '#38bdf8',
  '008ECF': '#38bdf8',
  '2088FF': '#60a5fa',
  '663399': '#a78bfa',
};

function iconColor(icon: SimpleIcon): string {
  const upper = icon.hex.toUpperCase();
  return DARK_HEX_REPLACEMENTS[upper] ?? `#${icon.hex}`;
}

function entry(icon: SimpleIcon, label: string, colorOverride?: string): TechIconMeta {
  return { icon, label, color: colorOverride ?? iconColor(icon) };
}

const TECH_REGISTRY: Record<string, TechIconMeta> = {
  go: entry(siGo, 'Go'),
  'go 1.25': entry(siGo, 'Go 1.25'),
  'go 1.26': entry(siGo, 'Go 1.26'),
  python: entry(siPython, 'Python'),
  typescript: entry(siTypescript, 'TypeScript'),
  java: entry(siOpenjdk, 'Java', '#f89820'),
  'c++': entry(siCplusplus, 'C++'),
  php: entry(siPhp, 'PHP'),
  'php 8.3': entry(siPhp, 'PHP 8.3'),
  html: entry(siHtml5, 'HTML5'),
  css: entry(siCss, 'CSS', '#38bdf8'),
  fastapi: entry(siFastapi, 'FastAPI'),
  gin: entry(siGin, 'Gin'),
  'express.js': entry(siExpress, 'Express.js'),
  react: entry(siReact, 'React'),
  'next.js': entry(siNextdotjs, 'Next.js'),
  vite: entry(siVite, 'Vite'),
  laravel: entry(siLaravel, 'Laravel'),
  'laravel 13': entry(siLaravel, 'Laravel 13'),
  'laravel ai': entry(siLaravel, 'Laravel AI'),
  'tailwind css': entry(siTailwindcss, 'Tailwind CSS'),
  'framer motion': entry(siFramer, 'Framer Motion'),
  prisma: entry(siPrisma, 'Prisma'),
  'node.js': entry(siNodedotjs, 'Node.js'),
  pydantic: entry(siPydantic, 'Pydantic'),
  opentelemetry: entry(siOpentelemetry, 'OpenTelemetry', '#93c5fd'),
  postgresql: entry(siPostgresql, 'PostgreSQL'),
  pgvector: entry(siPostgresql, 'pgvector', '#7eb3f7'),
  mysql: entry(siMysql, 'MySQL'),
  mongodb: entry(siMongodb, 'MongoDB'),
  redis: entry(siRedis, 'Redis'),
  docker: entry(siDocker, 'Docker'),
  'docker compose': entry(siDocker, 'Docker Compose'),
  nginx: entry(siNginx, 'Nginx'),
  'github actions': entry(siGithubactions, 'GitHub Actions'),
  jenkins: entry(siJenkins, 'Jenkins'),
  grafana: entry(siGrafana, 'Grafana'),
  prometheus: entry(siPrometheus, 'Prometheus'),
  minio: entry(siMinio, 'MinIO'),
  cloudflare: entry(siCloudflare, 'Cloudflare'),
  linux: entry(siLinux, 'Linux'),
  git: entry(siGit, 'Git'),
  'google colab': entry(siGooglecolab, 'Google Colab'),
  'jupyter notebook': entry(siJupyter, 'Jupyter Notebook'),
  kaggle: entry(siKaggle, 'Kaggle'),
  postman: entry(siPostman, 'Postman'),
  mlflow: entry(siMlflow, 'MLflow'),
  dvc: entry(siDvc, 'DVC'),
  pytorch: entry(siPytorch, 'PyTorch'),
  qdrant: entry(siQdrant, 'Qdrant'),
  'gemini embeddings': entry(siGooglegemini, 'Gemini Embeddings'),
  streamlit: entry(siStreamlit, 'Streamlit'),
  k6: entry(siK6, 'k6'),
  scramble: entry(siSwagger, 'Scramble OpenAPI'),
  websocket: entry(siSocketdotio, 'WebSocket', '#f4e3a4'),
};

export function resolveTechMeta(rawName: string): TechIconMeta | null {
  const key = rawName.trim().toLowerCase();
  if (TECH_REGISTRY[key]) return TECH_REGISTRY[key];
  const base = key.replace(/\s+v?\d+(\.\d+)*$/, '');
  return TECH_REGISTRY[base] ?? null;
}

const TOOLKIT_DISPLAY_ALIASES: Record<string, string> = {
  'large language model operations (llmops)': 'LLMOps',
};

/** Splits comma / ampersand grouped toolkit strings into individual stack tokens. */
export function splitToolkitTokens(items: string[]): string[] {
  const tokens: string[] = [];
  const seen = new Set<string>();

  for (const rawLine of items) {
    const normalized = rawLine.trim();
    const alias = TOOLKIT_DISPLAY_ALIASES[normalized.toLowerCase()];
    if (alias) {
      if (!seen.has(alias.toLowerCase())) {
        seen.add(alias.toLowerCase());
        tokens.push(alias);
      }
      continue;
    }

    const parts = normalized
      .split(/\s*,\s*|\s+&\s+/)
      .map((s) => s.trim())
      .filter(Boolean);

    for (const part of parts) {
      const key = part.toLowerCase();
      // Merge Docker Compose into Docker logo tile when both appear in the same list
      const dedupeKey = key === 'docker compose' && seen.has('docker') ? 'docker' : key;
      if (!seen.has(dedupeKey)) {
        seen.add(dedupeKey);
        tokens.push(part);
      }
    }
  }
  return tokens;
}

interface TechIconSvgProps {
  name: string;
  sizeClass?: string;
}

export function TechIconSvg({ name, sizeClass = 'h-4 w-4' }: TechIconSvgProps) {
  const meta = resolveTechMeta(name);
  if (!meta) return null;

  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      style={{ color: meta.color }}
      className={`${sizeClass} shrink-0`}
    >
      <path d={meta.icon.path} />
    </svg>
  );
}

interface TechBadgeProps {
  name: string;
  variant?: 'tile' | 'compact' | 'pill';
}

/**
 * Renders brand SVG logo alone when available (with tooltip),
 * or a crisp text pill for abstract domain terms without a brand mark.
 */
export function TechBadge({ name, variant = 'tile' }: TechBadgeProps) {
  const meta = resolveTechMeta(name);
  const label = meta?.label ?? name;

  if (!meta) {
    return (
      <span
        className={`inline-flex items-center rounded-md border border-[var(--border-celestial)] bg-[#0b1533]/85 font-mono text-[#cbd5e1] ${
          variant === 'compact' ? 'h-7 px-2 text-[11px]' : 'h-9 px-2.5 text-xs'
        }`}
      >
        {label}
      </span>
    );
  }

  if (variant === 'pill') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-celestial)] bg-[#0b1533]/85 px-2.5 py-1 text-xs font-medium text-[#e2e8f0]">
        <TechIconSvg name={name} sizeClass="h-3.5 w-3.5" />
        <span>{label}</span>
      </span>
    );
  }

  const boxSize = variant === 'compact' ? 'h-7 w-7' : 'h-9 w-9';
  const iconSize = variant === 'compact' ? 'h-3.5 w-3.5' : 'h-[18px] w-[18px]';

  return (
    <span
      title={label}
      aria-label={label}
      className={`tech-tile group/tech relative inline-flex ${boxSize} items-center justify-center rounded-md border border-[var(--border-celestial)] bg-[#0b1533]/85 transition-all duration-200 md:hover:-translate-y-0.5 md:hover:border-[#f4e3a4]/55 md:hover:bg-[#11204b]`}
    >
      <TechIconSvg name={name} sizeClass={iconSize} />
      <span
        role="tooltip"
        className="pointer-events-none absolute bottom-full left-1/2 z-50 mb-2 hidden -translate-x-1/2 whitespace-nowrap rounded border border-[#f4e3a4]/45 bg-[#050a18] px-2 py-0.5 font-mono text-[10px] text-[#f4e3a4] opacity-0 shadow-[0_8px_20px_rgba(0,0,0,0.85)] transition-opacity duration-150 md:block md:group-hover/tech:opacity-100"
      >
        {label}
      </span>
    </span>
  );
}
