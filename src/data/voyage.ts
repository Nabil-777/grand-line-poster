export interface IslandStation {
  id: string;
  numeral: string;
  seaZone: string;
  title: string;
  role: string;
  location: string;
  period: string;
  image: string;
  accent: string;
  summary: string;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
}

export interface DevilFruit {
  id: string;
  name: string;
  fruitClass: string;
  element: string;
  domain: string;
  image: string;
  accent: string;
  lore: string;
  skills: string[];
}

export const CAPTAIN = {
  name: 'Nabil Baghoughi',
  epithet: 'Captain of the Grand Stack',
  role: 'Full-Stack Software Engineer',
  bounty: '1,337,777,000-',
  location: 'Casablanca, Morocco',
  phone: '+212 708 269 104',
  email: 'nabilbaghoughi3@gmail.com',
  website: 'https://nabilbaghoughi.tech',
  websiteLabel: 'nabilbaghoughi.tech',
  github: 'https://github.com/Nabil-777',
  githubLabel: 'github.com/Nabil-777',
  linkedin: 'https://linkedin.com/in/nabilbaghoughi',
  linkedinLabel: 'linkedin.com/in/nabilbaghoughi',
  languages: ['Arabic (Native)', 'English (B2)', 'French (B1)'],
  logStats: [
    { value: '1337 / 42 Network', detail: 'Software Engineering · UM6P', accent: '#10b981' },
    { value: '15+ Enterprise APIs', detail: 'ADS SaaS · Keycloak SSO/RBAC', accent: '#f5c451' },
    { value: '193 Passing Tests', detail: '100% Automated CI/CD Pass', accent: '#f97316' },
    { value: '23+ Live Scrapers', detail: 'JobRadar Multi-LLM & AES-256', accent: '#a855f7' },
  ],
};

export const ISLANDS: IslandStation[] = [
  {
    id: 'usmba',
    numeral: 'I',
    seaZone: 'East Blue Origin',
    title: 'USMBA Taza',
    role: 'B.Sc. in Mathematical & Computer Sciences',
    location: 'Polydisciplinary Faculty of Taza, Morocco',
    period: 'Sep 2022 – Jun 2025',
    image: '/assets/island-usmba.png',
    accent: '#38bdf8',
    summary:
      'Forged rigorous analytical foundations in discrete mathematics, linear algebra, algorithms, and computer science theory.',
    highlights: [
      'Completed Bachelor of Science in Mathematical and Computer Sciences at Sidi Mohamed Ben Abdellah University (USMBA).',
      'Built strong theoretical grounding in algorithms, data structures, relational database theory, and computational mathematics.',
    ],
    stack: ['Mathematics', 'Algorithms', 'Data Structures', 'SQL', 'C'],
  },
  {
    id: 'school-1337',
    numeral: 'II',
    seaZone: 'Grand Line Crucible',
    title: '1337 / 42 Benguerir',
    role: 'Software Engineering · 42 Network (UM6P)',
    location: 'Benguerir, Morocco',
    period: 'Oct 2022 – Present',
    image: '/assets/island-1337.png',
    accent: '#10b981',
    summary:
      'Peer-to-peer systems mastery through low-level C++ networking, isolated Linux/Docker infrastructure, and real-time web engineering.',
    highlights: [
      'ft_irc: Single-threaded non-blocking C++98 TCP/IP IRC server handling 100+ concurrent clients via POSIX poll() multiplexing.',
      'ft_transcendence: Real-time multiplayer full-stack platform with Django REST, PostgreSQL, WebSockets (<200ms sync), and OAuth2 + 2FA.',
      'Inception: 4-container isolated Docker Compose stack on Linux with Nginx TLS 1.3 reverse proxy, private bridge networking, and reproducible shell setup.',
    ],
    stack: ['C++98 Sockets', 'Docker & TLS 1.3', 'Django REST', 'WebSockets', 'Linux / Bash'],
  },
  {
    id: 'jobradar',
    numeral: 'III',
    seaZone: 'New World Flagship',
    title: 'JobRadar v2.0 AI',
    role: 'Multi-LLM Job Intelligence & Automation Platform',
    location: 'Production · Vercel + Railway',
    period: 'Live Production System',
    image: '/assets/island-jobradar.png',
    accent: '#a855f7',
    summary:
      'Production web and AI intelligence platform aggregating 23+ live job-board scrapers with encrypted Multi-LLM orchestration.',
    highlights: [
      'Aggregated 23+ live job-board scrapers with OpenAPI 3.1/Swagger docs, Pino structured logging, rate limiting, and bilingual EN/FR analytics dashboards.',
      'Architected a Multi-LLM orchestration layer (Groq, Gemini, OpenAI-compatible APIs) with prompt-injection defense and an AES-256-GCM encrypted BYOK key vault.',
      'Verified by 193 automated unit & integration tests (100% pass rate), containerized in Docker on Railway behind Vercel reverse-proxy rewrites with GitHub CI/CD.',
    ],
    stack: ['Multi-LLM', 'SvelteKit 5', 'Node.js / Express', 'Python', 'AES-256-GCM', 'Docker'],
    liveUrl: 'https://job-radar-five-lake.vercel.app',
  },
  {
    id: 'ads',
    numeral: 'IV',
    seaZone: 'Yonko Citadel',
    title: 'ADS · Ahlan Digital',
    role: 'Full-Stack Software Engineer Intern',
    location: 'Casablanca, Morocco',
    period: 'Jan 2026 – Jun 2026',
    image: '/assets/island-ads.png',
    accent: '#f5c451',
    summary:
      'Engineered and shipped a multi-role enterprise Timesheet & Billing SaaS platform across 15+ REST API endpoints and centralized SSO.',
    highlights: [
      'Shipped multi-role enterprise Timesheet & Billing SaaS (Next.js, Tailwind CSS, NestJS, TypeScript) across Admin, Manager, and Employee roles, automating 100% of approvals and billing exports.',
      'Integrated centralized Keycloak SSO (OIDC/OAuth2) and granular RBAC middleware achieving 100% authenticated route protection with zero unauthorized cross-role access.',
      'Designed 10+ normalized PostgreSQL tables and indexed relational queries via Prisma ORM with 100% peer-reviewed PR coverage and zero release regressions.',
    ],
    stack: ['Next.js', 'NestJS', 'TypeScript', 'Keycloak SSO', 'Prisma ORM', 'PostgreSQL'],
  },
];

