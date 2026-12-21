export interface Experience {
  position: string;
  company: string;
  employment: string;
  location: string;
  overview: string;
  coreFocus: string[];
  responsibilities: string[];
}

export interface SkillGroup {
  title: string;
  skills: string[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  focus: string[];
}

export interface Project {
  slug: string;
  title: string;
  client: string;
  industry: string;
  overview: string;
  challenges: string[];
  objectives: string[];
  strategy: string[];
  execution: string[];
  tools: string[];
  results: string[];
  screenshots: string[];
  lessons: string[];
  published: boolean;
}

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  updated: string;
  readingTime: string;
  relatedArticle: string;
  relatedService: string;
  content: string;
  published: boolean;
}
