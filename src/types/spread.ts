export interface SpreadPosition {
  index: number;
  name: string;
  question?: string;
  x: number;
  y: number;
  rotation?: number;
}

export interface Spread {
  id: string;
  name: string;
  description: string;
  category: 'general' | 'love' | 'career' | 'spiritual' | 'custom';
  positions: SpreadPosition[];
  isBuiltIn: boolean;
  isPremium: boolean;
  isFavorite?: boolean;
  createdBy?: string;
}

export type SpreadCategory = 'general' | 'love' | 'career' | 'spiritual' | 'custom';
