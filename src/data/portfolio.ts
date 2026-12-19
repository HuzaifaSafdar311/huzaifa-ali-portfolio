export type PageRoute = 'home' | 'projects' | 'experience' | 'education' | 'contact';

export type ProjectCategory = 'all' | 'ai-ml' | 'full-stack' | 'pipelines';

export type TimelineCategory = 'all' | 'work' | 'project' | 'education';

export interface ProjectItem {
  id: string;
  title: string;
  meta: string;
  summary: string;
  categories: Array<Exclude<ProjectCategory, 'all'>>;
  cardTags: string[];
  modalTags: string[];
  architecture: string;
  outcome: string;
  githubUrl: string;
}

export interface TimelineItem {
  index: string;
  period: string;
  type: Exclude<TimelineCategory, 'all'>;
  typeLabel: string;
  org: string;
  title: string;
  description?: string;
  bullets?: string[];
  tags?: string[];
}

export interface EducationItem {
  index: string;
  institution: string;
  period: string;
  degree: string;
  description: string;
  icon: 'graduation' | 'book';
}

export interface CertificationItem {
  index: string;
  title: string;
  issuer: string;
}

export const PROFILE = {
  initials: 'HS',
  name: 'Huzaifa Safdar',
  title: 'AI/ML Engineer & Full-Stack Developer',
  resumeSubtitle: 'AI/ML Engineer | Full-Stack Developer',
  location: 'Faisalabad, Pakistan',
  phone: '+92 333 2536123',
  phoneHref: 'tel:+923332536123',
  email: 'huzaifasafdar310@gmail.com',
  linkedinUrl: 'https://linkedin.com/in/huzaifaali-',
  linkedinDisplay: 'linkedin.com/in/huzaifaali-',
  githubUrl: 'https://github.com/HuzaifaSafdar311',
  githubReposUrl: 'https://github.com/HuzaifaSafdar311?tab=repositories',
  githubDisplay: 'github.com/HuzaifaSafdar311',
  portfolioUrl: 'https://huzaifasafdar310-portfolio.vercel.app',
  portfolioDisplay: 'huzaifasafdar310-portfolio.vercel.app',
  heroSummary:
    'Shipping LLM-powered systems—RAG, agentic backends, async data pipelines, and computer vision—with Python, FastAPI, and React. Seeking a Software Engineering internship.',
  resumeSummary:
    'AI/ML engineer who ships LLM-powered systems: RAG, agentic backends, async data pipelines and computer vision. Strong in Python, FastAPI and React, with measurable results and accuracy-tested releases. Seeking a Software Engineering internship.',
};

export const HERO_METRICS = [
  { label: 'Statutes', value: '3,800+' },
  { label: 'RAG chunks', value: '118,000+' },
  { label: 'Async crawl', value: '24 boards' },
];

export const STACK_MARQUEE = [
  'Python',
  'TypeScript',
  'FastAPI',
  'React',
  'Next.js',
  'PyTorch',
  'Transformers',
  'Groq',
  'Claude',
  'Gemini',
  'YOLOv8',
  'OpenCV',
  'Docker',
  'SQLite FTS5',
];

export const FOOTER_MARQUEE = [
  'Huzaifa Safdar',
  'Faisalabad, Pakistan',
  'AI/ML Engineer & Full-Stack Developer',
  'Seeking SWE Internship',
];

export const SERVICE_TILES: Array<{
  title: string;
  description: string;
  category: Exclude<ProjectCategory, 'all'>;
  featured?: boolean;
}> = [
  {
    title: 'AI / ML',
    description:
      'Hybrid RAG retrieval, agentic AI workflows, RLHF reward modeling, and computer vision pipelines with PyTorch, HuggingFace Transformers, YOLOv8, OpenCV, Groq, Claude, and Gemini.',
    category: 'ai-ml',
    featured: true,
  },
  {
    title: 'Full stack development',
    description:
      'Production backends and typed web interfaces built with FastAPI, NestJS, Prisma, React, and Next.js.',
    category: 'full-stack',
  },
  {
    title: 'Async pipelines & tools',
    description:
      'High-throughput crawling, Celery/Redis workers, FFmpeg media automation, and Chrome Extensions.',
    category: 'pipelines',
  },
];

