export type ProjectCategory =
  | "All"
  | "WordPress"
  | "React"
  | "Next.js"
  | "Laravel"
  | "Plugins"
  | "Other";

export interface Project {
  id: string;
  title: string;
  description: string;
  fullDescription?: string;
  category: ProjectCategory;
  tags: string[];
  image: string;
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
  role?: string;
  outcome?: string;
  metrics?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  tags: string[];
  highlights?: string[];
  ctaText?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  category: "certification" | "recognition" | "hackathon" | "milestone";
  issuer: string;
  year: string;
  description: string;
  verifyUrl?: string;
  iconName?: string;
  badge?: string;
}

export interface TimelineMilestone {
  year: string;
  title: string;
  description: string;
  tags?: string[];
  current?: boolean;
}

export interface SkillItem {
  name: string;
  category: "frontend" | "backend" | "cms" | "tools" | "database";
  iconName: string;
  highlight?: boolean;
}

export interface SocialLink {
  platform: string;
  url: string;
  handle: string;
  iconName: string;
}

export interface StatItem {
  value: string;
  label: string;
  description?: string;
  iconName?: string;
}
