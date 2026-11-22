export type ProjectCategory = 'systems' | 'ai' | 'web';

export interface ProjectItem {
  id: string;
  name: string;
  repoFolder: string;
  githubUrl: string;
  liveUrl?: string;
  category: ProjectCategory;
  categoryLabel: string;
  role: string;
  summary: string;
  problemSolved: string;
  stack: string[];
  architecturePoints: string[];
  spanClass: string;
}

export interface BenchmarkRow {
  runName: string;
  valMae: string;
  valRmse: string;
  valR2: string;
  testMae: string;
  testR2: string;
  isChampion?: boolean;
}

export interface CapabilityGroup {
  id: string;
  title: string;
  description: string;
  tools: string[];
  appliedIn: string;
}

export const OWNER_PROFILE = {
  handle: 'alberdjuniawan',
  displayName: 'Alberd Juniawan',
  email: 'alberdjuniawanpasunda@gmail.com',
  githubUrl: 'https://github.com/alberdjuniawan',
  locationNote: 'Indonesia · Backend, MLOps & Full-Stack Systems',
};

export const DENGUE_BENCHMARK: BenchmarkRow[] = [
  {
    runName: 'run_01_baseline_lag1',
    valMae: '16.94',
    valRmse: '37.14',
    valR2: '0.9622',
    testMae: '13.80',
    testR2: '0.9544',
  },
  {
    runName: 'run_02_ridge_alpha_0_1',
    valMae: '18.44',
    valRmse: '35.12',
    valR2: '0.9662',
    testMae: '15.50',
    testR2: '0.9636',
  },
  {
    runName: 'run_05_gradient_ensemble',
    valMae: '16.26',
    valRmse: '32.88',
    valR2: '0.9704',
    testMae: '13.67',
    testR2: '0.9658',
    isChampion: true,
  },
  {
    runName: 'run_06_pytorch_temporal_mlp',
    valMae: '19.15',
    valRmse: '36.20',
    valR2: '0.9641',
    testMae: '15.72',
    testR2: '0.9603',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'indonesia-dengue-mlops',
    name: 'Indonesia Dengue MLOps',
    repoFolder: 'indonesia-dengue-mlops',
    githubUrl: 'https://github.com/alberdjuniawan/indonesia-dengue-mlops',
    category: 'ai',
    categoryLabel: 'MLOps & Data Pipeline',
    role: 'End-to-End ML & Serving Architecture',
    summary:
      'Weekly dengue outbreak forecasting platform covering all 38 Indonesian provinces with DVC versioning, MLflow registry promotion, and Nginx-balanced serving.',
    problemSolved:
      'Ingests Kemenkes SKDR PDF bulletins via PyMuPDF and OCR fallback alongside Copernicus ERA5-Land hourly climate NetCDF data and BPS census counts into 21 lag/climate features.',
    stack: ['Python', 'FastAPI', 'MLflow', 'DVC', 'PyTorch', 'Nginx', 'Prometheus', 'Grafana'],
    architecturePoints: [
      'Chronological train/val/test split across 4,218 weekly provincial records with zero future leakage.',
      'Automated SLA promotion gate requiring R2 >= 0.80, MAE <= 25.0, RMSE <= 45.0, and WAPE <= 25.0%.',
      'Dual serving layer: FastAPI (/v1/predict, /v1/feedback) plus 3 MLflow PyFunc replicas behind Nginx DNS LB.',
      'Live PSI feature/prediction drift, rolling MAE, and p50/p95 latency scraped every 5s into Prometheus.',
    ],
    spanClass: 'lg:col-span-7',
  },
  {
    id: 'votesystem',
    name: 'VoteSystem',
    repoFolder: 'votesystem',
    githubUrl: 'https://github.com/alberdjuniawan/votesystem',
    category: 'systems',
    categoryLabel: 'Distributed Go Backend',
    role: 'Backend & Observability Engineering',
    summary:
      'Real-time single and multiple-choice voting platform in Go 1.26 with WebSocket room broadcasts, Redis sorted-set leaderboards, and full OTel tracing.',
    problemSolved:
      'Handles live ballot tallies and room share codes without polling bottlenecks while exporting traces, logs, and metrics across Grafana, Loki, Tempo, and Prometheus.',
    stack: ['Go 1.26', 'Gin', 'PostgreSQL 16', 'Redis 7', 'MinIO', 'WebSocket', 'OpenTelemetry', 'k6'],
    architecturePoints: [
      'PostgreSQL 16 persistence via pgx v5 with sqlc-generated queries and automatic startup migrations.',
      'Redis 7 sorted sets powering live room leaderboards alongside Gorilla WebSocket broadcast streams.',
      'MinIO S3-compatible media uploads and OpenTelemetry instrumentation wired to Alloy, Loki, and Tempo.',
      'Load-tested with k6 scripts and packaged with Swagger UI and Docker Compose stack definitions.',
    ],
    spanClass: 'lg:col-span-5',
  },
  {
    id: 'titip-in-web',
    name: 'Titip.in API',
    repoFolder: 'titip-in-web',
    githubUrl: 'https://github.com/titip-in/titip-in-web',
    liveUrl: 'https://titipin.me',
    category: 'web',
    categoryLabel: 'Marketplace API & Vector Search',
    role: 'Backend API Architecture',
    summary:
      'Headless Laravel 13 backend for personal shopper (Jastip) and preloved marketplaces with pgvector semantic search, WhatsApp OTP, and S3 media streaming.',
    problemSolved:
      'Replaces brittle keyword matching with embedding-based pgvector search while offloading OTP dispatch and embedding generation to Redis-backed queue workers.',
    stack: ['Laravel 13', 'PHP 8.3', 'PostgreSQL pgvector', 'Redis 7', 'MinIO', 'Sanctum', 'Scramble'],
    architecturePoints: [
      'Authentication layer combining JWT/Sanctum tokens, Google OAuth 2.0 via Socialite, and WhatsApp OTP verification.',
      'Dedicated async queue workers generating item embeddings for contextual /api/v1/search queries.',
      'Flysystem S3 streaming to MinIO plus read-only Docker volume endpoint for Android APK distribution.',
      'OpenAPI specification auto-generated via Dedoc Scramble and deployed via GitHub Actions CI/CD.',
    ],
    spanClass: 'lg:col-span-5',
  },
  {
    id: 'rag-notebook',
    name: 'RAG Notebook',
    repoFolder: 'rag-notebook',
    githubUrl: 'https://github.com/alberdjuniawan/rag-notebook',
    category: 'ai',
    categoryLabel: 'Durable Retrieval Pipeline',
    role: 'AI Systems & Workflow Design',
    summary:
      'Citation-grounded document Q&A pipeline routing ingestion and query steps through Inngest durable functions, Gemini embeddings, and Qdrant.',
    problemSolved:
      'Gives PDF and text document queries traceable [n] page citations and retryable step observability instead of opaque one-off LLM calls.',
    stack: ['Python', 'FastAPI', 'Qdrant', 'Gemini Embeddings', 'Inngest', 'Streamlit', 'Pydantic'],
    architecturePoints: [
      'Sentence-level PDF and text chunker preserving source page numbers on every vector payload.',
      'Batched Gemini embedding generation stored in Qdrant with Pydantic-validated service contracts.',
      'Event-driven execution via Inngest functions providing step history and automatic retries.',
      'Decoupled FastAPI REST layer paired with a Streamlit chat and document upload client.',
    ],
    spanClass: 'lg:col-span-7',
  },
  {
    id: 'anon-chat',
    name: 'Anon Chat',
    repoFolder: 'anon-chat',
    githubUrl: 'https://github.com/alberdjuniawan/anon-chat',
    category: 'systems',
    categoryLabel: 'Clean-Architecture WebSocket Service',
    role: 'Go Service Design',
    summary:
      'Lightweight anonymous chat service built with Go 1.25, Fiber v3, WebSockets, and Redis repository storage following clean domain/usecase boundaries.',
    problemSolved:
      'Demonstrates strict input sanitization (HTML escaping on sender and payload) and ephemeral Redis-backed message history with low connection overhead.',
    stack: ['Go 1.25', 'Fiber v3', 'WebSocket', 'Redis 9', 'Validator v10', 'Docker'],
    architecturePoints: [
      'Layered internal structure separating domain entities, usecase validation, HTTP/WS handlers, and Redis repos.',
      'Server-side HTML escaping on all incoming sender names and chat payloads before persistence.',
      'Fasthttp/Fiber WebSocket upgrade path paired with containerized Redis infrastructure.',
    ],
    spanClass: 'lg:col-span-6',
  },
  {
    id: 'vitatrack',
    name: 'VitaTrack',
    repoFolder: 'vitatrack',
    githubUrl: 'https://github.com/alberdjuniawan/vitatrack',
    category: 'web',
    categoryLabel: 'Health Tracking Full-Stack App',
    role: 'Full-Stack Laravel & React Engineering',
    summary:
      'Health logging and weekly assessment platform built on Laravel 13, Laravel AI, Reverb WebSockets, Sanctum APIs, and a Vite-bundled React frontend.',
    problemSolved:
      'Combines daily health logs, weekly assessment endpoints, and automated insight dashboards behind Sanctum-authenticated REST routes.',
    stack: ['Laravel 13', 'Laravel AI', 'Laravel Reverb', 'React', 'Sanctum', 'Vite', 'PHPUnit'],
    architecturePoints: [
      'SPA entry served from Laravel with Vite React refresh and Sanctum-guarded /api endpoints.',
      'Dedicated HealthLogController, ProfileController, and InsightController for daily logs and weekly assessments.',
      'Integrated Laravel Reverb and Laravel AI packages ready for real-time updates and insight generation.',
    ],
    spanClass: 'lg:col-span-6',
  },
];