export const DIRECTORY_TILES: Array<{
  index: string;
  title: string;
  description: string;
  cta: string;
  route: Exclude<PageRoute, 'home'>;
}> = [
  {
    index: '01',
    title: 'Projects & Case Studies',
    description:
      'Filterable showcase of 6 shipped systems—Qanoon Saathi, PrefLearn, NexERP, ClipForge, JobFinder v3.0, and Infographic Gen—with architecture details.',
    cta: 'Open Projects',
    route: 'projects',
  },
  {
    index: '02',
    title: 'Work Experience Timeline',
    description:
      'Chronological roles at Tech Soul AI and DecodeLabs with measurable shipping outcomes and full-stack delivery notes.',
    cta: 'View Timeline',
    route: 'experience',
  },
  {
    index: '03',
    title: 'Education & Certifications',
    description:
      'B.S. in Computer Science at University of Agriculture, Faisalabad, ICS at PGC, and 6 verified credentials from DeepLearning.AI, Hugging Face, and Google Cloud.',
    cta: 'View Credentials',
    route: 'education',
  },
  {
    index: '04',
    title: 'Contact & Hire Me',
    description:
      'Direct email, phone, GitHub, LinkedIn, and a structured Hire Me inquiry form for internships or AI/full-stack roles.',
    cta: 'Get in Touch',
    route: 'contact',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'qanoon-saathi',
    title: 'Qanoon Saathi',
    meta: 'AI Legal Assistant for Pakistan · Sep 2026',
    summary:
      'Scraped and indexed 3,800+ statutes across 12 government portals into 118,000+ semantic chunks using 384-dim dense embeddings and SQLite FTS5. A multi-stage Groq pipeline delivers grounded English/Urdu RTL citations and refuses out-of-corpus queries.',
    categories: ['ai-ml'],
    cardTags: ['Python', 'SQLite FTS5', 'Groq'],
    modalTags: ['Python', 'FastAPI', 'SQLite FTS5', 'sentence-transformers', 'Groq'],
    architecture:
      'Scraped 12 government portals, chunked 3,800+ statutes into 118,000+ semantic segments, and combined 384-dim sentence-transformer embeddings with SQLite FTS5 BM25 search behind a multi-stage Groq synthesis pipeline.',
    outcome:
      'Delivers grounded English and Urdu RTL statutory citations while refusing out-of-corpus queries.',
    githubUrl: PROFILE.githubReposUrl,
  },
  {
    id: 'preflearn',
    title: 'PrefLearn',
    meta: 'Self-Improving Chatbot · Feb – Apr 2026',
    summary:
      'Static chatbots repeat mistakes when they ignore user feedback. PrefLearn trains a DistilBERT reward model with Bradley-Terry ranking loss on human A/B votes to select the best of N Llama 3.3 70B candidates.',
    categories: ['ai-ml'],
    cardTags: ['PyTorch', 'Transformers', 'FastAPI'],
    modalTags: ['PyTorch', 'Transformers', 'DistilBERT', 'FastAPI', 'Llama 3.3 70B'],
    architecture:
      'Trained a DistilBERT reward model using Bradley-Terry pairwise ranking loss on human A/B preference votes, then integrated it into a FastAPI inference loop selecting the best of N Llama 3.3 70B candidates.',
    outcome:
      'Continuously aligns response quality with user feedback without full-model fine-tuning.',
    githubUrl: PROFILE.githubReposUrl,
  },
  {
    id: 'nexerp',
    title: 'NexERP',
    meta: 'Multi-Tenant SaaS ERP',
    summary:
      'Built a textile-to-retail multi-tenant ERP backed by a 46-model Prisma schema. Hardened tenant security, fixed request idempotency across critical billing paths, and expanded automated test coverage.',
    categories: ['full-stack'],
    cardTags: ['NestJS', 'Next.js 15', 'Prisma'],
    modalTags: ['NestJS', 'Next.js 15', 'Prisma', 'TypeScript', 'PostgreSQL'],
    architecture:
      'Architected a textile-to-retail multi-tenant ERP with a 46-model Prisma schema, NestJS API modules, and a Next.js 15 frontend with tenant isolation and billing idempotency.',
    outcome:
      'Eliminated duplicate billing edge cases and stabilized multi-tenant data boundaries.',
    githubUrl: PROFILE.githubReposUrl,
  },
  {
    id: 'clipforge',
    title: 'ClipForge',
    meta: 'AI Video Clipping Pipeline · Jun – Aug 2026',
    summary:
      'Editing long-form videos into short vertical clips takes hours of manual scrubbing. ClipForge transcribes with faster-whisper, detects highlights via Groq, renders captioned clips in FFmpeg, and auto-uploads to YouTube Shorts.',
    categories: ['pipelines'],
    cardTags: ['Flask', 'faster-whisper', 'FFmpeg'],
    modalTags: ['Flask', 'faster-whisper', 'Groq', 'FFmpeg', 'YouTube API'],
    architecture:
      'Transcribes audio with faster-whisper, identifies high-signal segments via Groq, burns in styled captions and vertical framing with FFmpeg, and publishes to YouTube Shorts.',
    outcome:
      'Turns hours of manual video scrubbing and captioning into a single automated pipeline.',
    githubUrl: PROFILE.githubReposUrl,
  },
  {
    id: 'jobfinder',
    title: 'JobFinder v3.0',
    meta: 'Async Job Discovery · Jul – Aug 2026',
    summary:
      'Crawls 24 job boards concurrently in under 65 seconds using FastAPI and httpx, strips 66% of duplicate postings via RapidFuzz, and scores role relevance with Groq Llama 3.1.',
    categories: ['pipelines'],
    cardTags: ['FastAPI', 'httpx', 'Groq'],
    modalTags: ['FastAPI', 'httpx', 'asyncio', 'RapidFuzz', 'Groq'],
    architecture:
      'Async FastAPI + httpx crawler querying 24 job boards concurrently, deduplicating listings with RapidFuzz fuzzy matching, and ranking role relevance with Groq Llama 3.1.',
    outcome:
      'Completes full 24-board crawls in under 65 seconds and removes 66% of duplicate postings.',
    githubUrl: PROFILE.githubReposUrl,
  },
  {
    id: 'infographic-gen',
    title: 'Infographic Gen',
    meta: 'Chrome Extension · Aug 2026',
    summary:
      'Turns LinkedIn posts into clean visual summaries in one click. Extracts key concepts with Gemini, fetches icons concurrently via asyncio.gather, and renders graphics server-side with Pillow.',
    categories: ['ai-ml', 'pipelines'],
    cardTags: ['Chrome Ext', 'Gemini', 'FastAPI'],
    modalTags: ['Chrome Extension', 'Gemini', 'FastAPI', 'asyncio', 'Pillow'],
    architecture:
      'Chrome extension paired with a FastAPI backend: extracts key concepts via Gemini, fetches icons concurrently with asyncio.gather, and composites PNG graphics with Pillow.',
    outcome:
      'Converts dense LinkedIn posts into shareable visual summaries in one click.',
    githubUrl: PROFILE.githubReposUrl,
  },
];

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    index: '01',
    period: 'Internship · Work',
    type: 'work',
    typeLabel: 'Work',
    org: 'Tech Soul AI · Full-Stack & AI',
    title: 'Full Stack Intern',
    bullets: [
      'Shipped AI-powered product features end to end, connecting FastAPI backends to React and Next.js frontends.',
      'Integrated LLM APIs into production workflows with structured prompt design, response handling, and fallback logic.',
      'Designed REST APIs and database schemas while collaborating in Git-based code review and iterative delivery cycles.',
    ],
    tags: ['FastAPI', 'React / Next.js', 'LLM APIs'],
  },
  {
    index: '02',
    period: 'Sep 2026 · Project',
    type: 'project',
    typeLabel: 'Project',
    org: 'AI Legal Assistant for Pakistan',
    title: 'Qanoon Saathi',
    description:
      'Scraped and indexed 3,800+ statutes from 12 government legal portals into 118,000+ semantic chunks using 384-dim dense embeddings and SQLite FTS5. A multi-stage Groq pipeline synthesizes grounded English/Urdu RTL citations and refuses out-of-corpus queries.',
    tags: ['Python', 'SQLite FTS5', 'Groq'],
  },
  {
    index: '03',
    period: 'Sep 2026 – Mar 2030',
    type: 'education',
    typeLabel: 'Education',
    org: 'University of Agriculture, Faisalabad',
    title: 'B.S. in Computer Science',
    description:
      'Undergraduate degree in Faisalabad, Pakistan focused on algorithms, data structures, database systems, and applied machine learning.',
  },
  {
    index: '04',
    period: 'Jun – Aug 2026 · Project',
    type: 'project',
    typeLabel: 'Project',
    org: 'AI Video Clipping Pipeline',
    title: 'ClipForge',
    description:
      'Automated long-form video repurposing by transcribing with faster-whisper, detecting highlights via Groq, rendering captioned vertical clips in FFmpeg, and uploading directly to YouTube Shorts.',
    tags: ['Flask', 'faster-whisper', 'FFmpeg'],
  },
  {
    index: '05',
    period: 'Feb – Apr 2026 · Project',
    type: 'project',
    typeLabel: 'Project',
    org: 'Self-Improving RLHF Chatbot',
    title: 'PrefLearn',
    description:
      'Trained a DistilBERT reward model with Bradley-Terry pairwise ranking loss on human A/B votes to select the best of N Llama 3.3 70B candidate responses.',
    tags: ['PyTorch', 'Transformers', 'FastAPI'],
  },
  {
    index: '06',
    period: 'Mar – Jun 2024 · Remote',
    type: 'work',
    typeLabel: 'Work',
    org: 'DecodeLabs · 6 Months',
    title: 'AI/ML Intern',
    description:
      'Built a cosine-similarity recommendation engine end to end, shipping the scoring backend as a production React feature.',
    tags: ['Python', 'Cosine Similarity', 'React'],
  },
  {
    index: '07',
    period: 'Mar 2024 – Feb 2026',
    type: 'education',
    typeLabel: 'Education',
    org: 'Punjab Group of Colleges',
    title: 'ICS Intermediate · Computer Science',
    description:
      'Intermediate studies in computer science, mathematics, and physics with a foundation in programming.',
  },
];

