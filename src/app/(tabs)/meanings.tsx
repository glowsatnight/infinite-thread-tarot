import { useState } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Search } from 'lucide-react-native';
import { COLORS } from '../../constants/theme';
import { searchCards } from '../../data/cards';

export default function MeaningsScreen() {
  const [query, setQuery] = useState('');
  const router = useRouter();

  const results = query.length > 0 ? searchCards(query) : [];

  return (
    <View className="flex-1" style={{ backgroundColor: COLORS.parchment }}>
      <View className="px-4 pt-12 pb-4">
        <Text className="text-3xl font-bold mb-2" style={{ color: COLORS.forest }}>
          Search Meanings
        </Text>
        <Text className="text-base mb-4" style={{ color: COLORS.textSecondary }}>
          Search by card name or keywords
        </Text>

        <View
          className="flex-row items-center px-4 py-3 rounded-lg"
          style={{ backgroundColor: COLORS.parchmentDark, borderWidth: 1, borderColor: COLORS.border }}
        >
          <Search size={20} color={COLORS.textMuted} />
          <TextInput
            className="flex-1 ml-2 text-base"
            style={{ color: COLORS.textPrimary }}
            placeholder="Search cards..."
            placeholderTextColor={COLORS.textMuted}
            value={query}
            onChangeText={setQuery}
            autoCapitalize="none"
            autoCorrect={false}
          />
        </View>
      </View>

      {query.length === 0 ? (
        <View className="flex-1 items-center justify-center px-8">
          <Text className="text-center text-base" style={{ color: COLORS.textMuted }}>
            Start typing to search for cards by name or keywords
          </Text>
        </View>
      ) : results.length === 0 ? (
        <View className="flex-1 items-center justify-center px-8">
          <Text className="text-center text-base" style={{ color: COLORS.textMuted }}>
            No cards found matching "{query}"
          </Text>
        </View>
      ) : (
        <FlatList
          data={results}
          keyExtractor={item => item.id.toString()}
          contentContainerStyle={{ padding: 16 }}
          renderItem={({ item }) => (
            <TouchableOpacity
              className="mb-4 p-4 rounded-lg"
              style={{ backgroundColor: COLORS.parchmentDark }}
              onPress={() => router.push(`/${item.id}`)}
            >
              <Text className="text-lg font-bold mb-2" style={{ color: COLORS.forest }}>
                {item.name}
              </Text>
              <View className="flex-row flex-wrap">
                {item.keywords.map((keyword, index) => (
                  <View
                    key={index}
                    className="px-3 py-1 rounded-full mr-2 mb-2"
                    style={{ backgroundColor: COLORS.forestLight }}
                  >
                    <Text className="text-xs" style={{ color: COLORS.textInverse }}>
                      {keyword}
                    </Text>
                  </View>
                ))}
              </View>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}
