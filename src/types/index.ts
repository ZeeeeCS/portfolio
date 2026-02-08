/**
 * Shared types for portfolio content.
 * Keeps data structure consistent across pages and components.
 */

export interface ProjectCard {
  id: string;
  title: string;
  problem: string;
  dataset: string;
  model: string;
  results: string;
  githubUrl: string;
  tags?: string[];
}

export interface SkillCategory {
  name: string;
  items: string[];
}

export interface NavLink {
  label: string;
  href: string;
}

export interface ContactLink {
  label: string;
  href: string;
  icon?: "email" | "github" | "linkedin";
}