export const CAPABILITIES: CapabilityGroup[] = [
  {
    id: 'go-realtime',
    title: 'Concurrent Services & Real-Time APIs',
    description:
      'Low-overhead backend services in Go using Gin and Fiber v3, WebSocket rooms, Redis sorted sets, and typed SQL generation.',
    tools: ['Go 1.25 / 1.26', 'Gin & Fiber v3', 'Gorilla WebSocket', 'PostgreSQL + pgx/sqlc', 'Redis'],
    appliedIn: 'VoteSystem, Anon Chat',
  },
  {
    id: 'mlops-rag',
    title: 'MLOps Pipelines & Grounded Retrieval',
    description:
      'Chronological feature pipelines with DVC and MLflow quality gates alongside citation-preserving vector retrieval in Qdrant.',
    tools: ['Python', 'FastAPI', 'MLflow & DVC', 'PyTorch', 'Qdrant', 'Inngest'],
    appliedIn: 'Indonesia Dengue MLOps, RAG Notebook',
  },
  {
    id: 'fullstack-laravel',
    title: 'Marketplace & Product Platforms',
    description:
      'Headless and SPA-backed Laravel 13 systems with Sanctum, OAuth 2.0, pgvector semantic search, queue workers, and MinIO object storage.',
    tools: ['Laravel 13', 'PHP 8.3', 'pgvector', 'MinIO S3', 'React + Vite', 'OpenAPI'],
    appliedIn: 'Titip.in API, VitaTrack',
  },
  {
    id: 'observability',
    title: 'Observability & Container Infrastructure',
    description:
      'Metrics, structured logs, distributed traces, and load tests wired into Docker Compose and Nginx reverse proxies.',
    tools: ['Prometheus', 'Grafana', 'Loki & Tempo', 'OpenTelemetry', 'Nginx', 'k6'],
    appliedIn: 'VoteSystem, Indonesia Dengue MLOps',
  },
];
