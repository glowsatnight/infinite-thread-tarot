export interface CollectedCard {
  id: string;
  userId: string;
  cardId: number;
  imageUrl: string;
  storagePath: string;
  isPrimary: boolean;
  createdAt: string;
}

export interface CollectionProgress {
  majorArcanaCount: number;
  totalUniqueCount: number;
  majorArcanaComplete: boolean;
  fullDeckComplete: boolean;
}

export interface MilestoneState {
  majorArcanaUnlocked: boolean;
  fullDeckUnlocked: boolean;
  showMajorArcanaAnimation: boolean;
  showFullDeckAnimation: boolean;
}

export type CardFilter = 'all' | 'major' | 'wands' | 'cups' | 'swords' | 'pentacles';

export interface CustomDeck {
  id: string;
  userId: string;
  name: string;
  deckType: 'major_arcana' | 'full_deck';
  cardMappings: Record<number, string>;
  createdAt: string;
}

export interface DeckCardSlot {
  cardId: number;
  selectedCollectionId?: string;
  imageUrl?: string;
}
