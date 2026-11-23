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
  topologyStages: [string, string, string, string];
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

export interface ExperienceRole {
  id: string;
  organization: string;
  shortLabel: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
  tags: string[];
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
  displayName: 'Alberd Juniawan Pasunda',
  shortName: 'Alberd Juniawan',
  email: 'alberdjuniawanpasunda@gmail.com',
  phone: '+62 823 5234 9951',
  university: 'Universitas Brawijaya — Informatics Engineering (GPA 3.93)',
  locationNote: 'Malang, Indonesia · Informatics Engineering (GPA 3.93)',
  githubUrl: 'https://github.com/alberdjuniawan',
  linkedinUrl: 'https://www.linkedin.com/in/alberd-juniawan-pasunda-651058323',
  leetcodeUrl: 'https://leetcode.com/u/alberdjuniawan/',
  codeforcesUrl: 'https://codeforces.com/profile/alberdjuniawan',
  hackerrankUrl: 'https://www.hackerrank.com/profile/alberdpasunda',
};

export const EXPERIENCES: ExperienceRole[] = [
  {
    id: 'aitf-komdigi',
    organization: 'AITF (KOMDIGI × Universitas Brawijaya)',
    shortLabel: 'AITF · LLM Research',
    role: 'LLM Learning Content Expert (Sekolah Rakyat)',
    period: 'Sep 2026 – Present',
    location: 'Malang, East Java',
    highlights: [
      'Built data preparation pipelines for Continued Pre-Training (CPT) and Supervised Fine-Tuning (SFT) for educational LLMs.',
      'Implemented dataset deduplication pipelines using Checksum and MinHash filtering.',
      'Evaluated model quantization, inference trade-offs, and language understanding benchmarks across model sizes.',
    ],
    tags: ['CPT / SFT Pipelines', 'MinHash Dedup', 'LLM Quantization', 'Benchmarking'],
  },
  {
    id: 'bcc-cloud-cp',
    organization: 'Basic Computing Community (BCC), FILKOM UB',
    shortLabel: 'BCC · Cloud & CP',
    role: 'Vice Head of Cloud Infra Ops & CP Problem Setter',
    period: 'Apr 2025 – Present',
    location: 'Malang, East Java',
    highlights: [
      'Managed and maintained cloud infrastructure, deployment, virtualization, and monitoring for internal community services.',
      'Designed competitive programming contest problems, test cases, and statement reviews as a CP Department Problem Setter.',
      'Mentored interns across competitive programming fundamentals and algorithmic workflows.',
    ],
    tags: ['Cloud Infra Ops', 'Virtualization', 'Monitoring', 'Problem Setting'],
  },
  {
    id: 'filkom-ta',
    organization: 'FILKOM, Universitas Brawijaya',
    shortLabel: 'FILKOM · Teaching Asst',
    role: 'Teaching Assistant — Networks, DSA & Database Labs',
    period: 'Feb 2026 – Present',
    location: 'Malang, East Java',
    highlights: [
      'Computer Networks Lab: guided Mini-Internet routing with Open vSwitch VLANs, FRRouting, OSPF, iBGP/eBGP peering via IXP, RPKI validation, 6in4 tunneling, and Wireshark/tcpdump.',
      'Data Structures & Algorithms Lab: mentored OOP/ADTs in Java, Linked Lists, Stacks/Queues, AVL Tree rotations, and Graph traversals.',
      'Database Lab: taught relational modeling, SQL normalization, and query optimization across practicum sessions.',
    ],
    tags: ['OSPF / BGP / RPKI', 'Open vSwitch & FRR', 'Java DSA', 'SQL Optimization'],
  },
  {
    id: 'hology-se-lab',
    organization: 'HOLOGY 9 & Software Engineering Lab, UB',
    shortLabel: 'HOLOGY 9 · SE Lab',
    role: 'Technology Division (Backend & Infra) & SE Lab Assistant',
    period: 'Apr 2026 – Present',
    location: 'Malang, East Java',
    highlights: [
      'Developed and maintained the backend and deployment infrastructure for the HOLOGY 9 event platform.',
      'Sustained production uptime and server reliability throughout live event traffic.',
      'Collaborated with lecturers and assistants in the Software Engineering Laboratory on practicum and engineering activities.',
    ],
    tags: ['Backend Services', 'Deployment Infra', 'Reliability', 'Software Engineering'],
  },
];

