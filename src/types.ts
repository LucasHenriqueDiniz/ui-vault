import type { ElementType, ReactNode } from 'react';

export type ShowcaseCategory = 'motion' | 'layout' | 'data-display' | 'draft';

export type ShowcaseComponent = {
  id: string;
  name: string;
  description: string;
  tags: string[];
  category: ShowcaseCategory;
  status: 'ready' | 'draft';
  source: string;
  usage: string;
  component: ReactNode;
};

export type TimelineEntry = {
  date?: string;
  pillContent: string;
  title: string;
  subtitle: string;
  description: string;
  icon?: ElementType;
  content?: ReactNode;
};
