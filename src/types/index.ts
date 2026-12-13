export type ProjectCategory =
  | "Full Stack"
  | "Backend"
  | "Frontend"
  | "Academic Projects"
  | "Other Projects";

export type SocialPlatform =
  | "YouTube"
  | "Instagram"
  | "Facebook"
  | "GitHub"
  | "LinkedIn";

export type GalleryCategory =
  | "Professional"
  | "Personal"
  | "Events"
  | "Travel"
  | "Business"
  | "Memories";

export type AchievementCategory =
  | "Academic achievements"
  | "Technical certifications"
  | "Online courses"
  | "NCC achievements"
  | "Project milestones"
  | "Awards";

export type BlogCategory =
  | "Technology"
  | "Programming"
  | "Business"
  | "Entrepreneurship"
  | "Career"
  | "Personal Experiences";

export interface ProfileData {
  name: string;
  initials: string;
  websiteTitle: string;
  tagline: string;
  brandStatement: string;
  shortIntro: string;
  heroGreeting: string;
  heroBadge: string;
  location: string;
  email: string;
  emailConfigured: boolean;
  resumeUrl: string;
  domain: string;
  portrait: {
    src: string;
    alt: string;
    isPlaceholder: boolean;
  };
  secondaryPortrait: {
    src: string;
    alt: string;
    isPlaceholder: boolean;
  };
  currentFocus: {
    building: string;
    exploring: string;
    openTo: string;
  };
  about: {
    whoIAm: string;
    background: string;
    story: string;
    technologyInterest: string;
    entrepreneurialMindset: string;
    philosophy: string;
    workingToward: string;
  };
}

export interface JourneyMilestone {
  id: string;
  year: string;
  title: string;
  subtitle: string;
  description: string;
  achievement?: string;
  image?: string;
  externalUrl?: string;
  highlight?: boolean;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
  highlights: string[];
  certificateImage?: string;
  documentUrl?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  iconName:
    | "Code2"
    | "Layout"
    | "Server"
    | "Wrench"
    | "Cpu"
    | "Briefcase";
  skills: string[];
}

export interface ProjectItem {
  slug: string;
  name: string;
  shortTagline: string;
  description: string;
  category: ProjectCategory;
  featured: boolean;
  technologies: string[];
  thumbnail: string;
  screenshots: {
    src: string;
    caption: string;
  }[];
  githubUrl?: string;
  liveUrl?: string;
  status: "Live" | "Completed" | "In Progress";
  overview: string;
  problem: string;
  solution: string;
  features: string[];
  challenges: string[];
  contribution: string;
  architectureNotes?: string[];
  isPlaceholderLinks?: boolean;
}

export interface BusinessVenture {
  slug: string;
  name: string;
  category:
    | "Business Idea"
    | "Current Business"
    | "Startup Project"
    | "Product"
    | "Service"
    | "Business Experiment"
    | "Future Venture";
  status: "Concept" | "Exploring" | "Active" | "Prototype";
  logo?: string;
  coverImage?: string;
  description: string;
  vision: string;
  mission: string;
  offerings: string[];
  currentDevelopments: string[];
  gallery: {
    src: string;
    caption: string;
  }[];
  websiteUrl?: string;
  socialUrl?: string;
  isSampleTemplate?: boolean;
}

export interface GoalItem {
  id: string;
  title: string;
  description: string;
  horizon: "Short-Term" | "Long-Term";
  category: "Professional" | "Entrepreneurship" | "Personal";
  targetWindow?: string;
  milestones: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: GalleryCategory;
  src: string;
  date?: string;
  location?: string;
  orientation?: "portrait" | "landscape";
  objectPosition?: string;
  isPlaceholder: boolean;
}

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  date: string;
  category: AchievementCategory;
  description: string;
  certificateImage?: string;
  pdfUrl?: string;
  isPlaceholder?: boolean;
}

export interface SocialLinkItem {
  platform: SocialPlatform;
  handle: string;
  description: string;
  url: string;
  configured: boolean;
  accentColor: string;
}

export interface BlogPostMeta {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  category: BlogCategory;
  publishedAt: string;
  coverImage: string;
  author: string;
  featured?: boolean;
  readingTime: string;
  tags: string[];
}

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface BlogPost extends BlogPostMeta {
  content: string;
  headings: TocHeading[];
}
