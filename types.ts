
export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  link?: string;
  github?: string;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  image: string;
  link: string;
}

export interface Affiliation {
  id: string;
  organization: string;
  role: string;
  period: string;
  icon: string;
}

export interface TechItem {
  name: string;
  icon: string;
  category: 'Frontend' | 'Backend' | 'Tools' | 'Other';
}

export interface PortfolioData {
  name: string;
  role: string;
  bio: string;
  detailedBio: string;
  email: string;
  profileImage: string;
  cvUrl: string;
  socials: {
    github: string;
    linkedin: string;
    twitter?: string;
  };
  projects: Project[];
  certificates: Certificate[];
  affiliations: Affiliation[];
  techStack: TechItem[];
}
