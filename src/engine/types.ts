export type ResearchCategory = "All" | "AI Agents" | "Backend" | "DevSecOps" | "Infra";

export interface ResearchNote {
  id: string;
  title: string;
  category: Exclude<ResearchCategory, "All">;
  date: string;
  summary: string;
  keyTakeaways: string[];
  stack: string[];
  readMinutes: number;
  featured?: boolean;
  sourceUrl?: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  role: string;
  status: "Production-Style" | "Active Lab" | "Internship Capstone";
  summary: string;
  highlights: string[];
  stack: string[];
  repoUrl?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  skills: string[];
}

export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  url: string;
}

export interface FilterState {
  category: ResearchCategory;
  query: string;
}