export const TIMELINE_STATS = [
  {
    value: '02',
    label: 'Engineering Internships',
    description: 'Full-stack AI delivery at Tech Soul AI and ML recommendations at DecodeLabs.',
  },
  {
    value: '06',
    label: 'Shipped Systems',
    description: 'Production RAG, RLHF, multi-tenant ERP, and async automation pipelines.',
  },
  {
    value: '06',
    label: 'Verified Credentials',
    description: 'DeepLearning.AI, Hugging Face, Google Cloud, Tata, Microsoft, and LinkedIn.',
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    index: '01',
    institution: 'University of Agriculture, Faisalabad',
    period: 'Sep 2026 – Mar 2030',
    degree: 'B.S. in Computer Science',
    description:
      'Faisalabad, Pakistan. Focused on algorithms, data structures, databases, and applied machine learning systems.',
    icon: 'graduation',
  },
  {
    index: '02',
    institution: 'Punjab Group of Colleges',
    period: 'Mar 2024 – Feb 2026',
    degree: 'ICS Intermediate · Computer Science',
    description:
      'Intermediate studies in computer science, mathematics, and physics with a foundation in programming.',
    icon: 'book',
  },
];

export const CERTIFICATION_ITEMS: CertificationItem[] = [
  {
    index: '01',
    title: 'Supervised Machine Learning: Regression and Classification',
    issuer: 'DeepLearning.AI',
  },
  {
    index: '02',
    title: 'Tata GenAI-Powered Data Analytics Job Simulation',
    issuer: 'Tata',
  },
  {
    index: '03',
    title: 'AI Agents Course',
    issuer: 'Hugging Face',
  },
  {
    index: '04',
    title: 'Develop Generative AI Applications: Get Started',
    issuer: 'Google Cloud',
  },
  {
    index: '05',
    title: 'What Is Generative AI?',
    issuer: 'LinkedIn Learning',
  },
  {
    index: '06',
    title: 'Describe Cloud Computing',
    issuer: 'Microsoft',
  },
];

