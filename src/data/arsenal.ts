export interface ArsenalCategory {
  id: string;
  index: string;
  title: string;
  items: string[];
}

export const arsenalCategories: ArsenalCategory[] = [
  {
    id: 'languages',
    index: '01',
    title: 'Languages',
    items: ['Python', 'TypeScript', 'JavaScript', 'Java', 'C++', 'HTML5', 'CSS3'],
  },
  {
    id: 'frontend-mobile',
    index: '02',
    title: 'Frontend & Mobile',
    items: [
      'React',
      'React Native',
      'Expo',
      'Vite',
      'Tailwind CSS',
      'Three.js & GLSL',
      'GSAP & Lenis',
      'Responsive UI',
    ],
  },
  {
    id: 'backend-apis',
    index: '03',
    title: 'Backend & APIs',
    items: [
      'Node.js',
      'Express.js',
      'FastAPI',
      'Bun',
      'Fastify',
      'REST API Design',
      'Authentication',
      'JWT',
      'RBAC',
    ],
  },
  {
    id: 'databases-caching',
    index: '04',
    title: 'Databases & Caching',
    items: [
      'PostgreSQL',
      'Redis',
      'MongoDB',
      'MySQL',
      'Firebase Firestore',
      'SQLite',
      'SQLAlchemy',
      'Prisma',
      'Mongoose',
      'Alembic',
    ],
  },
  {
    id: 'distributed-devops',
    index: '05',
    title: 'Distributed Systems & DevOps',
    items: [
      'Celery',
      'Kafka',
      'WebSockets',
      'Async Processing',
      'Docker',
      'Git',
      'GitHub',
      'GitHub Actions',
      'CI/CD Fundamentals',
    ],
  },
  {
    id: 'ai-automation',
    index: '06',
    title: 'AI & Automation',
    items: [
      'LLM API Integration',
      'AI Product Features',
      'Agentic Workflows',
      'n8n',
      'Hermes Workflows',
      'Symbolic Expert Systems',
      'OpenRouter',
    ],
  },
  {
    id: 'vision-iot',
    index: '07',
    title: 'Computer Vision & IoT',
    items: [
      'MediaPipe',
      'TensorFlow Lite',
      'MobileFaceNet',
      'Arduino Uno',
      'ESP32',
      'Raspberry Pi',
      'Display Modules',
      'Basic Electronics',
    ],
  },
];

export const developerTools: string[] = [
  'Google Antigravity',
  'OpenAI Codex',
  'Claude Code',
  'OpenCode',
];
