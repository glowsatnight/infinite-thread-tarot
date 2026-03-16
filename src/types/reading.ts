export interface DrawnCard {
  cardId: number;
  positionIndex: number;
  isReversed: boolean;
  isRevealed: boolean;
}

export interface Reading {
  id?: string;
  spreadId: string;
  spreadName: string;
  question?: string;
  cards: DrawnCard[];
  readingType: 'hash' | 'quantum';
  hashSeed?: string;
  createdAt?: string;
}

export function generateHashSeed(question: string, timestamp: number): string {
  const input = `${question.toLowerCase().trim()}-${timestamp}`;
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    const char = input.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash).toString(16);
}

export function selectCardsFromHash(hashSeed: string, count: number, allowReversals: boolean): DrawnCard[] {
  const seed = parseInt(hashSeed, 16);
  const cards: DrawnCard[] = [];
  const used = new Set<number>();

  let currentSeed = seed;
  const nextRandom = () => {
    currentSeed = (currentSeed * 9301 + 49297) % 233280;
    return currentSeed / 233280;
  };

  for (let i = 0; i < count; i++) {
    let cardId: number;
    do {
      cardId = Math.floor(nextRandom() * 78);
    } while (used.has(cardId));

    used.add(cardId);

    const isReversed = allowReversals && nextRandom() > 0.5;

    cards.push({
      cardId,
      positionIndex: i,
      isReversed,
      isRevealed: false,
    });
  }

  return cards;
}