export const TECHNICAL_SKILLS = [
  { label: 'Languages', items: 'Python, TypeScript, JavaScript, SQL, C++' },
  {
    label: 'AI/ML',
    items:
      'LLM applications, RAG, hybrid retrieval (dense + BM25/FTS5), agentic AI (ReAct, smolagents), RLHF/reward modeling, PyTorch, HuggingFace Transformers, sentence-transformers, YOLOv8, OpenCV',
  },
  { label: 'LLM APIs', items: 'Groq (Llama), Claude, Gemini' },
  {
    label: 'Backend',
    items: 'FastAPI, NestJS, Flask, Node.js, Celery, Redis, httpx, asyncio, REST APIs, Prisma, SQLite',
  },
  { label: 'Frontend', items: 'React, Next.js, Tailwind CSS, Chrome Extensions' },
  {
    label: 'Tools',
    items: 'Git/GitHub, Docker, Supabase, Cloudflare R2, FFmpeg, Semgrep, Bandit, Vercel',
  },
];

export const RESUME_EXPERIENCE = [
  {
    role: 'Tech Soul — AI Full Stack Intern',
    meta: '6 months · Pakistan',
    bullets: [
      'Shipped AI-powered features end to end, connecting FastAPI backends to React/Next.js frontends.',
      'Integrated LLM APIs into product workflows, including prompt design, response handling and fallback logic.',
      'Designed REST APIs and database schemas; worked in Git-based workflows with code review and iterative delivery.',
    ],
  },
  {
    role: 'DecodeLabs — AI/ML Intern',
    meta: 'Mar 2024 – Jun 2024 · Remote',
    bullets: [
      'Built a cosine-similarity recommendation engine end to end, shipping the scoring backend as a production React feature.',
    ],
  },
];

