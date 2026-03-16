import { Spread } from '../types/spread';

export const BUILT_IN_SPREADS: Spread[] = [
  {
    id: 'single-card',
    name: 'Single Card',
    description: 'Quick daily insight or focused guidance on a specific question',
    category: 'general',
    isBuiltIn: true,
    isPremium: false,
    positions: [
      { index: 1, name: 'The Card', x: 50, y: 50 }
    ]
  },
  {
    id: 'two-card',
    name: 'Two Card',
    description: 'Compare options, explore duality, or see both sides of a situation',
    category: 'general',
    isBuiltIn: true,
    isPremium: false,
    positions: [
      { index: 1, name: 'Option A', x: 30, y: 50 },
      { index: 2, name: 'Option B', x: 70, y: 50 }
    ]
  },
  {
    id: 'three-card',
    name: 'Three Card',
    description: 'Classic past, present, future reading for timeline clarity',
    category: 'general',
    isBuiltIn: true,
    isPremium: false,
    positions: [
      { index: 1, name: 'Past', question: 'What brought you here?', x: 20, y: 50 },
      { index: 2, name: 'Present', question: 'Where are you now?', x: 50, y: 50 },
      { index: 3, name: 'Future', question: 'Where are you heading?', x: 80, y: 50 }
    ]
  },
  {
    id: 'celtic-cross',
    name: 'Celtic Cross',
    description: 'Comprehensive 10-card reading for deep insight into complex situations',
    category: 'general',
    isBuiltIn: true,
    isPremium: false,
    positions: [
      { index: 1, name: 'Present', question: 'The heart of the matter', x: 35, y: 50 },
      { index: 2, name: 'Challenge', question: 'What crosses you', x: 35, y: 50, rotation: 90 },
      { index: 3, name: 'Foundation', question: 'The basis of the situation', x: 35, y: 75 },
      { index: 4, name: 'Recent Past', question: 'What is passing away', x: 20, y: 50 },
      { index: 5, name: 'Crown', question: 'What could be', x: 35, y: 25 },
      { index: 6, name: 'Near Future', question: 'What is approaching', x: 50, y: 50 },
      { index: 7, name: 'Your Approach', question: 'How you see yourself', x: 70, y: 85 },
      { index: 8, name: 'External Influences', question: 'How others see you', x: 70, y: 65 },
      { index: 9, name: 'Hopes & Fears', question: 'What you hope or fear', x: 70, y: 45 },
      { index: 10, name: 'Outcome', question: 'Final result', x: 70, y: 25 }
    ]
  },
  {
    id: 'horseshoe',
    name: 'Horseshoe',
    description: '7-card arc revealing the full spectrum of a situation',
    category: 'general',
    isBuiltIn: true,
    isPremium: false,
    positions: [
      { index: 1, name: 'Past', x: 15, y: 70 },
      { index: 2, name: 'Present', x: 25, y: 45 },
      { index: 3, name: 'Hidden Influences', x: 40, y: 30 },
      { index: 4, name: 'Obstacles', x: 50, y: 25 },
      { index: 5, name: 'Environment', x: 60, y: 30 },
      { index: 6, name: 'Advice', x: 75, y: 45 },
      { index: 7, name: 'Outcome', x: 85, y: 70 }
    ]
  },
  {
    id: 'five-card-cross',
    name: 'Five Card Cross',
    description: 'Elemental cross examining the core issue from all angles',
    category: 'general',
    isBuiltIn: true,
    isPremium: false,
    positions: [
      { index: 1, name: 'Center', question: 'The heart of the matter', x: 50, y: 50 },
      { index: 2, name: 'Above', question: 'Conscious thoughts', x: 50, y: 20 },
      { index: 3, name: 'Below', question: 'Subconscious influences', x: 50, y: 80 },
      { index: 4, name: 'Left', question: 'Past or what supports you', x: 20, y: 50 },
      { index: 5, name: 'Right', question: 'Future or what challenges you', x: 80, y: 50 }
    ]
  },
  {
    id: 'relationship',
    name: 'Relationship',
    description: 'Explore the dynamics between two people or aspects of self',
    category: 'love',
    isBuiltIn: true,
    isPremium: false,
    positions: [
      { index: 1, name: 'You', question: 'Your energy in this connection', x: 25, y: 30 },
      { index: 2, name: 'Them', question: 'Their energy in this connection', x: 75, y: 30 },
      { index: 3, name: 'Your Needs', x: 25, y: 55 },
      { index: 4, name: 'Their Needs', x: 75, y: 55 },
      { index: 5, name: 'Connection', question: 'The bond between you', x: 50, y: 42 },
      { index: 6, name: 'Potential', question: 'Where this could lead', x: 50, y: 75 }
    ]
  },
  {
    id: 'career-path',
    name: 'Career Path',
    description: 'Navigate professional decisions and career development',
    category: 'career',
    isBuiltIn: true,
    isPremium: false,
    positions: [
      { index: 1, name: 'Current Position', x: 50, y: 80 },
      { index: 2, name: 'Challenges', x: 50, y: 65 },
      { index: 3, name: 'Hidden Opportunities', x: 50, y: 50 },
      { index: 4, name: 'Action to Take', x: 50, y: 35 },
      { index: 5, name: 'Outcome', x: 50, y: 20 }
    ]
  },
  {
    id: 'week-ahead',
    name: 'Week Ahead',
    description: 'Daily guidance for the coming seven days',
    category: 'general',
    isBuiltIn: true,
    isPremium: false,
    positions: [
      { index: 1, name: 'Monday', x: 8, y: 50 },
      { index: 2, name: 'Tuesday', x: 22, y: 50 },
      { index: 3, name: 'Wednesday', x: 36, y: 50 },
      { index: 4, name: 'Thursday', x: 50, y: 50 },
      { index: 5, name: 'Friday', x: 64, y: 50 },
      { index: 6, name: 'Saturday', x: 78, y: 50 },
      { index: 7, name: 'Sunday', x: 92, y: 50 }
    ]
  },
  {
    id: 'yes-no',
    name: 'Yes/No',
    description: 'Quick decision helper for binary choices',
    category: 'general',
    isBuiltIn: true,
    isPremium: false,
    positions: [
      { index: 1, name: 'Yes', x: 30, y: 70 },
      { index: 2, name: 'No', x: 70, y: 70 },
      { index: 3, name: 'Clarification', x: 50, y: 30 }
    ]
  },
  {
    id: 'hidden-revealed',
    name: 'Hidden and Revealed',
    description: 'Uncover what lies beneath the surface',
    category: 'general',
    isBuiltIn: true,
    isPremium: false,
    positions: [
      { index: 1, name: 'What You See', x: 30, y: 35 },
      { index: 2, name: 'What Is Hidden', x: 70, y: 35 },
      { index: 3, name: 'What To Embrace', x: 30, y: 65 },
      { index: 4, name: 'What To Release', x: 70, y: 65 }
    ]
  },
  {
    id: 'future-self',
    name: 'Talk with Your Future Self',
    description: 'Receive wisdom from your future perspective',
    category: 'spiritual',
    isBuiltIn: true,
    isPremium: false,
    positions: [
      { index: 1, name: 'Present Self', x: 20, y: 70 },
      { index: 2, name: 'The Bridge', x: 35, y: 55 },
      { index: 3, name: 'Transformation', x: 50, y: 40 },
      { index: 4, name: 'Wisdom Gained', x: 65, y: 30 },
      { index: 5, name: 'Future Self', x: 80, y: 20 }
    ]
  },
  {
    id: 'shadow-work',
    name: 'Shadow Work',
    description: 'Explore and integrate your shadow aspects',
    category: 'spiritual',
    isBuiltIn: true,
    isPremium: false,
    positions: [
      { index: 1, name: 'Conscious Self', x: 50, y: 20 },
      { index: 2, name: 'Emerging Shadow', x: 50, y: 35 },
      { index: 3, name: 'Root of Shadow', x: 50, y: 50 },
      { index: 4, name: 'Gift in Shadow', x: 50, y: 65 },
      { index: 5, name: 'Integration', x: 50, y: 80 }
    ]
  },
  {
    id: 'new-moon',
    name: 'New Moon',
    description: 'Set intentions and plant seeds for the lunar cycle',
    category: 'spiritual',
    isBuiltIn: true,
    isPremium: false,
    positions: [
      { index: 1, name: 'Letting Go', x: 25, y: 65 },
      { index: 2, name: 'Current Energy', x: 40, y: 45 },
      { index: 3, name: 'Intention', x: 50, y: 30 },
      { index: 4, name: 'Action', x: 60, y: 45 },
      { index: 5, name: 'Support', x: 75, y: 65 },
      { index: 6, name: 'Manifestation', x: 50, y: 75 }
    ]
  }
];

export const getSpreadById = (id: string): Spread | undefined => {
  return BUILT_IN_SPREADS.find(spread => spread.id === id);
};

export const getSpreadsByCategory = (category: string): Spread[] => {
  if (category === 'all') return BUILT_IN_SPREADS;
  return BUILT_IN_SPREADS.filter(spread => spread.category === category);
};
