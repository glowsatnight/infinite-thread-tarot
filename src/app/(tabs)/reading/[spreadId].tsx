import { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, Modal } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowLeft, Settings, Star, Sparkles, Hash } from 'lucide-react-native';
import { COLORS, CARD_ASPECT_RATIO } from '../../../constants/theme';
import { getSpreadById } from '../../../data/spreads';

type CardSubset = 'full' | 'major' | 'minor';
type ReadingMode = 'free' | 'quantum';

export default function ReadingSetupScreen() {
  const { spreadId } = useLocalSearchParams();
  const router = useRouter();
  const [question, setQuestion] = useState('');
  const [showSettings, setShowSettings] = useState(false);
  const [allowReversals, setAllowReversals] = useState(true);
  const [cardSubset, setCardSubset] = useState<CardSubset>('full');
  const [readingMode, setReadingMode] = useState<ReadingMode>('free');

  const spread = getSpreadById(spreadId as string);

  if (!spread) {
    return (
      <View className="flex-1 items-center justify-center" style={{ backgroundColor: COLORS.parchment }}>
        <Text style={{ color: COLORS.textSecondary }}>Spread not found</Text>
      </View>
    );
  }

  const renderSpreadPreview = () => {
    const previewWidth = 300;
    const previewHeight = 200;
    const cardWidth = 30;
    const cardHeight = cardWidth / CARD_ASPECT_RATIO;

    return (
      <View
        className="rounded-lg overflow-hidden mb-6"
        style={{
          width: previewWidth,
          height: previewHeight,
          backgroundColor: COLORS.parchmentDark,
          position: 'relative',
        }}
      >
        {spread.positions.map((pos, index) => (
          <View
            key={index}
            style={{
              position: 'absolute',
              left: `${pos.x}%`,
              top: `${pos.y}%`,
              width: cardWidth,
              height: cardHeight,
              backgroundColor: COLORS.forestDark,
              borderRadius: 4,
              transform: [
                { translateX: -cardWidth / 2 },
                { translateY: -cardHeight / 2 },
                { rotate: `${pos.rotation || 0}deg` },
              ],
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text className="text-xs font-bold" style={{ color: COLORS.textInverse }}>
              {pos.index}
            </Text>
          </View>
        ))}
      </View>
    );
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
        <View className="flex-1">
          <Text className="text-2xl font-bold" style={{ color: COLORS.textInverse }}>
            {spread.name}
          </Text>
        </View>
        <TouchableOpacity className="ml-2">
          <Star size={24} color={COLORS.gold} />
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1">
        <View className="px-4 py-6">
          <TouchableOpacity
            className="flex-row items-center justify-between p-4 rounded-lg mb-6"
            style={{ backgroundColor: COLORS.parchmentDark }}
            onPress={() => setShowSettings(true)}
          >
            <View className="flex-row items-center">
              <Settings size={20} color={COLORS.forest} />
              <Text className="ml-2 text-base font-semibold" style={{ color: COLORS.forest }}>
                Reading Settings
              </Text>
            </View>
            <Text className="text-sm" style={{ color: COLORS.textSecondary }}>
              {allowReversals ? 'Reversals On' : 'Reversals Off'} • {cardSubset === 'full' ? 'Full Deck' : cardSubset === 'major' ? 'Major Only' : 'Minor Only'}
            </Text>
          </TouchableOpacity>

          <Text className="text-lg font-bold mb-3" style={{ color: COLORS.forest }}>
            Spread Preview
          </Text>
          <View className="items-center mb-6">
            {renderSpreadPreview()}
          </View>

          <Text className="text-lg font-bold mb-3" style={{ color: COLORS.forest }}>
            Ask a Question (Optional)
          </Text>
          <TextInput
            className="w-full px-4 py-3 mb-6 rounded-lg"
            style={{
              backgroundColor: COLORS.parchmentDark,
              color: COLORS.textPrimary,
              borderWidth: 1,
              borderColor: COLORS.border,
              minHeight: 80,
            }}
            placeholder="Ex: What do I need to know about..."
            placeholderTextColor={COLORS.textMuted}
            value={question}
            onChangeText={setQuestion}
            multiline
            textAlignVertical="top"
          />

          <Text className="text-lg font-bold mb-3" style={{ color: COLORS.forest }}>
            Reading Mode
          </Text>
          <View className="flex-row mb-6">
            <TouchableOpacity
              className="flex-1 mr-2 p-4 rounded-lg"
              style={{
                backgroundColor: readingMode === 'free' ? COLORS.forest : COLORS.parchmentDark,
                borderWidth: readingMode === 'free' ? 2 : 1,
                borderColor: readingMode === 'free' ? COLORS.forest : COLORS.border,
              }}
              onPress={() => setReadingMode('free')}
            >
              <View className="flex-row items-center justify-center mb-2">
                <Hash size={20} color={readingMode === 'free' ? COLORS.textInverse : COLORS.forest} />
                <Text
                  className="ml-2 font-bold"
                  style={{ color: readingMode === 'free' ? COLORS.textInverse : COLORS.forest }}
                >
                  Free Reading
                </Text>
              </View>
              <Text
                className="text-xs text-center"
                style={{ color: readingMode === 'free' ? COLORS.textInverse : COLORS.textSecondary }}
              >
                Hash-based • Instant • Unlimited
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              className="flex-1 ml-2 p-4 rounded-lg"
              style={{
                backgroundColor: readingMode === 'quantum' ? COLORS.purple : COLORS.parchmentDark,
                borderWidth: readingMode === 'quantum' ? 2 : 1,
                borderColor: readingMode === 'quantum' ? COLORS.purple : COLORS.border,
              }}
              onPress={() => setReadingMode('quantum')}
            >
              <View className="flex-row items-center justify-center mb-2">
                <Sparkles size={20} color={readingMode === 'quantum' ? COLORS.textInverse : COLORS.purple} />
                <Text
                  className="ml-2 font-bold"
                  style={{ color: readingMode === 'quantum' ? COLORS.textInverse : COLORS.purple }}
                >
                  Quantum
                </Text>
              </View>
              <Text
                className="text-xs text-center"
                style={{ color: readingMode === 'quantum' ? COLORS.textInverse : COLORS.textSecondary }}
              >
                QRNG • Premium features
              </Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            className="w-full py-4 rounded-lg"
            style={{ backgroundColor: COLORS.forest }}
            onPress={() =>
              router.push({
                pathname: '/(tabs)/reading/reading',
                params: {
                  spreadId,
                  question,
                  allowReversals: allowReversals.toString(),
                  readingMode,
                },
              })
            }
          >
            <Text className="text-center font-semibold text-lg" style={{ color: COLORS.textInverse }}>
              BEGIN READING
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <Modal
        visible={showSettings}
        animationType="slide"
        transparent
        onRequestClose={() => setShowSettings(false)}
      >
        <View className="flex-1 justify-end" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <View
            className="rounded-t-3xl p-6"
            style={{ backgroundColor: COLORS.parchment, maxHeight: '70%' }}
          >
            <View className="flex-row items-center justify-between mb-6">
              <Text className="text-2xl font-bold" style={{ color: COLORS.forest }}>
                Reading Settings
              </Text>
              <TouchableOpacity onPress={() => setShowSettings(false)}>
                <Text className="text-base font-semibold" style={{ color: COLORS.forest }}>
                  Done
                </Text>
              </TouchableOpacity>
            </View>

            <View className="mb-6">
              <Text className="text-lg font-bold mb-3" style={{ color: COLORS.forest }}>
                Allow Reversals
              </Text>
              <View className="flex-row">
                <TouchableOpacity
                  className="flex-1 mr-2 py-3 rounded-lg"
                  style={{ backgroundColor: allowReversals ? COLORS.forest : COLORS.parchmentDark }}
                  onPress={() => setAllowReversals(true)}
                >
                  <Text
                    className="text-center font-semibold"
                    style={{ color: allowReversals ? COLORS.textInverse : COLORS.textPrimary }}
                  >
                    Yes
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  className="flex-1 ml-2 py-3 rounded-lg"
                  style={{ backgroundColor: !allowReversals ? COLORS.forest : COLORS.parchmentDark }}
                  onPress={() => setAllowReversals(false)}
                >
                  <Text
                    className="text-center font-semibold"
                    style={{ color: !allowReversals ? COLORS.textInverse : COLORS.textPrimary }}
                  >
                    No
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            <View>
              <Text className="text-lg font-bold mb-3" style={{ color: COLORS.forest }}>
                Card Subset
              </Text>
              <TouchableOpacity
                className="mb-2 p-4 rounded-lg"
                style={{ backgroundColor: cardSubset === 'full' ? COLORS.forest : COLORS.parchmentDark }}
                onPress={() => setCardSubset('full')}
              >
                <Text
                  className="text-base font-semibold"
                  style={{ color: cardSubset === 'full' ? COLORS.textInverse : COLORS.textPrimary }}
                >
                  Full Deck (78 cards)
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                className="mb-2 p-4 rounded-lg"
                style={{ backgroundColor: cardSubset === 'major' ? COLORS.forest : COLORS.parchmentDark }}
                onPress={() => setCardSubset('major')}
              >
                <Text
                  className="text-base font-semibold"
                  style={{ color: cardSubset === 'major' ? COLORS.textInverse : COLORS.textPrimary }}
                >
                  Major Arcana Only (22 cards)
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                className="p-4 rounded-lg"
                style={{ backgroundColor: cardSubset === 'minor' ? COLORS.forest : COLORS.parchmentDark }}
                onPress={() => setCardSubset('minor')}
              >
                <Text
                  className="text-base font-semibold"
                  style={{ color: cardSubset === 'minor' ? COLORS.textInverse : COLORS.textPrimary }}
                >
                  Minor Arcana Only (56 cards)
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}
