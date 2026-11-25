export type ProjectFolderId =
  | 'ai-systems'
  | 'full-stack'
  | 'creative-tech'
  | 'research-hardware';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  folderId: ProjectFolderId;
  summary: string;
  highlights: string[];
  techStack: string[];
  repoUrl?: string;
  liveUrl?: string;
  image?: string;
  badge?: string;
}

export interface ProjectFolder {
  id: ProjectFolderId;
  index: string;
  title: string;
  shortTitle: string;
  description: string;
  projects: ProjectItem[];
}

export const projects: ProjectItem[] = [
  {
    id: 'autoexpert',
    title: 'AutoExpert',
    subtitle: 'Symbolic Vehicle Diagnosis Expert System',
    folderId: 'ai-systems',
    summary:
      'Rule-based automotive and motorcycle diagnostic system built around a 55-rule knowledge base and deterministic multi-strategy inference.',
    highlights: [
      '55-rule knowledge base (20 motorcycle, 20 car, 15 maintenance) with TRUE / FALSE / UNKNOWN three-valued working memory',
      'Multi-pass forward chaining, recursive backward chaining, conflict resolution, and safety-critical escalation',
      '28 passing unit and integration tests across 10 predefined diagnostic scenarios',
    ],
    techStack: ['Python', 'FastAPI', 'React', 'Rule-Based Inference'],
    repoUrl: 'https://github.com/saransh-sh/autoexpert',
    liveUrl: 'https://autoexpert-navy.vercel.app/',
    image: '/images/projects/autoexpert.jpg',
    badge: '55 Rules · 28 Tests',
  },
  {
    id: 'kaizen-ai',
    title: 'Kaizen AI',
    subtitle: 'Smart Habit Planner',
    folderId: 'ai-systems',
    summary:
      'Habit and productivity web application combining streak tracking, visual analytics, focus timers, and AI-driven insights.',
    highlights: [
      'Habit tracking, streaks, activity history, and interactive Chart.js analytics dashboards',
      '25/5 Pomodoro timer, ambient focus mode, and AI insights/chat powered via OpenRouter',
      'Earned 1st Place Winner at the CodeCanvas National Hackathon',
    ],
    techStack: ['Python', 'FastAPI', 'JavaScript', 'Firebase', 'Chart.js', 'OpenRouter'],
    // Note: CV embeds /saransh-sh/v11.2 (404); /saransh-sh/v11 is the verified live Kaizen AI repo (CodeCanvas-CodeKaisen also live).
    repoUrl: 'https://github.com/saransh-sh/v11',
    badge: '1st Place · CodeCanvas',
  },
  {
    id: 'facesecure-edge',
    title: 'FaceSecureEdge',
    subtitle: 'Offline Facial Authentication',
    folderId: 'ai-systems',
    summary:
      'Offline mobile biometric verification prototype performing camera-based face processing, embedding extraction, and similarity matching on-device.',
    highlights: [
      'Camera-based face processing and liveness-oriented workflows using MediaPipe and MobileFaceNet on TensorFlow Lite',
      'Local biometric embeddings and similarity-based verification without cloud round-trips',
      'SQLite authentication-attempt logs paired with a mock synchronization workflow',
    ],
    techStack: [
      'React Native',
      'Expo',
      'MediaPipe',
      'MobileFaceNet',
      'TensorFlow Lite',
      'SQLite',
    ],
    repoUrl: 'https://github.com/saransh-sh/FaceSecureEdge',
    badge: 'Edge Biometrics',
  },
  {
    id: 'galiguide',
    title: 'GaliGuide',
    subtitle: 'Hyperlocal Vendor Discovery & Navigation',
    folderId: 'full-stack',
    summary:
      'Hyperlocal geospatial discovery platform empowering roadside vendors, hawkers, and local service providers without formal online listings.',
    highlights: [
      'Interactive Leaflet & OpenStreetMap discovery, geospatial filtering, and category/area search',
      'Vendor onboarding and management backed by PostgreSQL and Prisma',
      'JWT authentication, role-based access control, request validation, and 37 passing server tests',
    ],
    techStack: [
      'React',
      'TypeScript',
      'Node.js',
      'Express',
      'PostgreSQL',
      'Prisma',
      'Leaflet',
      'OpenStreetMap',
    ],
    repoUrl: 'https://github.com/saransh-sh/galiguide',
    liveUrl: 'https://galiguide-saranshlab.vercel.app/',
    image: '/images/projects/galiguide.png',
    badge: '37 Server Tests',
  },
  {
    id: 'aura-by-nandini',
    title: 'Aura by Nandini',
    subtitle: 'Full-Stack Fashion E-Commerce',
    folderId: 'full-stack',
    summary:
      'Full-stack fashion commerce platform pairing a React storefront with a modular, asynchronous FastAPI backend.',
    highlights: [
      'Modular FastAPI services covering auth, catalog, categories, inventory, variants, media, checkout, orders, payments, CMS, dashboards, users, and coupons',
      'Asynchronous SQLAlchemy/PostgreSQL persistence, Alembic migrations, Redis-backed rate limiting, and Celery task processing',
      'Integrated Razorpay checkout and payment lifecycle (public repository hosts frontend; backend repository is private)',
    ],
    techStack: [
      'React',
      'FastAPI',
      'PostgreSQL',
      'Redis',
      'Celery',
      'SQLAlchemy',
      'Razorpay',
    ],
    repoUrl: 'https://github.com/saransh-sh/aurabynandini_frontend_only',
    badge: 'Async FastAPI + Celery',
  },
  {
    id: 'imovies',
    title: 'IMovies',
    subtitle: 'Movie Ticket Booking Platform',
    folderId: 'full-stack',
    summary:
      'Full-stack cinema ticket booking platform with interactive seat selection and concurrency-safe atomic reservations.',
    highlights: [
      'Movie and showtime catalogues, interactive seat selection, JWT authentication, and booking management',
      'Conditional atomic seat updates in MongoDB/Mongoose to prevent double booking under concurrent requests',
      'Includes a dedicated integration-test plan for booking race-condition handling',
    ],
    techStack: ['React', 'Vite', 'Express.js', 'MongoDB', 'Mongoose', 'JWT'],
    repoUrl: 'https://github.com/saransh-sh/imovies',
    liveUrl: 'https://movies.saranshlab.com/',
    badge: 'Atomic Seat Locking',
  },
  {
    id: 'hostelhub',
    title: 'HostelHub',
    subtitle: 'Hostel Management System',
    folderId: 'full-stack',
    summary:
      'Campus hostel operations platform connecting student daily utilities with administrator reporting and maintenance workflows.',
    highlights: [
      'Student and administrator workflows for meal voting, credit wallets, and multilingual feedback',
      'Facility status tracking, maintenance request queues, and administrative analytics',
      'Built on Node.js, Express, and Firebase Firestore',
    ],
    techStack: ['Node.js', 'Express', 'Firebase Firestore', 'JavaScript'],
    repoUrl: 'https://github.com/saransh-sh/hhmain',
  },
  {
    id: 'hacktober-showcase',
    title: 'Hacktober Showcase',
    subtitle: 'Interactive Event Website',
    folderId: 'creative-tech',
    summary:
      'Static creative-coding event site built with WebGL dissolve shaders, scroll choreography, and an interactive Git simulator.',
    highlights: [
      'Custom Three.js & GLSL shader dissolve effect paired with GSAP ScrollTrigger parallax and Lenis smooth scroll',
      'Interactive in-browser Git simulator built for first-time open-source contributors',
      'Event countdown and responsive event schedule experience',
    ],
    techStack: ['Three.js', 'GLSL', 'GSAP', 'ScrollTrigger', 'Lenis', 'JavaScript'],
    repoUrl: 'https://github.com/saransh-sh/hacktober-showcase',
    liveUrl: 'https://saransh-sh.github.io/hacktober-showcase/',
    badge: 'WebGL + GLSL',
  },
  {
    id: 'tech-tombola',
    title: 'Tech Tombola',
    subtitle: 'Real-Time Event Game Engine',
    folderId: 'creative-tech',
    summary:
      'Technology-themed digital Tombola platform built with server-authoritative WebSockets for live university auditorium events.',
    highlights: [
      'Mobile participant interface, host/projector live display, and administrative workflows',
      'Server-authoritative game state, ticket integrity rules, and server-side win validation over WebSockets',
      'Designed for 400–500 simultaneous participants and deployed live at the Medi-Caps main auditorium',
    ],
    techStack: ['Bun', 'TypeScript', 'Fastify', 'React', 'PostgreSQL', 'WebSockets'],
    repoUrl: 'https://github.com/saransh-sh/TechTombola-muacm',
    image: '/images/projects/tech-tombola.png',
    badge: '400–500 Concurrent Users',
  },
  {
    id: 'microbial-fuel-cell',
    title: 'Microbial Fuel Cell (MFC) with IoT Integration',
    subtitle: 'Bio-Electrochemical Energy & Telemetry Prototype',
    folderId: 'research-hardware',
    summary:
      'Software and IoT telemetry integration for a microbial fuel-cell prototype harvesting electrical current from organic substrates.',
    highlights: [
      'Led software and IoT integration for an MFC prototype where electroactive microorganisms oxidize organic substrates in an anode chamber to generate current',
      'Integrated embedded hardware stack spanning Arduino Uno, ESP32, Raspberry Pi, and display modules',
      'Contributed to clearing Round 2 in both the Yukti Innovation Challenge and MSME Idea Hackathon 5.0',
    ],
    techStack: [
      'Arduino Uno',
      'ESP32',
      'Raspberry Pi',
      'Display Modules',
      'IoT Electronics',
    ],
    badge: 'Yukti & MSME Round 2',
  },
];

