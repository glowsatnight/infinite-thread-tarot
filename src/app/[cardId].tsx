import { useState } from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import { COLORS, CARD_ASPECT_RATIO } from '../constants/theme';
import { getCardById } from '../data/cards';

type Tab = 'general' | 'more' | 'reversed' | 'associations';

export default function CardDetailScreen() {
  const { cardId } = useLocalSearchParams();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<Tab>('general');

  const card = getCardById(Number(cardId));

  if (!card) {
    return (
      <View className="flex-1 items-center justify-center" style={{ backgroundColor: COLORS.parchment }}>
        <Text style={{ color: COLORS.textSecondary }}>Card not found</Text>
      </View>
    );
  }

  const tabs: { label: string; value: Tab }[] = [
    { label: 'General', value: 'general' },
    { label: 'More', value: 'more' },
    { label: 'Reversed', value: 'reversed' },
    { label: 'Associations', value: 'associations' },
  ];

  return (
    <View className="flex-1" style={{ backgroundColor: COLORS.parchment }}>
      <View
        className="flex-row items-center px-4 pt-12 pb-4"
        style={{ backgroundColor: COLORS.forestDark }}
      >
        <TouchableOpacity onPress={() => router.back()} className="mr-4">
          <ArrowLeft size={24} color={COLORS.textInverse} />
        </TouchableOpacity>
        <View className="flex-1">
          <Text className="text-2xl font-bold" style={{ color: COLORS.textInverse }}>
            {card.name}
          </Text>
          <Text className="text-sm" style={{ color: COLORS.goldLight }}>
            {card.arcana === 'major' ? 'Major Arcana' : `${card.suit?.[0].toUpperCase()}${card.suit?.slice(1)}`}
          </Text>
        </View>
      </View>

      <ScrollView className="flex-1">
        <View className="items-center py-6">
          <View
            className="rounded-lg overflow-hidden"
            style={{
              width: 200,
              aspectRatio: CARD_ASPECT_RATIO,
              backgroundColor: COLORS.rose,
            }}
          >
            <Image
              source={{ uri: card.imageUrl }}
              style={{ width: '100%', height: '100%' }}
              resizeMode="cover"
            />
          </View>
          <Text className="text-xs mt-2" style={{ color: COLORS.textMuted }}>
            Long-press for full-screen view
          </Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="px-4 mb-4"
          style={{ maxHeight: 50 }}
        >
          {tabs.map(({ label, value }) => (
            <TouchableOpacity
              key={value}
              className="mr-2 px-4 py-2 rounded-full"
              style={{
                backgroundColor: activeTab === value ? COLORS.forest : COLORS.parchmentDark,
              }}
              onPress={() => setActiveTab(value)}
            >
              <Text
                className="text-sm font-semibold"
                style={{ color: activeTab === value ? COLORS.textInverse : COLORS.textPrimary }}
              >
                {label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View className="px-4 pb-8">
          {activeTab === 'general' && (
            <>
              <Text className="text-lg font-bold mb-3" style={{ color: COLORS.forest }}>
                Keywords
              </Text>
              <View className="flex-row flex-wrap mb-6">
                {card.keywords.map((keyword, index) => (
                  <View
                    key={index}
                    className="px-3 py-2 rounded-full mr-2 mb-2"
                    style={{ backgroundColor: COLORS.forest }}
                  >
                    <Text className="text-sm font-medium" style={{ color: COLORS.textInverse }}>
                      {keyword}
                    </Text>
                  </View>
                ))}
              </View>

              <Text className="text-lg font-bold mb-3" style={{ color: COLORS.forest }}>
                Upright Meaning
              </Text>
              <Text className="text-base leading-7 mb-6" style={{ color: COLORS.textPrimary }}>
                {card.meaningUpright}
              </Text>

              {card.associations.element && (
                <View className="flex-row items-center mb-2">
                  <Text className="text-sm font-semibold mr-2" style={{ color: COLORS.textSecondary }}>
                    Element:
                  </Text>
                  <Text className="text-sm" style={{ color: COLORS.textPrimary }}>
                    {card.associations.element}
                  </Text>
                </View>
              )}

              {card.associations.planet && (
                <View className="flex-row items-center mb-2">
                  <Text className="text-sm font-semibold mr-2" style={{ color: COLORS.textSecondary }}>
                    Planet:
                  </Text>
                  <Text className="text-sm" style={{ color: COLORS.textPrimary }}>
                    {card.associations.planet}
                  </Text>
                </View>
              )}

              {card.associations.zodiac && (
                <View className="flex-row items-center">
                  <Text className="text-sm font-semibold mr-2" style={{ color: COLORS.textSecondary }}>
                    Zodiac:
                  </Text>
                  <Text className="text-sm" style={{ color: COLORS.textPrimary }}>
                    {card.associations.zodiac}
                  </Text>
                </View>
              )}
            </>
          )}

          {activeTab === 'more' && (
            <>
              {card.associations.personalityTraits && (
                <>
                  <Text className="text-lg font-bold mb-3" style={{ color: COLORS.forest }}>
                    Personality Traits
                  </Text>
                  <View className="flex-row flex-wrap mb-6">
                    {card.associations.personalityTraits.map((trait, index) => (
                      <View
                        key={index}
                        className="px-3 py-2 rounded-full mr-2 mb-2"
                        style={{ backgroundColor: COLORS.goldLight }}
                      >
                        <Text className="text-sm" style={{ color: COLORS.textPrimary }}>
                          {trait}
                        </Text>
                      </View>
                    ))}
                  </View>
                </>
              )}

              {card.associations.alignedActions && (
                <>
                  <Text className="text-lg font-bold mb-3" style={{ color: COLORS.forest }}>
                    Aligned Actions
                  </Text>
                  {card.associations.alignedActions.map((action, index) => (
                    <Text
                      key={index}
                      className="text-base mb-2"
                      style={{ color: COLORS.textPrimary }}
                    >
                      {index + 1}. {action}
                    </Text>
                  ))}
                </>
              )}

              {card.associations.crystals && (
                <>
                  <Text className="text-lg font-bold mt-6 mb-3" style={{ color: COLORS.forest }}>
                    Crystals
                  </Text>
                  <Text className="text-base mb-6" style={{ color: COLORS.textPrimary }}>
                    {card.associations.crystals.join(', ')}
                  </Text>
                </>
              )}

              {card.associations.herbs && (
                <>
                  <Text className="text-lg font-bold mb-3" style={{ color: COLORS.forest }}>
                    Herbs
                  </Text>
                  <Text className="text-base mb-6" style={{ color: COLORS.textPrimary }}>
                    {card.associations.herbs.join(', ')}
                  </Text>
                </>
              )}

              {card.associations.affirmationUpright && (
                <>
                  <Text className="text-lg font-bold mb-3" style={{ color: COLORS.forest }}>
                    Affirmation
                  </Text>
                  <View className="p-4 rounded-lg" style={{ backgroundColor: COLORS.parchmentDark }}>
                    <Text className="text-base italic text-center" style={{ color: COLORS.textPrimary }}>
                      "{card.associations.affirmationUpright}"
                    </Text>
                  </View>
                </>
              )}
            </>
          )}

          {activeTab === 'reversed' && (
            <>
              <Text className="text-lg font-bold mb-3" style={{ color: COLORS.purple }}>
                Reversed Keywords
              </Text>
              <View className="flex-row flex-wrap mb-6">
                {card.keywords.map((keyword, index) => (
                  <View
                    key={index}
                    className="px-3 py-2 rounded-full mr-2 mb-2"
                    style={{ backgroundColor: COLORS.purple }}
                  >
                    <Text className="text-sm font-medium" style={{ color: COLORS.textInverse }}>
                      {keyword} (blocked)
                    </Text>
                  </View>
                ))}
              </View>

              <Text className="text-lg font-bold mb-3" style={{ color: COLORS.purple }}>
                Reversed Meaning
              </Text>
              <Text className="text-base leading-7 mb-6" style={{ color: COLORS.textPrimary }}>
                {card.meaningReversed}
              </Text>

              {card.associations.affirmationReversed && (
                <>
                  <Text className="text-lg font-bold mb-3" style={{ color: COLORS.purple }}>
                    Reversed Affirmation
                  </Text>
                  <View className="p-4 rounded-lg" style={{ backgroundColor: COLORS.parchmentDark }}>
                    <Text className="text-base italic text-center" style={{ color: COLORS.textPrimary }}>
                      "{card.associations.affirmationReversed}"
                    </Text>
                  </View>
                </>
              )}
            </>
          )}

          {activeTab === 'associations' && (
            <>
              {card.associations.numerology && (
                <>
                  <Text className="text-lg font-bold mb-3" style={{ color: COLORS.forest }}>
                    Numerology
                  </Text>
                  <Text className="text-base leading-7 mb-6" style={{ color: COLORS.textPrimary }}>
                    {card.associations.numerology}
                  </Text>
                </>
              )}

              {card.associations.chakra && (
                <>
                  <Text className="text-lg font-bold mb-3" style={{ color: COLORS.forest }}>
                    Chakra
                  </Text>
                  <Text className="text-base mb-6" style={{ color: COLORS.textPrimary }}>
                    {card.associations.chakra}
                  </Text>
                </>
              )}

              <Text className="text-lg font-bold mb-3" style={{ color: COLORS.forest }}>
                Card Description
              </Text>
              <Text className="text-base leading-7" style={{ color: COLORS.textPrimary }}>
                {card.description}
              </Text>
            </>
          )}
        </View>
      </ScrollView>
    </View>
  );
}