export const CERTIFICATIONS = [
  'AITF — Operasionalisasi LLM',
  'AITF — Rekayasa Aplikasi LLM Terapan',
  'AITF — LLM dari Teori hingga Kode',
  'AITF — Mastery in Deep Learning',
  'AITF — Data Scientist Supervisor & Associate Data Scientist + Python',
  'HOLOGY 9 — Technology Division Staff',
];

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
    topologyStages: ['SKDR + ERA5', 'DVC Features', 'MLflow Gate', 'Nginx x3 LB'],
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
    topologyStages: ['Gin + WS', 'Redis ZSET', 'Postgres pgx', 'OTel Stack'],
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
      'Headless Laravel 13 backend for personal shopper (Jastip) & preloved marketplaces with pgvector semantic search, multi-factor auth (email/Google/WA OTP), and analytics.',
    problemSolved:
      'Replaces brittle keyword matching with Gemini embedding pgvector search while offloading OTP dispatch, item boosting, and auto-expiry jobs to Redis queues.',
    stack: ['Laravel 13', 'PHP 8.3', 'PostgreSQL pgvector', 'Redis 7', 'MinIO', 'Sanctum', 'Scramble'],
    topologyStages: ['Sanctum + OTP', 'Laravel API', 'pgvector AI', 'MinIO + Queue'],
    architecturePoints: [
      'Multi-factor authentication combining JWT/Sanctum tokens, Google OAuth 2.0, email verification, and WhatsApp OTP.',
      'Dedicated async queue workers generating Gemini embeddings for contextual /api/v1/search queries.',
      'Real-time view/click analytics, item boosting, tiered user system, and automated expiry closure.',
      'Flysystem S3 streaming to MinIO plus Dedoc Scramble OpenAPI docs deployed via GitHub Actions.',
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
      'Citation-grounded document Q&A pipeline routing PDF/text ingestion and query steps through Inngest durable functions, Gemini embeddings, and Qdrant.',
    problemSolved:
      'Gives document queries traceable [n] per-page citations and retryable step observability instead of opaque one-off LLM calls.',
    stack: ['Python', 'FastAPI', 'Qdrant', 'Gemini Embeddings', 'Inngest', 'Streamlit', 'Pydantic'],
    topologyStages: ['PDF Chunker', 'Inngest Step', 'Qdrant Store', 'Cited Answer'],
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
      'Real-time anonymous chat server in Go (Fiber v3 + Redis + WebSocket) broadcasting ephemeral messages (capped at 50, 24h TTL) with XSS sanitization and rate limiting.',
    problemSolved:
      'Delivers zero-auth instant WebSocket broadcasts with strict clean-architecture domain boundaries, server-side HTML escaping, and Redis TTL storage.',
    stack: ['Go 1.25', 'Fiber v3', 'WebSocket', 'Redis 9', 'Validator v10', 'Docker'],
    topologyStages: ['REST / WS', 'XSS Sanitize', 'Usecase', 'Redis TTL-24h'],
    architecturePoints: [
      'Layered internal structure separating domain entities, usecase validation, HTTP/WS handlers, and Redis repos.',
      'Ephemeral message ring capped at 50 entries with 24-hour TTL and rate-limiting middleware.',
      'Server-side HTML escaping on all incoming sender names and chat payloads before persistence.',
    ],
    spanClass: 'lg:col-span-6',
  },
  {
    id: 'vitatrack',
    name: 'VitaTrack',
    repoFolder: 'vitatrack',
    githubUrl: 'https://github.com/alberdjuniawan/vitatrack',
    category: 'web',
    categoryLabel: 'AI Health & Wellness Tracker',
    role: 'Full-Stack Laravel & React Engineering',
    summary:
      'AI-powered personal health & wellness tracker logging mood, stress, sleep, activity, and hydration alongside weekly PHQ-9/GAD-7 screenings and early-warning insights.',
    problemSolved:
      'Pairs daily wellness tracking and weekly clinical screening scores with Recharts dashboards, smart article recommendations, and Laravel AI insights.',
    stack: ['Laravel 13', 'Laravel AI', 'Laravel Reverb', 'React', 'Recharts', 'Sanctum', 'Vite'],
    topologyStages: ['React + Recharts', 'Sanctum API', 'PHQ-9 / GAD-7', 'Laravel AI'],
    architecturePoints: [
      'SPA entry served from Laravel with Vite React refresh, Recharts dashboards, and Sanctum-guarded /api routes.',
      'Daily mood/sleep/hydration logs plus weekly PHQ-9/GAD-7 mental health assessment scoring.',
      'Automated early-warning insight triggers and smart health article recommendations via Laravel AI & Reverb.',
    ],
    spanClass: 'lg:col-span-6',
  },
];

export const CAPABILITIES: CapabilityGroup[] = [
  {
    id: 'go-realtime',
    title: 'Concurrent Services & Network Systems',
    description:
      'Low-overhead Go backends with Gin and Fiber v3, WebSocket broadcasts, Redis sorted sets, plus hands-on L2/L3 routing (FRRouting, OSPF, BGP, RPKI, Open vSwitch).',
    tools: ['Go 1.25 / 1.26', 'Gin & Fiber v3', 'Gorilla WebSocket', 'FRR / OSPF / BGP', 'Redis'],
    appliedIn: 'VoteSystem, Anon Chat, FILKOM NetLab',
  },
  {
    id: 'mlops-llm',
    title: 'MLOps Pipelines, LLMs & Grounded RAG',
    description:
      'CPT/SFT educational LLM pipelines with MinHash deduplication and quantization alongside DVC/MLflow quality gates and citation-preserving Qdrant retrieval.',
    tools: ['Python', 'FastAPI', 'MLflow & DVC', 'PyTorch', 'Qdrant', 'Inngest', 'MinHash'],
    appliedIn: 'AITF KOMDIGI, Dengue MLOps, RAG Notebook',
  },
  {
    id: 'fullstack-laravel',
    title: 'Marketplace & Product Platforms',
    description:
      'Headless and SPA-backed Laravel 13 applications with Sanctum, OAuth 2.0, WhatsApp OTP, pgvector semantic search, queue workers, and MinIO object storage.',
    tools: ['Laravel 13', 'PHP 8.3', 'pgvector', 'MinIO S3', 'React + Next.js', 'Prisma'],
    appliedIn: 'Titip.in API, VitaTrack, HOLOGY 9',
  },
  {
    id: 'observability',
    title: 'Cloud Infrastructure & Observability',
    description:
      'Containerized service operations, Nginx load balancing, and full telemetry across metrics, logs, and distributed traces with load testing via k6.',
    tools: ['Prometheus', 'Grafana', 'Loki & Tempo', 'OpenTelemetry', 'Nginx', 'Docker', 'k6'],
    appliedIn: 'BCC Cloud Infra, VoteSystem, Dengue MLOps',
  },
];
