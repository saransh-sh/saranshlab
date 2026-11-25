export interface ExperienceEntry {
  id: string;
  index: string;
  role: string;
  organization: string;
  location?: string;
  period: string | null;
  highlights: string[];
  tags: string[];
}

export const experiences: ExperienceEntry[] = [
  {
    id: 'max-design',
    index: '01',
    role: 'Software Development Intern',
    organization: 'Max Design',
    period: null,
    highlights: [
      'Worked on FinCraft, a financial management software product, contributing to full-stack product development and AI feature integration.',
      'Worked with n8n and Hermes-based workflows for workflow automation and orchestration.',
    ],
    tags: ['FinCraft', 'Full-Stack', 'AI Integration', 'n8n', 'Hermes Workflows'],
  },
  {
    id: 'muacm-student-chapter',
    index: '02',
    role: 'Tech Head',
    organization: 'MUACM Student Chapter',
    location: 'Medi-Caps University',
    period: 'August 2026 – Present',
    highlights: [
      'Lead technical initiatives for the university ACM student chapter.',
      'Independently developed and operated the Technical Tambola event platform, and hosted the event in the main auditorium.',
      'Handled the technical execution and live event experience for the auditorium event.',
    ],
    tags: ['Technical Leadership', 'Event Architecture', 'WebSockets', 'Live Hosting'],
  },
  {
    id: 'indorix',
    index: '03',
    role: 'Media Production & Photography Intern',
    organization: 'IndoriX',
    period: 'January 2026 – September 2026',
    highlights: [
      'Covered live events and produced photography and media assets in coordination with the production team.',
    ],
    tags: ['Live Events', 'Media Production', 'Photography'],
  },
  {
    id: 'illuminados',
    index: '04',
    role: 'Former Co-Founder (Tech)',
    organization: 'illuminados',
    period: '2026',
    highlights: [
      'Contributed to technical direction for an early-stage venture, including architecture, infrastructure, and deployment decisions.',
      'Worked across product execution and end-to-end feature delivery.',
    ],
    tags: ['System Architecture', 'Infrastructure', 'Deployment', 'Product Execution'],
  },
];
