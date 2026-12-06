export type ProjectCategory = 'systems' | 'ai' | 'web';

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  year: string;
  repoFolder: string;
  githubUrl: string;
  liveUrl?: string;
  image: string;
  imageAlt: string;
  category: ProjectCategory;
  categoryLabel: string;
  role: string;
  summary: string;
  problemSolved: string;
  stack: string[];
  architecturePoints: string[];
  spanClass: string;
}

export interface ExperienceRole {
  id: string;
  organization: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
}

export interface ToolkitColumn {
  id: string;
  heading: string;
  items: string[];
}

export interface ProfileData {
  handle: string;
  displayName: string;
  shortName: string;
  headlineIntro: string;
  aboutHook: string;
  aboutBio: string;
  aboutOpenLoop: string;
  email: string;
  university: string;
  location: string;
  githubUrl: string;
  linkedinUrl: string;
  leetcodeUrl: string;
  codeforcesUrl: string;
  hackerrankUrl: string;
}

export const INITIAL_PROFILE: ProfileData = {
  handle: 'alberdjuniawan',
  displayName: 'Alberd Juniawan Pasunda',
  shortName: 'Alberd Juniawan',
  headlineIntro:
    'Informatics Engineering Student @ Universitas Brawijaya | Backend Development | AI & LLM | Cloud Infrastructure',
  aboutHook:
    'Informatics Engineering Student @ Universitas Brawijaya | Backend Development | AI & LLM | Cloud Infrastructure',
  aboutBio:
    "I'm an Informatics Engineering undergraduate student at Universitas Brawijaya with interests in backend development, artificial intelligence, and cloud infrastructure. I have experience developing software across different areas, particularly backend systems and AI-powered applications, with exposure to database management, API development, and the integration of technologies such as Large Language Models (LLMs) and Retrieval-Augmented Generation (RAG).",
  aboutOpenLoop:
    "Through academic activities, hands-on projects, and organizational experiences, I continue to develop my technical, problem-solving, and collaboration skills. I'm eager to explore new technologies and contribute to building reliable and impactful software solutions.",
  email: 'alberdjuniawanpasunda@gmail.com',
  university: 'Universitas Brawijaya · Bachelor\u2019s Degree, Informatics Engineering (Aug 2024 - Jun 2028 · GPA 3.93)',
  location: 'Indonesia · Open to Relocation & Remote',
  githubUrl: 'https://github.com/alberdjuniawan',
  linkedinUrl: 'https://www.linkedin.com/in/alberd-juniawan-pasunda/',
  leetcodeUrl: 'https://leetcode.com/u/alberdjuniawan/',
  codeforcesUrl: 'https://codeforces.com/profile/alberdjuniawan',
  hackerrankUrl: 'https://www.hackerrank.com/profile/alberdpasunda',
};

