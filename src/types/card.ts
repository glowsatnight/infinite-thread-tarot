export interface TarotCard {
  id: number;
  name: string;
  arcana: 'major' | 'minor';
  suit?: 'wands' | 'cups' | 'swords' | 'pentacles';
  number: number;
  keywords: string[];
  meaningUpright: string;
  meaningReversed: string;
  description: string;
  associations: {
    element?: string;
    planet?: string;
    zodiac?: string;
    numerology?: string;
    crystals?: string[];
    herbs?: string[];
    chakra?: string;
    affirmationUpright?: string;
    affirmationReversed?: string;
    personalityTraits?: string[];
    alignedActions?: string[];
  };
  warpPromptHint: string;
  warpPreserve: string[];
  warpAvoid: string[];
  imageUrl: string;
}

export type Suit = 'wands' | 'cups' | 'swords' | 'pentacles';
export type Arcana = 'major' | 'minor';
