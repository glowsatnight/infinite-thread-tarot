import { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import { Plus } from 'lucide-react-native';
import { COLORS } from '../../../constants/theme';
import { BUILT_IN_SPREADS, getSpreadsByCategory } from '../../../data/spreads';
import { Spread } from '../../../types/spread';
import { getCustomSpreads } from '../../../lib/customSpreads';
import CreditDisplay from '../../../components/shop/CreditDisplay';

type CategoryFilter = 'all' | 'general' | 'love' | 'career' | 'spiritual' | 'custom';

export default function ReadingScreen() {
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [customSpreads, setCustomSpreads] = useState<Spread[]>([]);
  const router = useRouter();

  useEffect(() => {
    loadCustomSpreads();
  }, []);

  const loadCustomSpreads = async () => {
    const spreads = await getCustomSpreads();
    setCustomSpreads(spreads);
  };

  const allSpreads = [...BUILT_IN_SPREADS, ...customSpreads];
  const filteredSpreads = category === 'all'
    ? allSpreads
    : category === 'custom'
    ? customSpreads
    : getSpreadsByCategory(category);

  const categories: { label: string; value: CategoryFilter }[] = [
    { label: 'All', value: 'all' },
    { label: 'General', value: 'general' },
    { label: 'Love', value: 'love' },
    { label: 'Career', value: 'career' },
    { label: 'Spiritual', value: 'spiritual' },
    { label: 'Custom', value: 'custom' },
  ];

  const renderSpreadPreview = (spread: Spread) => {
    const previewSize = 60;
    const dotSize = 4;

    return (
      <View
        style={{
          width: previewSize,
          height: previewSize,
          position: 'relative',
          marginRight: 12,
        }}
      >
        {spread.positions.map((pos, index) => (
          <View
            key={index}
            style={{
              position: 'absolute',
              left: `${pos.x}%`,
              top: `${pos.y}%`,
              width: dotSize,
              height: dotSize,
              borderRadius: dotSize / 2,
              backgroundColor: COLORS.forest,
              transform: [
                { translateX: -dotSize / 2 },
                { translateY: -dotSize / 2 },
              ],
            }}
          />
        ))}
      </View>
    );
  };

  return (
    <View className="flex-1" style={{ backgroundColor: COLORS.parchment }}>
      <View className="px-4 pt-12 pb-4">
        <View className="flex-row items-center justify-between mb-2">
          <Text className="text-3xl font-bold" style={{ color: COLORS.forest }}>
            Choose a Spread
          </Text>
          <CreditDisplay />
        </View>
        <Text className="text-base mb-4" style={{ color: COLORS.textSecondary }}>
          Select a layout for your reading
        </Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="px-4 mb-4"
        style={{ maxHeight: 50 }}
      >
        {categories.map(({ label, value }) => (
          <TouchableOpacity
            key={value}
            className="mr-2 px-4 py-2 rounded-full"
            style={{
              backgroundColor: category === value ? COLORS.forest : COLORS.parchmentDark,
            }}
            onPress={() => setCategory(value)}
          >
            <Text
              className="text-sm font-semibold"
              style={{ color: category === value ? COLORS.textInverse : COLORS.textPrimary }}
            >
              {label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <FlatList
        data={filteredSpreads}
        keyExtractor={item => item.id}
        contentContainerStyle={{ padding: 16 }}
        ListHeaderComponent={
          category === 'custom' ? (
            <TouchableOpacity
              className="mb-4 p-4 rounded-lg flex-row items-center justify-center"
              style={{ backgroundColor: COLORS.forest }}
              onPress={() => router.push('/(tabs)/reading/custom')}
            >
              <Plus size={24} color={COLORS.textInverse} />
              <Text className="ml-2 text-lg font-semibold" style={{ color: COLORS.textInverse }}>
                Create New Spread
              </Text>
            </TouchableOpacity>
          ) : null
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            className="mb-4 p-4 rounded-lg flex-row"
            style={{ backgroundColor: COLORS.parchmentDark }}
            onPress={() => router.push(`/(tabs)/reading/${item.id}`)}
          >
            {renderSpreadPreview(item)}
            <View className="flex-1">
              <View className="flex-row items-center mb-1">
                <Text className="text-lg font-bold flex-1" style={{ color: COLORS.forest }}>
                  {item.name}
                </Text>
                <View
                  className="px-2 py-1 rounded-full"
                  style={{ backgroundColor: COLORS.forestLight }}
                >
                  <Text className="text-xs font-semibold" style={{ color: COLORS.textInverse }}>
                    {item.positions.length} cards
                  </Text>
                </View>
              </View>
              <Text className="text-sm" style={{ color: COLORS.textSecondary }}>
                {item.description}
              </Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