export const INITIAL_EXPERIENCES: ExperienceRole[] = [
  {
    id: 'filkom-cn-ta',
    organization: 'Faculty of Computer Science (FILKOM) University of Brawijaya',
    role: 'Computer Networks Teaching Assistant',
    period: 'August 2026 - Present',
    location: 'Malang, East Java, Indonesia',
    summary: '',
    highlights: [
      'Assisted instructors in conducting hands-on Computer Networks laboratory sessions using the Mini-Internet virtualized routing platform.',
      'Guided students in Layer 2 and Layer 3 network configurations using Open vSwitch (VLANs, access/trunk ports) and FRRouting (FRR).',
      'Mentored students in dynamic routing and inter-domain routing protocols, including OSPF, iBGP, eBGP, route-maps, and BGP communities.',
      'Supervised practical exercises involving IPv6 transition (6in4 tunneling), RPKI validation, Python socket programming, and packet analysis using tcpdump and Wireshark.',
    ],
  },
  {
    id: 'filkom-dsa-ta',
    organization: 'Faculty of Computer Science (FILKOM) University of Brawijaya',
    role: 'Data Structures and Algorithms Teaching Assistant',
    period: 'August 2026 - Present',
    location: 'Malang, East Java, Indonesia',
    summary: '',
    highlights: [
      'Assisted instructors in conducting laboratory sessions on Object-Oriented Programming (OOP) and Abstract Data Types (ADT) in Java.',
      'Guided students in implementing linear data structures, including Arrays, Single Linked Lists, Double Linked Lists, Circular Linked Lists, Stacks, and Queues.',
      'Mentored students on non-linear data structures and algorithms, covering Binary Tree traversals, AVL Tree rotations, Graph representations, and sorting techniques.',
      'Evaluated coding assignments and practicum assessments, providing feedback on algorithmic logic, time complexity, and code quality.',
    ],
  },
  {
    id: 'filkom-db-ta',
    organization: 'Faculty of Computer Science (FILKOM) University of Brawijaya',
    role: 'Database Laboratory Teaching Assistant',
    period: 'February 2026 - July 2026',
    location: 'Malang, East Java, Indonesia',
    summary: '',
    highlights: [
      'Assisted instructors in conducting Database Laboratory sessions for undergraduate students.',
      'Guided students in understanding relational database concepts, SQL, database design, normalization, and query optimization.',
      'Evaluated laboratory assignments, provided constructive feedback, and supported students during practical sessions.',
      'Assisted in preparing laboratory materials and ensuring the smooth execution of practical classes.',
    ],
  },
  {
    id: 'komdigi-ai-researcher',
    organization: 'Ministry of Communications and Digital Affairs Republic of Indonesia',
    role: 'AI Researcher & Engineer',
    period: 'August 2026 - Present',
    location: 'Malang, East Java, Indonesia',
    summary: '',
    highlights: [
      'Evaluated and benchmarked Large Language Models (LLMs) using knowledge benchmarks and controlled generation to assess model capabilities, output quality, and grade-level suitability.',
      'Conducted educational dataset discovery, collection, and preprocessing for elementary and junior high school (SD/SMP) learning materials, including PDF extraction, OCR, web crawling, and content curation.',
      'Developed end-to-end data preparation pipelines for Continued Pre-Training (CPT), covering document processing, quality control, curriculum filtering, deduplication, labeling, dataset splitting, and export.',
      'Designed and implemented training data pipelines for domain adaptation and instruction tuning using CPT and Supervised Fine-Tuning (SFT).',
      'Evaluated model inference optimization techniques, including quantization, latency, throughput, and quality-cost trade-offs.',
    ],
  },
  {
    id: 'bcc-vice-head-cloud',
    organization: 'BCC Fakultas Ilmu Komputer Universitas Brawijaya',
    role: 'Vice Head of Cloud Infrastructure Operations Division',
    period: 'December 2025 - Present',
    location: 'Malang, East Java, Indonesia',
    summary: '',
    highlights: [
      'Manage and maintain cloud infrastructure supporting internal services and organizational activities.',
      'Coordinate infrastructure deployment, monitoring, and operational maintenance to support service availability.',
      'Collaborate with division members on infrastructure automation, virtualization, and cloud-based solutions while supporting technical planning and team coordination.',
    ],
  },
  {
    id: 'bcc-cp-member',
    organization: 'BCC Fakultas Ilmu Komputer Universitas Brawijaya',
    role: 'Member of Competitive Programming Department',
    period: 'April 2025 - Present',
    location: 'Malang, East Java, Indonesia',
    summary: '',
    highlights: [
      'Collaborate with department members to organize competitive programming learning activities and internal events.',
      'Serve as a Problem Setter by designing programming contest problems, preparing test cases, and reviewing problem statements.',
    ],
  },
  {
    id: 'bcc-cp-mentor-intern',
    organization: 'BCC Fakultas Ilmu Komputer Universitas Brawijaya',
    role: 'Mentor Intern of Competitive Programming Department',
    period: 'March 2026 - April 2026',
    location: 'Malang, East Java, Indonesia',
    summary: '',
    highlights: [
      'Mentored interns throughout the Competitive Programming Department internship program.',
      'Guided interns in understanding department workflows and competitive programming fundamentals.',
      'Provided technical feedback and support during learning sessions and departmental activities.',
    ],
  },
  {
    id: 'bcc-cp-intern',
    organization: 'BCC Fakultas Ilmu Komputer Universitas Brawijaya',
    role: 'Intern of Competitive Programming Department',
    period: 'March 2025 - April 2025',
    location: 'Malang, East Java, Indonesia',
    summary: '',
    highlights: [
      'Completed the Competitive Programming Department internship program.',
      'Studied algorithms, data structures, and problem-solving techniques through intensive training sessions.',
      'Collaborated with fellow interns and department members on technical and organizational activities.',
    ],
  },
  {
    id: 'hology-ub',
    organization: 'HOLOGY UB',
    role: 'Technology Staff',
    period: 'May 2026 - December 2026',
    location: 'Malang, East Java, Indonesia',
    summary: '',
    highlights: [
      'Contributed to the development of the official event website for HOLOGY 9.0, a national technology festival organized by the Faculty of Computer Science, Universitas Brawijaya, with 1,100+ participants across 400+ teams.',
      'Developed and maintained backend services using Go and Gin framework.',
      'Implemented backend functionalities to support event operations and participant interactions.',
      'Managed application deployment and server infrastructure to maintain website availability and reliability throughout the event.',
    ],
  },
  {
    id: 'pmk-daniel',
    organization: 'PMK Daniel - FILKOM UB',
    role: 'Design, Documentation, and Multimedia Staff',
    period: 'December 2024 - December 2026',
    location: 'Malang, East Java, Indonesia',
    summary: '',
    highlights: [
      'Designed visual content for organizational publications and social media.',
      'Created live reporting content to document and share organizational activities.',
      'Captured organizational events through photography and videography.',
      'Produced visual materials to support organizational communications and activities.',
    ],
  },
];

