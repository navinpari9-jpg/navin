export type SkillCategory =
  | 'Frontend'
  | 'Backend'
  | 'Database'
  | 'Tools'
  | 'AI & Technology';

export type SkillStage = 'Exploring' | 'Learning' | 'Building With' | 'Comfortable';

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  stage: SkillStage;
  note: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  status: string;
  image?: string;
  visualType: 'image' | 'portfolio-graphic';
  stack: string[];
  features: string[];
  honestNote: string;
  githubUrl?: string;
  liveUrl?: string;
  isCurrentSite?: boolean;
}

export type CreativeCategory =
  | 'Anime Edits'
  | 'Motion Graphics'
  | 'Video Editing'
  | 'Creative Experiments';

export interface CreativeWorkItem {
  id: string;
  title: string;
  category: CreativeCategory;
  format: string;
  duration: string;
  summary: string;
  craftNotes: string[];
  toolsUsed: string[];
  image?: string;
  visualVariant?: 'timeline' | 'experiment';
  youtubeUrl: string;
  featured?: boolean;
}

export type JourneyStatus = 'Completed' | 'In Progress' | 'Next Focus';

export interface JourneyStage {
  id: string;
  number: string;
  title: string;
  summary: string;
  details: string;
  status: JourneyStatus;
  focusAreas: string[];
}
