export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  github?: string;
  demo?: string;
  featured?: boolean;
  size?: "lg" | "md";
}

export interface SkillItem {
  name: string;
  level: number; // 0-100
}

export interface SkillGroup {
  category: string;
  icon: string;
  skills: SkillItem[];
}

export interface TimelineItem {
  title: string;
  org: string;
  period: string;
  description: string;
  current?: boolean;
}

export interface GithubUser {
  login: string;
  name: string;
  avatar_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
}

export interface GithubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  fork: boolean;
}