export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: 'indonesia-dengue-mlops',
    index: '01',
    name: 'Indonesia Dengue MLOps',
    year: '2026',
    repoFolder: 'indonesia-dengue-mlops',
    githubUrl: 'https://github.com/alberdjuniawan/indonesia-dengue-mlops',
    liveUrl: 'https://indengue.bccdev.id',
    image: '/images/projects/indonesia-dengue-mlops-v2.png',
    imageAlt: 'Indonesia Dengue Forecast console UI showing JAWA BARAT forecast, ingested SKDR and ERA5 groundtruth context, and 5-week trajectory',
    category: 'ai',
    categoryLabel: 'MLOps & Forecasting',
    role: 'End-to-End ML & Serving Architecture',
    summary:
      'Weekly dengue outbreak forecasting across 38 Indonesian provinces with DVC versioning, MLflow SLA gates, and load-balanced FastAPI + PyFunc serving.',
    problemSolved:
      'Combines Kemenkes SKDR PDF surveillance bulletins, Copernicus ERA5-Land climate NetCDF data, and BPS census counts into 21 lag/climate features (Champion Test R2: 0.9658, Holdout MAE: 13.67).',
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
    index: '02',
    name: 'VoteSystem',
    year: '2026',
    repoFolder: 'votesystem',
    githubUrl: 'https://github.com/alberdjuniawan/votesystem',
    image: '/images/projects/votesystem.png',
    imageAlt: 'VoteSystem live Grafana observability dashboard showing HTTP RPS, p95 latency, goroutines, and logs',
    category: 'systems',
    categoryLabel: 'Distributed Go Backend',
    role: 'Backend & Observability Engineering',
    summary:
      'Real-time voting platform in Go 1.26 with WebSocket room broadcasts, Redis sorted-set leaderboards, and end-to-end OpenTelemetry tracing.',
    problemSolved:
      'Eliminates polling bottlenecks on live ballot tallies while exporting metrics, logs, and distributed traces across Grafana, Loki, Tempo, and Prometheus.',
    stack: ['Go 1.26', 'Gin', 'PostgreSQL', 'Redis', 'MinIO', 'WebSocket', 'OpenTelemetry', 'k6'],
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
    index: '03',
    name: 'Titip.in API',
    year: '2026',
    repoFolder: 'titip-in-web',
    githubUrl: 'https://github.com/titip-in/titip-in-web',
    liveUrl: 'https://titipin.me',
    image: '/images/projects/titip-in-web.png',
    imageAlt: 'Titip.in API Explorer displaying semantic pgvector search endpoint, query parameters, and response schema',
    category: 'web',
    categoryLabel: 'Marketplace API & Vector Search',
    role: 'Backend API Architecture',
    summary:
      'Headless Laravel 13 marketplace backend featuring pgvector semantic search, WhatsApp OTP & Google OAuth, and async Redis queue workers.',
    problemSolved:
      'Replaces brittle keyword matching with Gemini embedding pgvector search while offloading OTP dispatch, item boosting, and auto-expiry jobs to Redis queues.',
    stack: ['Laravel 13', 'PHP 8.3', 'pgvector', 'Redis', 'MinIO', 'Sanctum', 'Scramble'],
    architecturePoints: [
      'Multi-factor authentication combining Sanctum tokens, Google OAuth 2.0, email verification, and WhatsApp OTP.',
      'Dedicated async queue workers generating Gemini embeddings for contextual /api/v1/search queries.',
      'Real-time view/click analytics, item boosting, tiered user system, and automated expiry closure.',
      'Flysystem S3 streaming to MinIO plus Dedoc Scramble OpenAPI docs deployed via GitHub Actions.',
    ],
    spanClass: 'lg:col-span-5',
  },
  {
    id: 'rag-notebook',
    index: '04',
    name: 'RAG Notebook',
    year: '2026',
    repoFolder: 'rag-notebook',
    githubUrl: 'https://github.com/alberdjuniawan/rag-notebook',
    image: '/images/projects/rag-notebook.png',
    imageAlt: 'RAG Notebook Streamlit Python UI showing indexed documents sidebar, Q&A answer, and expanded page citations',
    category: 'ai',
    categoryLabel: 'Durable Retrieval Pipeline',
    role: 'AI Systems & Workflow Design',
    summary:
      'Citation-grounded PDF Q&A pipeline routing document ingestion and retrieval through Inngest durable functions, Gemini embeddings, and Qdrant.',
    problemSolved:
      'Gives document queries traceable [n] per-page citations and retryable step observability instead of opaque one-off LLM calls.',
    stack: ['Python', 'FastAPI', 'Qdrant', 'Inngest', 'Gemini Embeddings', 'Streamlit'],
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
    index: '05',
    name: 'Anon Chat',
    year: '2026',
    repoFolder: 'anon-chat',
    githubUrl: 'https://github.com/alberdjuniawan/anon-chat',
    image: '/images/projects/anon-chat.png',
    imageAlt: 'Anon Chat live terminal session running Go Fiber v3, Redis persistence, REST JSON responses, and WebSocket hub events',
    category: 'systems',
    categoryLabel: 'Real-Time WebSocket Service',
    role: 'Go Service Design',
    summary:
      'Ephemeral anonymous chat server in Go (Fiber v3 + Redis + WebSocket) capping message rings at 50 entries with 24h TTL and XSS sanitization.',
    problemSolved:
      'Delivers zero-auth instant WebSocket broadcasts with strict clean-architecture domain boundaries, server-side HTML escaping, and Redis TTL storage.',
    stack: ['Go 1.25', 'Fiber v3', 'WebSocket', 'Redis', 'Docker'],
    architecturePoints: [
      'Layered internal structure separating domain entities, usecase validation, HTTP/WS handlers, and Redis repos.',
      'Ephemeral message ring capped at 50 entries with 24-hour TTL and rate-limiting middleware.',
      'Server-side HTML escaping on all incoming sender names and chat payloads before persistence.',
    ],
    spanClass: 'lg:col-span-6',
  },
  {
    id: 'vitatrack',
    index: '06',
    name: 'VitaTrack',
    year: '2026',
    repoFolder: 'vitatrack',
    githubUrl: 'https://github.com/alberdjuniawan/vitatrack',
    image: '/images/projects/vitatrack.png',
    imageAlt: 'VitaTrack dashboard displaying sleep duration, mood vs stress curves, physical activity, water intake, and weekly clinical insight',
    category: 'web',
    categoryLabel: 'Health & Wellness App',
    role: 'Full-Stack Laravel & React',
    summary:
      'Personal health and wellness tracker pairing daily mood, sleep, and hydration logs with weekly PHQ-9/GAD-7 screenings and Laravel AI insights.',
    problemSolved:
      'Brings daily habit logs and weekly clinical screening scores together inside Recharts dashboards with real-time Reverb updates.',
    stack: ['Laravel 13', 'React', 'Recharts', 'Laravel AI', 'Reverb', 'Sanctum'],
    architecturePoints: [
      'SPA entry served from Laravel with Vite React refresh, Recharts dashboards, and Sanctum-guarded /api routes.',
      'Daily mood, sleep, activity, and hydration logs plus weekly PHQ-9/GAD-7 mental health assessment scoring.',
      'Automated early-warning insight triggers and health article recommendations via Laravel AI and Reverb.',
    ],
    spanClass: 'lg:col-span-6',
  },
];

