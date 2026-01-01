import type { ComponentType } from "react";

export type Project = {
  id: string;
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  image: string; // image id from placeholder-images.json
  architectureImage?: string; // image id for architecture diagram
  tags: string[];
  markdown: string;
  liveLink?: string;
  repoLink?: string;
};

export type Experience = {
  id: string;
  role: string;
  entity: string;
  duration: string;
  description: string[];
  type: "work" | "education";
};

export type Skill = {
  name: string;
  icon: ComponentType<{ className?: string }>;
};

export type Certificate = {
  id: string;
  name:string;
  issuer: string;
  date: string;
  url: string;
};
