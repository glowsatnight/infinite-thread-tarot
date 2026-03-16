import { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import { COLORS } from '../constants/theme';
import { CardFilter } from '../types/collection';
import DualProgressMeter from '../components/collection/DualProgressMeter';
import CollectionGrid from '../components/collection/CollectionGrid';
import MilestoneAnimation from '../components/collection/MilestoneAnimation';
import { TAROT_CARDS } from '../data/cards';

export default function CollectionScreen() {
  const router = useRouter();
  const [filter, setFilter] = useState<CardFilter>('all');
  const [showMilestoneAnimation, setShowMilestoneAnimation] = useState(false);
  const [milestoneType, setMilestoneType] = useState<'major_arcana' | 'full_deck'>(
    'major_arcana'
  );

  const progress = {
    majorArcanaCount: 0,
    totalUniqueCount: 0,
    majorArcanaComplete: false,
    fullDeckComplete: false,
  };

  const collection: any[] = [];

  const filters: Array<{ key: CardFilter; label: string }> = [
    { key: 'all', label: 'All' },
    { key: 'major', label: 'Major Arcana' },
    { key: 'wands', label: 'Wands' },
    { key: 'cups', label: 'Cups' },
    { key: 'swords', label: 'Swords' },
    { key: 'pentacles', label: 'Pentacles' },
  ];

  const handleCardPress = (card: any, collectedCard?: any) => {
    console.log('Card pressed:', card, collectedCard);
  };

  return (
    <View className="flex-1" style={{ backgroundColor: COLORS.parchment }}>
      <View
        className="flex-row items-center px-4 pt-12 pb-4"
        style={{ backgroundColor: COLORS.forestDark }}
      >
        <TouchableOpacity onPress={() => router.back()} className="mr-4">
          <ArrowLeft size={24} color={COLORS.textInverse} />
        </TouchableOpacity>
        <Text className="text-2xl font-bold" style={{ color: COLORS.textInverse }}>
          Collection
        </Text>
      </View>

      <DualProgressMeter progress={progress} />

      {progress.majorArcanaComplete && (
        <View className="px-4 mb-4">
          <TouchableOpacity
            className="py-3 rounded-lg flex-row items-center justify-center"
            style={{ backgroundColor: COLORS.gold }}
            onPress={() => router.push('/deck-builder?deckType=major_arcana')}
            activeOpacity={0.7}
          >
            <Text className="font-bold" style={{ color: COLORS.textInverse }}>
              Build Major Arcana Deck
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {progress.fullDeckComplete && (
        <View className="px-4 mb-4">
          <TouchableOpacity
            className="py-3 rounded-lg flex-row items-center justify-center"
            style={{ backgroundColor: COLORS.purple }}
            onPress={() => router.push('/deck-builder?deckType=full_deck')}
            activeOpacity={0.7}
          >
            <Text className="font-bold" style={{ color: COLORS.textInverse }}>
              Build Complete Deck
            </Text>
          </TouchableOpacity>
        </View>
      )}

      <ScrollView horizontal showsHorizontalScrollIndicator={false} className="px-4 mb-4">
        {filters.map((f) => (
          <TouchableOpacity
            key={f.key}
            className="mr-2 px-4 py-2 rounded-full"
            style={{
              backgroundColor: filter === f.key ? COLORS.forest : COLORS.parchmentDark,
            }}
            onPress={() => setFilter(f.key)}
          >
            <Text
              className="text-sm font-semibold"
              style={{ color: filter === f.key ? COLORS.textInverse : COLORS.textSecondary }}
            >
              {f.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <CollectionGrid
        cards={TAROT_CARDS}
        collection={collection}
        filter={filter}
        onCardPress={handleCardPress}
      />

      <MilestoneAnimation
        visible={showMilestoneAnimation}
        type={milestoneType}
        onComplete={() => setShowMilestoneAnimation(false)}
      />
    </View>
  );
}