export const DEVIL_FRUITS: DevilFruit[] = [
  {
    id: 'frontend',
    name: 'Front-Front no Mi',
    fruitClass: 'Logia',
    element: 'Lightning UI',
    domain: 'Frontend & Interactive Web',
    image: '/assets/fruit-frontend.png',
    accent: '#38bdf8',
    lore: 'Grants high-velocity mastery over reactive component architectures, server-rendered apps, and fluid responsive interfaces.',
    skills: ['Next.js', 'React', 'TypeScript', 'SvelteKit 5', 'Tailwind CSS', 'JavaScript (ES6+)', 'HTML5 / CSS3'],
  },
  {
    id: 'backend',
    name: 'API-API no Mi',
    fruitClass: 'Paramecia',
    element: 'Forge Flame',
    domain: 'Backend & Systems Core',
    image: '/assets/fruit-backend.png',
    accent: '#f97316',
    lore: 'Forges resilient multi-role REST APIs, typed service layers, and low-level non-blocking network servers under heavy load.',
    skills: ['Node.js', 'NestJS', 'Express.js', 'Python', 'FastAPI', 'Django REST', 'C / C++98', 'Zod'],
  },
  {
    id: 'database',
    name: 'Vault-Vault no Mi',
    fruitClass: 'Mythical Zoan',
    element: 'Jade Vault',
    domain: 'Databases & Zero-Trust Auth',
    image: '/assets/fruit-database.png',
    accent: '#10b981',
    lore: 'Locks down normalized relational schemas and enterprise identity perimeters with zero unauthorized cross-role paths.',
    skills: ['PostgreSQL', 'Prisma ORM', 'SQLite / MySQL', 'Supabase', 'Keycloak SSO', 'OIDC / OAuth2', 'RBAC & JWT', 'AES-256-GCM'],
  },
  {
    id: 'devops',
    name: 'Cloud-Cloud no Mi',
    fruitClass: 'Logia',
    element: 'Ocean Infra',
    domain: 'Containers, Cloud & CI/CD',
    image: '/assets/fruit-devops.png',
    accent: '#3b82f6',
    lore: 'Commands reproducible Docker fleets, TLS 1.3 reverse proxies, persistent cloud volumes, and automated GitHub delivery pipelines.',
    skills: ['Docker', 'Docker Compose', 'Linux (Ubuntu/Debian)', 'Nginx (HTTPS/TLS)', 'Vercel', 'Railway', 'GitHub Actions', 'Bash'],
  },
  {
    id: 'ai',
    name: 'Astro-AI no Mi',
    fruitClass: 'Mythical Zoan',
    element: 'Cosmic Nika',
    domain: 'Multi-LLM & Real-Time Systems',
    image: '/assets/fruit-ai.png',
    accent: '#a855f7',
    lore: 'Orchestrates multi-provider LLMs with prompt-injection defenses, RAG workflows, live WebSockets, and structured observability.',
    skills: ['Multi-LLM Orchestration', 'RAG', 'Prompt Security', 'OpenAPI 3.1', 'WebSockets', 'Pino Logging', 'Rate Limiting'],
  },
  {
    id: 'qa',
    name: 'Haki-QA no Mi',
    fruitClass: 'Armament',
    element: 'Iron Precision',
    domain: 'Testing, Coverage & Agile',
    image: '/assets/fruit-qa.png',
    accent: '#f5c451',
    lore: 'Hardens every release with 193 automated unit, integration, and end-to-end tests so regressions never reach production.',
    skills: ['Vitest', 'Playwright E2E', 'Supertest', 'Node Test Runner', 'c8 Code Coverage', 'Git / PR Reviews', 'Agile / Scrum'],
  },
];
