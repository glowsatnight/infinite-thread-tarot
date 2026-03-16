export interface HashLayers {
  sha256: string;
  md5: string;
  reversed: string;
  charSignature: string;
  wordResonance: string;
  hashSeed: number;
}

async function simpleHash(str: string, algorithm: string = 'SHA-256'): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(str);
  const hashBuffer = await crypto.subtle.digest(algorithm, data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

async function md5Hash(str: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(str);
  let hash = 0;
  for (let i = 0; i < data.length; i++) {
    hash = ((hash << 5) - hash) + data[i];
    hash = hash & hash;
  }
  return Math.abs(hash).toString(16).padStart(32, '0');
}

function getCharFrequency(str: string): Record<string, number> {
  const freq: Record<string, number> = {};
  for (const char of str) {
    freq[char] = (freq[char] || 0) + 1;
  }
  return freq;
}

export async function questionToHashLayers(question: string): Promise<HashLayers> {
  const normalized = question.toLowerCase().trim();

  const sha256 = await simpleHash(normalized, 'SHA-256');
  const md5 = await md5Hash(normalized);
  const reversed = await simpleHash(normalized.split('').reverse().join(''), 'SHA-256');
  const charFreq = JSON.stringify(getCharFrequency(normalized));
  const charSignature = await simpleHash(charFreq, 'SHA-256');
  const wordCount = normalized.split(/\s+/).filter(Boolean).length;
  const wordResonance = await simpleHash(String(wordCount * 7), 'SHA-256');
  const hashSeed = parseInt(sha256.substring(0, 16), 16);

  return {
    sha256,
    md5,
    reversed,
    charSignature,
    wordResonance,
    hashSeed,
  };
}

function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = Math.imul(s ^ (s >>> 16), 0x85ebca6b);
    s = Math.imul(s ^ (s >>> 13), 0xc2b2ae35);
    s = (s ^ (s >>> 16)) >>> 0;
    return s / 4294967296;
  };
}

function shuffle<T>(array: T[], rng: () => number): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export async function getHashBasedCards(
  hashLayers: HashLayers,
  numCards: number,
  allowReversals: boolean = true
): Promise<Array<{ cardId: number; isReversed: boolean }>> {
  const seed = hashLayers.hashSeed;
  const rng = seededRandom(seed);

  const available = Array.from({ length: 78 }, (_, i) => i);
  const shuffled = shuffle(available, rng);
  const selected = shuffled.slice(0, numCards);

  return selected.map((cardId, index) => {
    const reversalSeed = parseInt(hashLayers.sha256.substring((index * 4) % 60, (index * 4) % 60 + 4), 16);
    const isReversed = allowReversals && (reversalSeed % 2 === 0);
    return { cardId, isReversed };
  });
}

export async function getQuantumInfluencedCards(
  hashLayers: HashLayers,
  quantumNumbers: number[],
  numCards: number,
  allowReversals: boolean = true
): Promise<Array<{ cardId: number; isReversed: boolean }>> {
  const seenCards = new Set<number>();
  const result: Array<{ cardId: number; isReversed: boolean }> = [];

  for (let i = 0; i < quantumNumbers.length && result.length < numCards; i++) {
    const hashInfluence = parseInt(
      hashLayers.sha256.substring((i * 4) % 60, (i * 4) % 60 + 4),
      16
    );
    const modulated = (quantumNumbers[i] ^ hashInfluence) % 78;

    if (!seenCards.has(modulated)) {
      seenCards.add(modulated);

      const reversalHash = parseInt(
        hashLayers.reversed.substring((i * 4) % 60, (i * 4) % 60 + 4),
        16
      );
      const isReversed = allowReversals && (reversalHash % 2 === 0);

      result.push({ cardId: modulated, isReversed });
    }
  }

  while (result.length < numCards) {
    const fallback = (hashLayers.hashSeed + result.length * 7) % 78;
    if (!seenCards.has(fallback)) {
      seenCards.add(fallback);

      const isReversed = allowReversals && ((hashLayers.hashSeed + result.length) % 2 === 0);
      result.push({ cardId: fallback, isReversed });
    }
  }

  return result;
}

export async function fetchQRNG(length: number): Promise<number[]> {
  try {
    const array = new Uint16Array(length);
    crypto.getRandomValues(array);
    return Array.from(array);
  } catch {
    const fallback: number[] = [];
    const seed = Date.now();
    for (let i = 0; i < length; i++) {
      fallback.push(Math.floor(Math.abs(Math.sin(seed + i * 9301 + 49297)) * 65536));
    }
    return fallback;
  }
}
