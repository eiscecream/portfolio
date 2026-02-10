
import { PortfolioData } from './types';

export const PORTFOLIO_DATA: PortfolioData = {
  name: "Josiah B. Sta Maria",
  role: "General Virtual Assistant | Registered Psychologist",
  bio: "Bridging behavioral science with administrative excellence to drive empathy-led productivity.",
  detailedBio: "As a Registered Psychologist and experienced Virtual Assistant, I offer a unique hybrid of psychological insight and high-level administrative support. I specialize in streamlining operations, managing client relations with emotional intelligence, and designing workflows that prioritize both efficiency and mental well-being.",
  email: "josiah.stamaria@example.com",
  profileImage: "https://picsum.photos/seed/josiah/800/800",
  cvUrl: "#", 
  socials: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com"
  },
  projects: [
    {
      id: "1",
      title: "Tele-Health Operations Management",
      description: "End-to-end administrative management for a virtual psychology clinic, including HIPAA-compliant scheduling, billing, and patient intake workflows.",
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800",
      tags: ["Operations", "Healthcare VA", "HIPAA", "CRM"],
      link: "#"
    },
    {
      id: "2",
      title: "Behavioral Workflow Optimization",
      description: "Designing corporate productivity systems based on organizational psychology principles to reduce employee burnout and increase task completion rates.",
      image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=800",
      tags: ["Org Psych", "Notion", "Project Management"],
      github: "#"
    },
    {
      id: "3",
      title: "Mental Wellness Advocacy Campaign",
      description: "Strategic content creation and social media management for a regional mental health awareness program, reaching over 50k unique users.",
      image: "https://images.unsplash.com/photo-1527137342181-19aab11a8ee8?auto=format&fit=crop&q=80&w=800",
      tags: ["Content Strategy", "Psychology", "Social Media"],
      link: "#"
    },
    {
      id: "4",
      title: "Psychometric Data Analytics",
      description: "Interpreting and visualizing psychological assessment data for HR departments to assist in high-level talent acquisition and team building.",
      image: "https://images.unsplash.com/photo-1551288049-bbda38a594a0?auto=format&fit=crop&q=80&w=800",
      tags: ["Data Viz", "Assessment", "Research"],
      link: "#"
    }
  ],
  certificates: [
    {
      id: "c1",
      title: "Registered Psychologist (RPM)",
      issuer: "Professional Regulation Commission",
      date: "2021",
      image: "https://picsum.photos/seed/psych/400/300",
      link: "#"
    },
    {
      id: "c2",
      title: "Executive Virtual Assistant Certification",
      issuer: "VA Academy",
      date: "2022",
      image: "https://picsum.photos/seed/va/400/300",
      link: "#"
    },
    {
      id: "c3",
      title: "Mental Health First Aid Responder",
      issuer: "International Red Cross",
      date: "2023",
      image: "https://picsum.photos/seed/firstaid/400/300",
      link: "#"
    }
  ],
  affiliations: [
    {
      id: "a1",
      organization: "Psychological Association of the Philippines",
      role: "Active Member",
      period: "2021 - Present",
      icon: "fa-solid fa-users-viewfinder"
    },
    {
      id: "a2",
      organization: "Professional Regulation Commission",
      role: "Licensed Practitioner",
      period: "2021 - Present",
      icon: "fa-solid fa-certificate"
    },
    {
      id: "a3",
      organization: "Virtual Professional Network",
      role: "Strategic Consultant",
      period: "2022 - Present",
      icon: "fa-solid fa-laptop-code"
    },
    {
      id: "a4",
      organization: "International Wellness Collective",
      role: "Affiliate Advocate",
      period: "2023 - Present",
      icon: "fa-solid fa-leaf"
    }
  ],
  techStack: [
    { name: "HubSpot CRM", icon: "fa-brands fa-hubspot", category: "Tools" },
    { name: "Canva Pro", icon: "fa-solid fa-palette", category: "Other" },
    { name: "G-Suite", icon: "fa-brands fa-google", category: "Tools" },
    { name: "Notion", icon: "fa-solid fa-note-sticky", category: "Tools" },
    { name: "Asana", icon: "fa-solid fa-tasks", category: "Tools" },
    { name: "SPSS", icon: "fa-solid fa-chart-line", category: "Other" },
    { name: "Slack", icon: "fa-brands fa-slack", category: "Tools" },
    { name: "Zoom", icon: "fa-solid fa-video", category: "Tools" }
  ]
};
