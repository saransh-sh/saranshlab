export interface NavItem {
  number: string;
  label: string;
  href: string;
  sectionId: string;
}

export const navigationItems: NavItem[] = [
  { number: '01', label: 'Home', href: '#hero', sectionId: 'hero' },
  { number: '02', label: 'About', href: '#about', sectionId: 'about' },
  { number: '03', label: 'Projects', href: '#projects', sectionId: 'projects' },
  { number: '04', label: 'Experience', href: '#experience', sectionId: 'experience' },
  { number: '05', label: 'Arsenal', href: '#arsenal', sectionId: 'arsenal' },
  { number: '06', label: 'Achievements', href: '#achievements', sectionId: 'achievements' },
  { number: '07', label: 'Contact', href: '#contact', sectionId: 'contact' },
];