export const INITIAL_TOOLKIT: ToolkitColumn[] = [
  {
    id: 'skills-languages',
    heading: 'LLMOps & Languages',
    items: [
      'Large Language Model Operations (LLMOps)',
      'MLOps & AI Observability',
      'Go, Python, TypeScript',
      'Java, C++, PHP, SQL',
      'HTML & CSS',
    ],
  },
  {
    id: 'frameworks',
    heading: 'Libraries & Frameworks',
    items: [
      'Fiber, Gin, FastAPI, Express.js',
      'React, Next.js, Vite',
      'Laravel, Tailwind CSS, Framer Motion',
      'Prisma, Node.js, Pydantic',
      'OpenTelemetry',
    ],
  },
  {
    id: 'infra-databases',
    heading: 'Tools, Platforms & Databases',
    items: [
      'PostgreSQL, MySQL, MongoDB, SQL Server, Redis',
      'Docker, Docker Compose, Nginx, GitHub Actions, Jenkins',
      'Grafana, Prometheus, Loki, Tempo',
      'MinIO, Cloudflare, Azure, Linux, Git',
      'Google Colab, Jupyter Notebook, Kaggle, Postman',
    ],
  },
];

export const INITIAL_CERTIFICATIONS: string[] = [
  'Operasionalisasi LLM - AITF',
  'Intermediate Deep Learning - AITF',
  'Mastery In Deep Learning - AITF',
  'Rekayasa Aplikasi LLM Terapan AITF',
  'Associate Data Scientist + Python AITF',
];
