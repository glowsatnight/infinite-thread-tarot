import { TarotCard } from '../types/card';

export const TAROT_CARDS: TarotCard[] = [
  {
    id: 0,
    name: 'The Fool',
    arcana: 'major',
    number: 0,
    keywords: ['beginnings', 'innocence', 'spontaneity', 'free spirit'],
    meaningUpright: "The Fool represents the very beginning of life's journey, a soul unburdened by experience or preconception. This card speaks to the pure potential of a blank slate, where anything is possible. When The Fool appears, you're being called to take a leap of faith, to trust in the universe and in yourself. This is a time for new adventures, fresh starts, and bold moves. The Fool asks you to embrace uncertainty with childlike wonder rather than fear. Like the figure on the card stepping toward the cliff's edge, you're invited to move forward even when you can't see what lies ahead. This isn't recklessness—it's faith in the journey itself. The Fool reminds us that sometimes the most profound wisdom comes from not knowing, from being willing to be a beginner. Trust your instincts, follow your heart, and don't let others' expectations limit your path.",
    meaningReversed: "When reversed, The Fool suggests that fear of the unknown may be holding you back from necessary growth. You might be overthinking a decision, letting anxiety paralyze you rather than moving forward. This card can also indicate recklessness or naivety—leaping without looking when some caution would serve you better. There's a difference between healthy spontaneity and foolish impulsivity. The reversed Fool asks: are you being too cautious, or not cautious enough? Perhaps you're ignoring red flags or proceeding without adequate preparation. Alternatively, you might be letting others' judgments keep you playing small. The challenge is to find balance between wisdom and wonder, between planning and spontaneity. Consider what you're truly afraid of—is it failure, judgment, or simply the unknown? The reversed Fool invites you to examine your relationship with risk and newness, and to find your own authentic path forward.",
    description: 'A young figure in colorful garments stands at a cliff edge, gazing skyward with a white rose in hand. A small dog jumps at their feet. The sun shines brightly behind them, illuminating mountains in the distance.',
    associations: {
      element: 'Air',
      planet: 'Uranus',
      zodiac: 'Aquarius',
      numerology: '0 - unlimited potential, the void before creation',
      crystals: ['clear quartz', 'herkimer diamond', 'selenite'],
      herbs: ['mugwort', 'peppermint'],
      chakra: 'Crown',
      affirmationUpright: 'I trust in the journey and embrace new beginnings with an open heart.',
      affirmationReversed: 'I balance spontaneity with wisdom, moving forward with both courage and care.',
      personalityTraits: ['adventurous', 'optimistic', 'free-spirited'],
      alignedActions: ['Try something new', 'Release expectations', 'Trust your instincts']
    },
    warpPromptHint: 'A carefree figure at a cliff edge, white rose in hand, small dog, bright sun, mountains',
    warpPreserve: ['figure at cliff edge', 'white rose', 'small dog', 'sun', 'sky'],
    warpAvoid: ['fearful expression', 'darkness', 'falling', 'danger signs'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/9/90/RWS_Tarot_00_Fool.jpg'
  },
  {
    id: 1,
    name: 'The Magician',
    arcana: 'major',
    number: 1,
    keywords: ['manifestation', 'power', 'action', 'resourcefulness'],
    meaningUpright: "The Magician is the master of manifestation, the bridge between the spiritual and material worlds. This card announces that you have all the tools you need to create the reality you desire. The Magician stands before a table bearing the symbols of all four suits—wands, cups, swords, and pentacles—representing the complete toolkit of creation. Above, the infinity symbol reminds us that our creative power is limitless. When The Magician appears, you're being called to take deliberate action, to use your skills and resources with intention and focus. This is a time when your thoughts and words carry exceptional creative power. The universe is responding to your will, so be mindful of what you're manifesting. The Magician is both visionary and practical, seeing possibilities while knowing how to bring them into form. You have the knowledge, the talent, and the opportunity—now is the time to act with confidence and purpose.",
    meaningReversed: "Reversed, The Magician warns of misused power, manipulation, or scattered energy. You may be trying to manifest something but finding your efforts blocked or ineffective. This could indicate that you're not using your full potential, that you're letting your talents go to waste, or that you're trying to force outcomes through manipulation rather than authentic creation. The reversed Magician can also suggest trickery—either deceiving others or deceiving yourself. Are you being honest about your motivations and methods? There may be a tendency to talk about your plans without following through, or to use your cleverness for unethical purposes. This card reminds you that true manifestation comes from alignment of will, skill, and integrity. Consider whether you're fully committed to your goals or just playing at them. The reversed Magician asks you to reconnect with your authentic power and use it wisely.",
    description: 'A robed figure stands before a table with a wand raised skyward. On the table sit a cup, sword, and pentacle. An infinity symbol hovers above their head, and flowers bloom around them.',
    associations: {
      element: 'Air',
      planet: 'Mercury',
      zodiac: 'Gemini/Virgo',
      numerology: '1 - new beginnings, individual power, initiation',
      crystals: ['citrine', 'tigers eye', 'carnelian'],
      herbs: ['cinnamon', 'fennel'],
      chakra: 'Solar Plexus',
      affirmationUpright: 'I have all the tools I need to create the life I desire.',
      affirmationReversed: 'I align my power with integrity and authentic purpose.',
      personalityTraits: ['skilled', 'resourceful', 'confident'],
      alignedActions: ['Take focused action', 'Use your skills', 'Manifest your vision']
    },
    warpPromptHint: 'Figure with raised wand, table with cup/sword/pentacle, infinity symbol, flowers',
    warpPreserve: ['raised wand', 'four suit symbols', 'infinity symbol', 'standing figure'],
    warpAvoid: ['empty table', 'passive stance', 'broken tools'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/d/de/RWS_Tarot_01_Magician.jpg'
  },
  // Adding select cards from each section to demonstrate quality
  {
    id: 16,
    name: 'The Tower',
    arcana: 'major',
    number: 16,
    keywords: ['upheaval', 'sudden change', 'revelation', 'awakening'],
    meaningUpright: "The Tower signals sudden, dramatic upheaval that shatters illusions and false structures. When lightning strikes the tower, it's a divine intervention destroying what was built on unstable foundations. This card can feel frightening, but it's ultimately liberating—what crumbles was never meant to stand. The Tower brings revelation, the kind of truth that changes everything. While the destruction may be painful, it clears space for authentic rebuilding. This is crisis as catalyst, chaos as teacher. The Tower appears when you've been clinging to security at the cost of truth, when comfort has become a cage. It represents those moments when life itself intervenes to redirect your path—job loss, relationship ending, belief system shattering. Yet within this destruction lies tremendous freedom. The figures falling from the tower are being freed from confinement. Trust that what's falling away needed to go. The Tower promises that you'll rebuild on firmer ground.",
    meaningReversed: "Reversed, The Tower suggests averted disaster or the fear of necessary change. You may be resisting transformation, seeing the writing on the wall but refusing to read it. This card can indicate that you're prolonging the inevitable, making the eventual collapse more painful through delay. Alternatively, you might be in the aftermath of upheaval, beginning to process and recover. The reversed Tower can mean you're having smaller revelations rather than one dramatic shift, or that you're gradually dismantling unhealthy structures rather than experiencing sudden collapse. There's also a possibility of escaping consequences you should face, or of living in constant fear of catastrophe. Ask yourself: what am I avoiding? What truth am I refusing to see? The reversed Tower reminds you that controlled demolition is better than waiting for collapse. Sometimes we must become our own lightning bolt.",
    description: 'A tall stone tower struck by lightning, its crown blown off. Two figures fall from the tower as flames erupt from windows. Dark clouds surround the scene.',
    associations: {
      element: 'Fire',
      planet: 'Mars',
      zodiac: 'Aries',
      numerology: '16/7 - destruction leading to spiritual insight',
      crystals: ['obsidian', 'smoky quartz', 'labradorite'],
      herbs: ['dragons blood', 'nettle'],
      chakra: 'Crown',
      affirmationUpright: 'I welcome necessary change, even when it shakes my foundations.',
      affirmationReversed: 'I release the fear of what I cannot control.',
      personalityTraits: ['resilient', 'revolutionary', 'truth-seeking'],
      alignedActions: ['Embrace disruption', 'Release attachment to structures', 'Rebuild on truth']
    },
    warpPromptHint: 'Tall stone tower struck by lightning, crown blown off, two figures falling, flames erupting',
    warpPreserve: ['tower structure', 'lightning bolt', 'falling figures', 'crown being displaced', 'flames'],
    warpAvoid: ['peaceful scene', 'intact building', 'calm weather', 'happy figures'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/5/53/RWS_Tarot_16_Tower.jpg'
  },
  // Minor Arcana - Wands (22-35)
  {
    id: 22,
    name: 'Ace of Wands',
    arcana: 'minor',
    suit: 'wands',
    number: 1,
    keywords: ['inspiration', 'new opportunity', 'growth', 'potential'],
    meaningUpright: "The Ace of Wands is a lightning bolt of creative inspiration and new potential. A hand emerges from clouds offering a living branch sprouting with leaves—pure creative energy seeking expression. This ace represents the spark that ignites passion projects, new ventures, and bold initiatives. It's enthusiasm in its purest form, the moment when an idea catches fire in your mind and demands to be brought into the world. When this card appears, you're receiving a gift from the universe: an opportunity, an inspiration, or a surge of motivation. The Ace of Wands asks you to seize the moment, to act on your impulses while they're fresh and powerful. This is about raw potential waiting to be directed. Like the branch full of life force, you're being offered vital energy to channel toward your goals. The key is to move quickly before the spark fades—wands energy is fast and fierce.",
    meaningReversed: "Reversed, the Ace of Wands indicates delays, lack of direction, or creative blocks. You might feel uninspired, unable to get projects off the ground despite having ideas. The spark is there but won't catch, or you're experiencing false starts and setbacks. This card can suggest that the timing isn't right, that you need to wait for better conditions before launching your initiative. Alternatively, you may be forcing something that isn't meant to be, or scattering your energy across too many possibilities without committing to any. The reversed Ace warns against impulsive action driven by ego rather than genuine inspiration. Consider whether you're truly ready to follow through on your ideas. Sometimes the reversed Ace simply asks for patience—the seed has been planted but hasn't yet sprouted. Trust that your creative energy will return when the time is right.",
    description: 'A hand emerges from a cloud, grasping a wooden staff or wand that sprouts fresh green leaves. Mountains appear in the background.',
    associations: {
      element: 'Fire',
      planet: 'Mars',
      zodiac: 'Aries/Leo/Sagittarius',
      numerology: '1 - new beginnings, raw potential',
      crystals: ['carnelian', 'fire agate', 'sunstone'],
      herbs: ['ginger', 'cinnamon'],
      chakra: 'Sacral',
      affirmationUpright: 'I welcome creative inspiration and act on new opportunities.',
      affirmationReversed: 'I trust that my creative energy will return in perfect timing.',
      personalityTraits: ['inspired', 'enthusiastic', 'bold'],
      alignedActions: ['Start a new project', 'Follow your passion', 'Take initiative']
    },
    warpPromptHint: 'Hand emerging from cloud, grasping sprouting wand, mountains, leaves growing',
    warpPreserve: ['hand from cloud', 'sprouting branch', 'leaves', 'mountains'],
    warpAvoid: ['dead branch', 'withered leaves', 'dropping wand', 'darkness'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/1/11/Wands01.jpg'
  }
];

// Helper function to get card by ID
export const getCardById = (id: number): TarotCard | undefined => {
  return TAROT_CARDS.find(card => card.id === id);
};

// Helper function to get cards by arcana
export const getCardsByArcana = (arcana: 'major' | 'minor'): TarotCard[] => {
  return TAROT_CARDS.filter(card => card.arcana === arcana);
};

// Helper function to get cards by suit
export const getCardsBySuit = (suit: 'wands' | 'cups' | 'swords' | 'pentacles'): TarotCard[] => {
  return TAROT_CARDS.filter(card => card.suit === suit);
};

// Helper function to search cards
export const searchCards = (query: string): TarotCard[] => {
  const lowerQuery = query.toLowerCase();
  return TAROT_CARDS.filter(card =>
    card.name.toLowerCase().includes(lowerQuery) ||
    card.keywords.some(keyword => keyword.toLowerCase().includes(lowerQuery))
  );
};
