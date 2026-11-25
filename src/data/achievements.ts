export interface AchievementItem {
  id: string;
  title: string;
  result: string;
  project?: string;
  context?: string;
  featured: boolean;
}

export const achievements: AchievementItem[] = [
  {
    id: 'codecanvas',
    title: 'CodeCanvas National Hackathon',
    result: '1st Place Winner',
    project: 'Kaizen AI',
    context: 'National-level hackathon victory with the Kaizen AI smart habit planner.',
    featured: true,
  },
  {
    id: 'sih',
    title: 'Smart India Hackathon (SIH)',
    result: 'Cleared Round 1',
    context: 'Advanced past Round 1 in the Smart India Hackathon.',
    featured: false,
  },
  {
    id: 'yukti',
    title: 'Yukti Innovation Challenge',
    result: 'Cleared Round 2',
    project: 'MFC with IoT Integration',
    context: 'Progressed through Round 2 with the Microbial Fuel Cell IoT prototype.',
    featured: false,
  },
  {
    id: 'msme-5',
    title: 'MSME Idea Hackathon 5.0',
    result: 'Cleared Round 2',
    project: 'MFC with IoT Integration',
    context: 'Cleared Round 2 with the Microbial Fuel Cell IoT prototype.',
    featured: false,
  },
  {
    id: 'cmr',
    title: 'CMR University Hackathon',
    result: 'Selected for Offline Round',
    context: 'Selected for the offline round in an event associated with AICTE and ProAI.',
    featured: false,
  },
  {
    id: 'hackindore',
    title: 'HackIndore',
    result: 'Participant',
    context: 'Built rapid technical prototypes during the HackIndore hackathon.',
    featured: false,
  },
];
