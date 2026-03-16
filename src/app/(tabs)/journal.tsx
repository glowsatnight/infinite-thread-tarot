import { useState, useEffect, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, ScrollView, RefreshControl, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import { Star, Search } from 'lucide-react-native';
import { COLORS } from '../../constants/theme';
import { getReadings, getReadingCount } from '../../lib/journal';
import { Reading } from '../../types/reading';

type FilterType = 'all' | 'favorites';

export default function JournalScreen() {
  const router = useRouter();
  const [readings, setReadings] = useState<Reading[]>([]);
  const [filter, setFilter] = useState<FilterType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [readingCount, setReadingCount] = useState(0);

  const loadReadings = async () => {
    const data = await getReadings();
    setReadings(data);
    const count = await getReadingCount();
    setReadingCount(count);
  };

  useEffect(() => {
    loadReadings();
  }, []);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadReadings();
    setRefreshing(false);
  }, []);

  const filteredReadings = readings.filter(reading => {
    if (searchQuery && !reading.question?.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    return true;
  });

  const formatDate = (dateString?: string) => {
    if (!dateString) return 'Just now';
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;

    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <View className="flex-1" style={{ backgroundColor: COLORS.parchment }}>
      <View className="px-4 pt-12 pb-4">
        <View className="flex-row items-center justify-between mb-4">
          <Text className="text-3xl font-bold" style={{ color: COLORS.forest }}>
            Journal
          </Text>
          <Text className="text-sm" style={{ color: COLORS.textSecondary }}>
            {readingCount}/30 readings
          </Text>
        </View>

        <View
          className="flex-row items-center px-4 py-3 rounded-lg mb-4"
          style={{ backgroundColor: COLORS.parchmentDark }}
        >
          <Search size={20} color={COLORS.textMuted} />
          <TextInput
            className="flex-1 ml-2 text-base"
            style={{ color: COLORS.textPrimary }}
            placeholder="Search readings..."
            placeholderTextColor={COLORS.textMuted}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      <FlatList
        data={filteredReadings}
        keyExtractor={(item, index) => item.id || `reading-${index}`}
        contentContainerStyle={{ padding: 16 }}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={
          <View className="items-center py-12">
            <Text className="text-lg font-semibold mb-2" style={{ color: COLORS.textSecondary }}>
              No readings yet
            </Text>
            <Text className="text-sm text-center" style={{ color: COLORS.textMuted }}>
              Complete a reading and save it to your journal
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            className="mb-4 p-4 rounded-lg"
            style={{ backgroundColor: COLORS.parchmentDark }}
            onPress={() =>
              router.push({
                pathname: '/reading-review',
                params: { readingId: item.id },
              })
            }
          >
            <View className="flex-row items-start justify-between mb-2">
              <View className="flex-1">
                <Text className="text-lg font-bold" style={{ color: COLORS.forest }}>
                  {item.spreadName}
                </Text>
                <Text className="text-sm mt-1" style={{ color: COLORS.textSecondary }}>
                  {formatDate(item.createdAt)}
                </Text>
              </View>
              <View
                className="px-3 py-1 rounded-full"
                style={{ backgroundColor: COLORS.forestLight }}
              >
                <Text className="text-xs font-semibold" style={{ color: COLORS.textInverse }}>
                  {item.cards.length} cards
                </Text>
              </View>
            </View>

            {item.question && (
              <Text
                className="text-base mt-2"
                style={{ color: COLORS.textPrimary }}
                numberOfLines={2}
              >
                {item.question}
              </Text>
            )}
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
