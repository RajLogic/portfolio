import type { LucideIcon } from "lucide-react";

export interface Project {
  slug: string;
  title: string;
  role: string;
  description: string;
  stack: string[];
  year: string;
  featured?: boolean;
  liveUrl?: string;
  repoUrl?: string;
  metric?: {
    label: string;
    value: string;
  };
}

export interface SkillCategory {
  name: string;
  icon: LucideIcon;
  skills: string[];
}

export interface ExperienceEntry {
  id: string;
  organization: string;
  role: string;
  start: string;
  end: string;
  summary: string;
  highlights: string[];
  type: "work" | "education";
}

export interface SocialLink {
  label: string;
  href: string;
  icon: LucideIcon;
}

export interface StatChip {
  label: string;
  value: string;
}