export const RESUME_PROJECTS = [
  {
    title: 'Qanoon Saathi – AI Legal Assistant for Pakistan',
    period: 'Sep 2026',
    stack: 'Python, FastAPI, SQLite FTS5, sentence-transformers, Groq',
    bullets: [
      'Scraped and indexed 3,800+ statutes from 12 government legal portals; built hybrid retrieval (384-dim dense embeddings + SQLite FTS5) over 118,000+ semantic chunks.',
      'Designed a multi-stage LLM pipeline (query expansion, hybrid retrieval, grounded synthesis with statutory citations) with English/Urdu support and RTL layout.',
      'Ran an accuracy audit across criminal, family, inheritance and tenancy law, fixing citation mismatches and hallucinations; system declines out-of-corpus queries instead of guessing.',
    ],
  },
  {
    title: 'PrefLearn – Self-Improving Chatbot via RLHF-lite',
    period: 'Feb 2026 – Apr 2026',
    stack: 'PyTorch, HuggingFace Transformers, FastAPI, React, SQLite',
    bullets: [
      'Trained a DistilBERT reward model (Bradley-Terry ranking loss) on human A/B votes to pick the best of N Llama 3.3 70B candidates.',
    ],
  },
  {
    title: 'NexERP – Multi-Tenant SaaS ERP',
    period: '2026',
    stack: 'NestJS, Next.js 15, Prisma, Turborepo',
    bullets: [
      'Built a textile-to-retail ERP with a 46-model Prisma schema; hardened security, fixed idempotency, expanded tests.',
    ],
  },
  {
    title: 'ClipForge – AI Video Clipping Pipeline',
    period: 'Jun 2026 – Aug 2026',
    stack: 'Flask, Groq, faster-whisper, FFmpeg',
    bullets: [
      'Detects highlights in long videos, generates captioned vertical clips, auto-uploads to YouTube Shorts.',
    ],
  },
];

export const RESUME_CERTIFICATIONS_SUMMARY =
  'Supervised Machine Learning: Regression and Classification (DeepLearning.AI) · Tata GenAI-Powered Data Analytics Job Simulation · AI Agents Course (Hugging Face) · Develop Generative AI Applications: Get Started · What Is Generative AI? · Describe Cloud Computing';

export const HELP_AREAS = [
  {
    index: '01',
    title: 'SWE & AI/ML Internships',
    description: 'Production Python, FastAPI, TypeScript, and React delivery with tested releases.',
  },
  {
    index: '02',
    title: 'RAG & Agentic Pipelines',
    description: 'Hybrid dense + BM25 search, grounded citations, and multi-stage LLM workflows.',
  },
  {
    index: '03',
    title: 'Full-Stack Web Apps',
    description: 'Multi-tenant NestJS, Next.js, Prisma, and async scraping/media automation.',
  },
];
