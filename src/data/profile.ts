export interface SocialProfile {
  id: 'github' | 'linkedin' | 'portfolio' | 'leetcode' | 'geeksforgeeks';
  label: string;
  handle: string;
  url: string;
}

export interface EducationInfo {
  institution: string;
  location: string;
  degree: string;
  shortDegree: string;
  status: string;
  expectedGraduation: string;
  graduationYear: string;
  cgpa: string;
}

export interface ProfileData {
  brandMark: string;
  shortName: string;
  fullName: string;
  displayName: string;
  domain: string;
  roleTag: string;
  cvTagline: string;
  headline: string;
  heroIntro: string;
  supportingBio: string;
  profileSummary: string;
  careerInterests: string[];
  education: EducationInfo;
  location: string;
  portrait: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  letterCopy: string;
  email: string;
  resumePath: string;
  profiles: Record<SocialProfile['id'], SocialProfile>;
}

export const profileData: ProfileData = {
  brandMark: 'SARANSH.SYS',
  shortName: 'SARANSH',
  fullName: 'SARANSH SHARMA',
  displayName: 'Saransh Sharma',
  domain: 'https://saranshlab.com',
  roleTag: 'SOFTWARE ENGINEER / AI BUILDER',
  cvTagline: 'FULL-STACK SOFTWARE DEVELOPER | BACKEND & AI APPLICATIONS',
  headline: 'Building Intelligence. Engineering Experiences.',
  heroIntro:
    'I build software that connects intelligent systems, thoughtful engineering, and real-world experiences.',
  supportingBio:
    "I'm Saransh — a software developer exploring the intersection of full-stack engineering, AI-powered applications, and creative technology. I build products, experiment with systems, and turn ideas into working software.",
  profileSummary:
    'Computer Science and Engineering undergraduate at Medi-Caps University (expected 2028), building a foundation in software engineering through practical product development across e-commerce, hyperlocal geospatial discovery, symbolic expert systems, real-time event software, biometric authentication, and IoT-integrated energy research.',
  careerInterests: [
    'Software Engineering',
    'Full-Stack Development',
    'Backend Engineering',
    'AI Application Development',
    'Workflow Automation',
    'Remote Roles',
    'Internships',
  ],
  education: {
    institution: 'Medi-Caps University',
    location: 'Indore, Madhya Pradesh, India',
    degree: 'Bachelor of Technology (B.Tech), Computer Science and Engineering',
    shortDegree: 'B.Tech Computer Science and Engineering',
    status: 'Third Year, Semester 5',
    expectedGraduation: 'Expected Graduation: 2028',
    graduationYear: '2028',
    cgpa: '7.8/10',
  },
  location: 'Indore, Madhya Pradesh, India',
  portrait: {
    src: '/images/saransh-portrait.jpg',
    alt: 'Saransh Sharma portrait on the Medi-Caps University campus',
    width: 2078,
    height: 2076,
  },
  letterCopy:
    'Dear Tomorrow,\nKeep building things that solve real problems. Keep experimenting with ideas that seem impossible. Keep learning, shipping, and improving.\n— Saransh',
  email: 'ssaransh.sharmaa@gmail.com',
  resumePath: '/Saransh_Sharma_CV.pdf',
  profiles: {
    github: {
      id: 'github',
      label: 'GitHub',
      handle: '@saransh-sh',
      url: 'https://github.com/saransh-sh',
    },
    linkedin: {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'saransh-sharma281106',
      url: 'https://www.linkedin.com/in/saransh-sharma281106/',
    },
    portfolio: {
      id: 'portfolio',
      label: 'Portfolio',
      handle: 'saranshlab.com',
      url: 'https://www.saranshlab.com/',
    },
    leetcode: {
      id: 'leetcode',
      label: 'LeetCode',
      handle: 'SaranshSh',
      url: 'https://leetcode.com/u/SaranshSh/',
    },
    geeksforgeeks: {
      id: 'geeksforgeeks',
      label: 'GeeksforGeeks',
      handle: 'ssaranshw7id',
      url: 'https://www.geeksforgeeks.org/profile/ssaranshw7id',
    },
  },
};

export const socialLinks: SocialProfile[] = [
  profileData.profiles.github,
  profileData.profiles.linkedin,
  profileData.profiles.leetcode,
  profileData.profiles.geeksforgeeks,
  profileData.profiles.portfolio,
];