export const projectFolders: ProjectFolder[] = [
  {
    id: 'ai-systems',
    index: '01',
    title: 'AI & Intelligent Systems',
    shortTitle: 'AI Systems',
    description:
      'Symbolic diagnostic inference engines, AI-assisted productivity workflows, and offline edge biometric verification.',
    projects: projects.filter((p) => p.folderId === 'ai-systems'),
  },
  {
    id: 'full-stack',
    index: '02',
    title: 'Full-Stack Web Platforms',
    shortTitle: 'Full-Stack',
    description:
      'Production-minded commerce, hyperlocal geospatial discovery, concurrency-safe booking, and campus operations systems.',
    projects: projects.filter((p) => p.folderId === 'full-stack'),
  },
  {
    id: 'creative-tech',
    index: '03',
    title: 'Creative Tech & Real-Time',
    shortTitle: 'Creative & Real-Time',
    description:
      'Custom GLSL shader experiences, choreographed scroll interfaces, and server-authoritative WebSocket auditorium games.',
    projects: projects.filter((p) => p.folderId === 'creative-tech'),
  },
  {
    id: 'research-hardware',
    index: '04',
    title: 'Research & Hardware Systems',
    shortTitle: 'Research & IoT',
    description:
      'Bio-electrochemical energy prototypes combining Arduino Uno, ESP32, Raspberry Pi, and live display instrumentation.',
    projects: projects.filter((p) => p.folderId === 'research-hardware'),
  },
];

export function getProjectsByFolder(folderId: ProjectFolderId): ProjectItem[] {
  return projects.filter((project) => project.folderId === folderId);
}
