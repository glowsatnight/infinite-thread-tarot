import { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS, CARD_ASPECT_RATIO } from '../../constants/theme';
import { TAROT_CARDS } from '../../data/cards';

type FilterType = 'all' | 'major' | 'wands' | 'cups' | 'swords' | 'pentacles';

export default function LearnScreen() {
  const [filter, setFilter] = useState<FilterType>('all');
  const router = useRouter();

  const filteredCards = TAROT_CARDS.filter(card => {
    if (filter === 'all') return true;
    if (filter === 'major') return card.arcana === 'major';
    return card.suit === filter;
  });

  const filters: { label: string; value: FilterType }[] = [
    { label: 'All', value: 'all' },
    { label: 'Major Arcana', value: 'major' },
    { label: 'Wands', value: 'wands' },
    { label: 'Cups', value: 'cups' },
    { label: 'Swords', value: 'swords' },
    { label: 'Pentacles', value: 'pentacles' },
  ];

  return (
    <View className="flex-1" style={{ backgroundColor: COLORS.parchment }}>
      <View className="px-4 pt-12 pb-4">
        <Text className="text-3xl font-bold mb-2" style={{ color: COLORS.forest }}>
          Learn Tarot
        </Text>
        <Text className="text-base mb-4" style={{ color: COLORS.textSecondary }}>
          Explore all 78 cards of the Rider-Waite deck
        </Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="px-4 mb-4"
        style={{ maxHeight: 50 }}
      >
        {filters.map(({ label, value }) => (
          <TouchableOpacity
            key={value}
            className="mr-2 px-4 py-2 rounded-full"
            style={{
              backgroundColor: filter === value ? COLORS.forest : COLORS.parchmentDark,
            }}
            onPress={() => setFilter(value)}
          >
            <Text
              className="text-sm font-semibold"
              style={{ color: filter === value ? COLORS.textInverse : COLORS.textPrimary }}
            >
              {label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <FlatList
        data={filteredCards}
        keyExtractor={item => item.id.toString()}
        numColumns={3}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            className="flex-1 items-center mb-4 mx-1"
            onPress={() => router.push(`/${item.id}`)}
          >
            <View
              className="rounded-lg overflow-hidden mb-2"
              style={{
                width: 100,
                aspectRatio: CARD_ASPECT_RATIO,
                backgroundColor: COLORS.rose,
              }}
            >
              <Image
                source={{ uri: item.imageUrl }}
                style={{ width: '100%', height: '100%' }}
                resizeMode="cover"
              />
            </View>
            <Text
              className="text-xs text-center font-medium"
              style={{ color: COLORS.textPrimary }}
              numberOfLines={2}
            >
              {item.name}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
