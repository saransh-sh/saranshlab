// ============================================================================
// content.ts — Single source of truth for all portfolio data
// ============================================================================

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  features: string[];
  techStack: string[];
  achievement?: string;
  achievementDetail?: string;
  github?: string;
  live?: string;
  role?: string;
  image?: string;
}

export interface Hackathon {
  id: string;
  title: string;
  achievement: string;
  level: 'winner' | 'selected' | 'qualified' | 'participant';
  description: string;
  organizer?: string;
  icon: string;
}

export interface Experience {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  description: string;
  responsibilities: string[];
  current: boolean;
}

export interface SkillNode {
  id: string;
  name: string;
  category: 'language' | 'framework' | 'tool' | 'concept';
  icon?: string;
  description?: string;
  relatedProjects?: string[];
  connections?: string[];
}

export interface Repository {
  name: string;
  description: string;
  language: string;
  languageColor: string;
  stars: number;
  forks: number;
  url: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

// ============================================================================
// Personal Information
// ============================================================================

export const personalInfo = {
  name: 'Saransh Sharma',
  firstName: 'Saransh',
  lastName: 'Sharma',
  roles: [
    'Full Stack Developer',
    'AI Engineer',
    'Startup Co-Founder',
    'Tech Head — MUACM',
    'Backend Architect',
    'Creative Developer',
  ],
  location: 'Indore, Madhya Pradesh, India',
  university: 'Medicaps University, Indore',
  degree: 'B.Tech Computer Science Engineering',
  expectedGraduation: 'May 2028',
  cgpa: '7.71',
  email: 'ssaransh.sharmaa@gmail.com',
  bio: `I'm a Computer Science student who builds production-ready software from day one. My focus spans Full Stack Development, AI-powered applications, and backend engineering — the kind of software that solves real problems at real scale.`,
  philosophy: `I don't wait until I'm ready — I build until I am.`,
  openTo: [
    'Software Engineering Internships (Backend / Full-Stack)',
    'AI/ML & Agentic AI Projects',
    'Open Source Contributions',
    'Hackathons & Research Collaborations',
  ],
};

// ============================================================================
// Social Links
// ============================================================================

export const socialLinks: SocialLink[] = [
  {
    name: 'GitHub',
    url: 'https://github.com/saransh-sh',
    icon: 'github',
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/saransh-sharma281106',
    icon: 'linkedin',
  },
  {
    name: 'Email',
    url: 'mailto:ssaransh.sharmaa@gmail.com',
    icon: 'mail',
  },
];

// ============================================================================
// Projects
// ============================================================================

export const projects: Project[] = [
  {
    id: 'kaizen-ai',
    title: 'Kaizen AI',
    tagline: 'AI-Powered Habit Intelligence Platform',
    description:
      'A gamified, AI-assisted habit tracking platform that helps users build productive habits using intelligent insights, analytics dashboards, and a productivity chatbot — built end-to-end and won 1st Place at CodeCanvas National Hackathon.',
    features: [
      'AI productivity assistant powered by OpenRouter API',
      'Chart.js analytics with habit heatmaps',
      'Streak-based gamification and leaderboards',
      'Firebase Authentication with Firestore real-time sync',
      'Mobile-responsive interface',
      'Personalized AI suggestions for habit improvement',
    ],
    techStack: ['HTML', 'CSS', 'JavaScript', 'Python', 'FastAPI', 'Firebase', 'Firestore', 'Chart.js', 'OpenRouter API', 'Render'],
    achievement: '🏆 1st Place — CodeCanvas National Hackathon',
    achievementDetail: 'Competed against 50–60 teams nationally',
    github: 'https://github.com/saransh-sh/CodeCanvas-CodeKaisen',
    role: 'Full Stack Developer',
  },
  {
    id: 'aura-by-nandini',
    title: 'Aura by Nandini',
    tagline: 'AI-Enhanced Fashion E-Commerce Platform',
    description:
      'A full-stack, AI-enhanced fashion e-commerce platform with modern shopping UX, admin management, coupon systems, delivery tracking, async task processing, and a foundation for AI-powered fashion recommendations. Architecturally the most complete project in the portfolio.',
    features: [
      'React frontend with modern shopping UX',
      'FastAPI backend with Celery async queues',
      'SQLAlchemy ORM over PostgreSQL',
      'Admin panel: coupon management, inventory, order tracking',
      'Fully containerized with Docker',
      'AI recommendation layer architecture',
    ],
    techStack: ['React', 'FastAPI', 'Celery', 'PostgreSQL', 'SQLAlchemy', 'Docker', 'Python'],
    github: 'https://github.com/saransh-sh/aurabynandini_frontend_only',
    role: 'Full Stack Architect',
  },
  {
    id: 'face-secure-edge',
    title: 'FaceSecure Edge',
    tagline: 'AI-Powered Facial Authentication Platform',
    description:
      'An AI-powered facial authentication and identity verification platform for secure access control, biometric verification, and modern authentication workflows — containerized and edge-deployable. Combines computer vision pipelines with a FastAPI backend.',
    features: [
      'Real-time facial authentication',
      'Liveness detection (anti-spoofing)',
      'Identity verification pipeline',
      'FastAPI backend with modular architecture',
      'Edge-deployable containerized system',
      'Enterprise authentication flow integration',
    ],
    techStack: ['Python', 'FastAPI', 'OpenCV', 'Docker', 'Computer Vision', 'Deep Learning'],
    github: 'https://github.com/saransh-sh/FaceSecureEdge',
    role: 'AI/Backend Developer',
  },
  {
    id: 'banking-fraud-detection',
    title: 'Banking Fraud Detection',
    tagline: 'Real-Time Mule Account Identification',
    description:
      'A banking-grade fraud detection and mule-account identification platform analyzing transaction streams, fraud alerts, and regulatory inputs to surface suspicious activity in real time. Combines ML-based pattern detection with AI agent orchestration.',
    features: [
      'ML-based fraud pattern detection',
      'AI agent orchestration for analysis',
      'Real-time transaction stream analysis',
      'Cybercrime intelligence feed integration',
      'Mule-account network surfacing',
      'Banking compliance requirements adherence',
    ],
    techStack: ['Python', 'FastAPI', 'Machine Learning', 'AI Agents', 'PostgreSQL', 'Docker'],
    role: 'AI/Backend Developer',
  },
  {
    id: 'mess-mind-innovators',
    title: 'Mess Mind Innovators',
    tagline: 'Smart Hostel & Mess Management System',
    description:
      'A Hostel and Mess Management System developed in a six-member team. Handled deployment, database connectivity, backend integration, and application setup.',
    features: [
      'Hostel management dashboard',
      'Mess scheduling and tracking',
      'Database connectivity layer',
      'Backend API integration',
      'Team collaboration (6 members)',
    ],
    techStack: ['FastAPI', 'Python', 'Database', 'Deployment Tools'],
    achievement: '✅ Selected — CMR University Hackathon (Offline Round)',
    achievementDetail: 'Organized by AICTE & ProAI',
    role: 'Backend & DevOps',
  },
];

// ============================================================================
// Hackathons
// ============================================================================

export const hackathons: Hackathon[] = [
  {
    id: 'codecanvas',
    title: 'CodeCanvas National Hackathon',
    achievement: 'Winner — 1st Place',
    level: 'winner',
    description: 'Competed against 50–60 teams nationally with Kaizen AI',
    icon: '🏆',
  },
  {
    id: 'cmr',
    title: 'CMR University Hackathon',
    achievement: 'Selected for Offline Round',
    level: 'selected',
    description: 'Organized by AICTE & ProAI with Mess Mind Innovators',
    organizer: 'AICTE & ProAI',
    icon: '✅',
  },
  {
    id: 'sih',
    title: 'Smart India Hackathon (SIH)',
    achievement: 'Qualified — Government Round 1',
    level: 'qualified',
    description: 'National-level government hackathon clearance',
    organizer: 'Government of India',
    icon: '🎯',
  },
  {
    id: 'msme',
    title: 'MSME Hackathon 5.0',
    achievement: 'Qualified — Government Round 2',
    level: 'qualified',
    description: 'Yukti Challenge — cleared two government rounds',
    organizer: 'MSME, Government of India',
    icon: '🎯',
  },
  {
    id: 'hackindore',
    title: 'HackIndore',
    achievement: 'Participant',
    level: 'participant',
    description: 'Local hackathon participation in Indore tech community',
    icon: '💻',
  },
];

// ============================================================================
// Experience
// ============================================================================

export const experience: Experience[] = [
  {
    id: 'tech-head',
    role: 'Tech Head',
    organization: 'MU ACM Student Chapter',
    period: '2026 – 2027',
    location: 'Medicaps University, Indore',
    description:
      'Leading all technical initiatives for the ACM student chapter at Medicaps University.',
    responsibilities: [
      'Leading the technical team and mentoring students',
      'Organizing technical events, workshops, and hackathons',
      'Managing technical initiatives and project coordination',
      'Building and maintaining chapter technical infrastructure',
    ],
    current: true,
  },
  {
    id: 'co-founder',
    role: 'Co-Founder (Tech)',
    organization: 'illuminados',
    period: 'February 2026 – Present',
    location: 'Indore, MP',
    description:
      'Leading all technical decision-making for an early-stage startup — architecture, infrastructure, deployment, and product execution.',
    responsibilities: [
      'Driving all architectural decisions including infrastructure and deployment',
      'Developing and shipping product features end-to-end',
      'Managing domain setup, cloud hosting, and production environments',
      'Full ownership of the engineering layer from day one',
    ],
    current: true,
  },
  {
    id: 'media-intern',
    role: 'Media Production & Photography Intern',
    organization: 'IndoriX',
    period: 'January 2026 – Present',
    location: 'Indore, MP',
    description:
      'Covering live events and producing professional media assets in the Indore media ecosystem.',
    responsibilities: [
      'Covering live events with high-quality photography',
      'Producing professional media assets for digital platforms',
      'Contributing to visual content strategy and storytelling',
    ],
    current: true,
  },
];

// ============================================================================
// Skills
// ============================================================================

export const skills: SkillNode[] = [
  // Languages
  { id: 'c', name: 'C', category: 'language', connections: ['cpp'] },
  { id: 'cpp', name: 'C++', category: 'language', connections: ['c', 'java'] },
  { id: 'java', name: 'Java', category: 'language', connections: ['cpp'] },
  { id: 'python', name: 'Python', category: 'language', connections: ['fastapi', 'ai', 'docker'], relatedProjects: ['kaizen-ai', 'face-secure-edge', 'banking-fraud-detection'] },
  { id: 'javascript', name: 'JavaScript', category: 'language', connections: ['typescript', 'react', 'html', 'css'], relatedProjects: ['kaizen-ai'] },
  { id: 'typescript', name: 'TypeScript', category: 'language', connections: ['javascript', 'react'] },
  { id: 'sql', name: 'SQL', category: 'language', connections: ['dbms', 'supabase'] },
  { id: 'html', name: 'HTML', category: 'language', connections: ['css', 'javascript'] },
  { id: 'css', name: 'CSS', category: 'language', connections: ['html', 'javascript'] },

  // Frameworks
  { id: 'react', name: 'React', category: 'framework', connections: ['javascript', 'typescript'], relatedProjects: ['aura-by-nandini'] },
  { id: 'fastapi', name: 'FastAPI', category: 'framework', connections: ['python', 'docker', 'rest-api'], relatedProjects: ['kaizen-ai', 'aura-by-nandini', 'face-secure-edge'] },
  { id: 'firebase', name: 'Firebase', category: 'framework', connections: ['javascript', 'react'], relatedProjects: ['kaizen-ai'] },
  { id: 'supabase', name: 'Supabase', category: 'framework', connections: ['sql', 'react'] },

  // Tools
  { id: 'git', name: 'Git', category: 'tool', connections: ['github'] },
  { id: 'github', name: 'GitHub', category: 'tool', connections: ['git', 'docker'] },
  { id: 'docker', name: 'Docker', category: 'tool', connections: ['python', 'fastapi', 'linux'], relatedProjects: ['aura-by-nandini', 'face-secure-edge'] },
  { id: 'linux', name: 'Linux', category: 'tool', connections: ['docker', 'git'] },
  { id: 'openrouter', name: 'OpenRouter', category: 'tool', connections: ['ai', 'python'], relatedProjects: ['kaizen-ai'] },

  // Concepts
  { id: 'ai', name: 'AI / ML', category: 'concept', connections: ['python', 'openrouter', 'agentic-ai'] },
  { id: 'agentic-ai', name: 'Agentic AI', category: 'concept', connections: ['ai', 'python', 'n8n'] },
  { id: 'rest-api', name: 'REST APIs', category: 'concept', connections: ['fastapi', 'backend'] },
  { id: 'backend', name: 'Backend Dev', category: 'concept', connections: ['fastapi', 'rest-api', 'dbms'] },
  { id: 'dbms', name: 'DBMS', category: 'concept', connections: ['sql', 'backend'] },
  { id: 'n8n', name: 'n8n', category: 'tool', connections: ['agentic-ai', 'ai'] },
  { id: 'threejs', name: 'Three.js', category: 'framework', connections: ['javascript', 'react'] },
];

export const skillCategories = {
  language: { label: 'Languages', color: '#4af2c8' },
  framework: { label: 'Frameworks', color: '#a78bfa' },
  tool: { label: 'Tools', color: '#f59e0b' },
  concept: { label: 'Concepts', color: '#f472b6' },
};

// ============================================================================
// GitHub Repositories
// ============================================================================

export const repositories: Repository[] = [
  {
    name: 'CodeCanvas-CodeKaisen',
    description: 'AI-Powered Habit Tracker — 1st Place at CodeCanvas National Hackathon',
    language: 'HTML',
    languageColor: '#e34c26',
    stars: 1,
    forks: 3,
    url: 'https://github.com/saransh-sh/CodeCanvas-CodeKaisen',
  },
  {
    name: 'FaceSecureEdge',
    description: 'Offline face authentication system with liveness detection for edge deployment',
    language: 'HTML',
    languageColor: '#e34c26',
    stars: 0,
    forks: 1,
    url: 'https://github.com/saransh-sh/FaceSecureEdge',
  },
  {
    name: 'aurabynandini_frontend_only',
    description: 'AI-enhanced fashion e-commerce platform — React frontend',
    language: 'JavaScript',
    languageColor: '#f1e05a',
    stars: 0,
    forks: 0,
    url: 'https://github.com/saransh-sh/aurabynandini_frontend_only',
  },
  {
    name: 'v11',
    description: 'Finale — Full stack application',
    language: 'HTML',
    languageColor: '#e34c26',
    stars: 1,
    forks: 0,
    url: 'https://github.com/saransh-sh/v11',
  },
];

// ============================================================================
// Terminal Commands
// ============================================================================

export const terminalCommands: Record<string, string> = {
  help: `Available commands:
  help        — Show this help menu
  whoami      — About Saransh Sharma
  contact     — Get contact information
  email       — Open email client
  linkedin    — Open LinkedIn profile
  github      — Open GitHub profile
  resume      — Download resume
  projects    — List all projects
  skills      — List technical skills
  experience  — Show experience timeline
  hackathons  — Show achievements
  sudo hire saransh — ???
  clear       — Clear terminal
  matrix      — ???`,

  whoami: `
╔══════════════════════════════════════════════════╗
║                SARANSH SHARMA                     ║
║  Full Stack Developer | AI Engineer | Tech Head   ║
╠══════════════════════════════════════════════════╣
║  University : Medicaps University, Indore         ║
║  Degree     : B.Tech CSE (2024–2028)              ║
║  CGPA       : 7.71                                ║
║  Location   : Indore, MP, India                   ║
╠══════════════════════════════════════════════════╣
║  "I don't wait until I'm ready —                  ║
║   I build until I am."                            ║
╚══════════════════════════════════════════════════╝`,

  contact: `
📧 Email    : ssaransh.sharmaa@gmail.com
🔗 LinkedIn : linkedin.com/in/saransh-sharma281106
🐙 GitHub   : github.com/saransh-sh`,

  projects: `
[01] Kaizen AI          — AI Habit Tracker (🏆 1st Place)
[02] Aura by Nandini    — AI Fashion E-Commerce
[03] FaceSecure Edge    — Facial Authentication
[04] Fraud Detection    — Banking ML Platform
[05] Mess Mind          — Hostel Management (✅ CMR Selected)`,

  skills: `
Languages   : C, C++, Java, Python, JavaScript, TypeScript, SQL
Frameworks  : React, FastAPI, Firebase, Supabase
Tools       : Git, GitHub, Docker, Linux, n8n, OpenRouter
Concepts    : Backend, REST APIs, DBMS, AI/ML, Agentic AI`,

  hackathons: `
🏆 CodeCanvas National Hackathon — Winner (1st Place)
✅ CMR University Hackathon      — Selected (Offline Round)
🎯 Smart India Hackathon (SIH)  — Qualified (Round 1)
🎯 MSME Hackathon 5.0           — Qualified (Round 2)
💻 HackIndore                   — Participant`,

  experience: `
► Tech Head — MU ACM Student Chapter (2026–2027)
► Co-Founder (Tech) — illuminados (Feb 2026–Present)
► Media Intern — IndoriX (Jan 2026–Present)`,

  'sudo hire saransh': 'ACCESS_GRANTED',
  matrix: 'MATRIX_MODE',
};

// ============================================================================
// Navigation Items
// ============================================================================

export const navItems = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'hackathons', label: 'Achievements' },
  { id: 'experience', label: 'Experience' },
  { id: 'github', label: 'GitHub' },
  { id: 'contact', label: 'Contact' },
];
