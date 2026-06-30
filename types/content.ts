import type { LucideIcon } from "lucide-react";

export type Program = {
  title: string;
  description: string;
  outcomes: string[];
  icon: LucideIcon;
};

export type CurriculumYear = {
  year: string;
  focus: string;
  subjects: string[];
};

export type StudentProject = {
  title: string;
  slug: string;
  category: string;
  student: string;
  advisor: string;
  material: string;
  technology: string;
  year: string;
  description: string;
  image: string;
};

export type NewsPost = {
  title: string;
  slug: string;
  category: string;
  section?: "hoat-dong" | "nghien-cuu" | "tuyen-sinh" | "doanh-nghiep";
  placement?: "tong-quan" | "hop-tac" | "doi-tac" | "tuyen-dung" | "dat-hang-nghien-cuu";
  date: string;
  summary: string;
  image: string;
  content?: string[];
  author?: string;
  status?: "draft" | "published";
};

export type Partner = {
  name: string;
  slug?: string;
  field: string;
  cooperation: string;
  logo?: string;
  website?: string;
  status?: "draft" | "published";
  order?: number;
};

export type Teacher = {
  name: string;
  title: string;
  specialization: string;
  email: string;
  research: string[];
};

export type FAQ = {
  question: string;
  answer: string;
};

export type ResourceItem = {
  title: string;
  type: string;
  audience: string;
  topic: string;
  summary: string;
  image: string;
};

export type AdmissionLead = {
  fullName: string;
  phone: string;
  email: string;
  school?: string;
  province?: string;
  interestedProgram?: string;
  message?: string;
  source?: string;
  status?: "new" | "contacted" | "converted" | "archived";
  createdAt: string;
};

export type SiteSettings = {
  resourceHeroImage?: string;
  resourceHeroImages?: string[];
  pageHeroImages?: Record<string, string[]>;
};

export type ContentStore = {
  posts: NewsPost[];
  projects: StudentProject[];
  partners: Partner[];
  leads: AdmissionLead[];
  settings: SiteSettings;
  updatedAt: string;
};
