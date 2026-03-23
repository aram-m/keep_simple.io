export type BiasCategory = 'Decision' | 'Perception' | 'Memory' | 'Social';

export interface BiasEntry {
  id: number;
  slug: string;
  name: string;
  description: string;
  scenario: string;
  withoutBias: string;
  withBias: string;
  whyItWorks: string;
  category: BiasCategory;
}

export const biases: BiasEntry[] = [];

export const demoRegistry: Record<string, () => Promise<{ Before: React.ComponentType; After: React.ComponentType }>> = {};
