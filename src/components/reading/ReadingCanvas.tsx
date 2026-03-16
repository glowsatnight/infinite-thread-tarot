import { useState } from 'react';
import { View, ScrollView, Dimensions, TouchableOpacity, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import { COLORS } from '../../constants/theme';
import { Spread } from '../../types/spread';
import { DrawnCard } from '../../types/reading';
import CardSlot from './CardSlot';

interface ReadingCanvasProps {
  spread: Spread;
  cards: DrawnCard[];
  question?: string;
  onCardReveal: (index: number) => void;
  onCardPress: (index: number) => void;
  onCardLongPress: (index: number) => void;
  onSaveToJournal?: () => void;
}

export default function ReadingCanvas({
  spread,
  cards,
  question,
  onCardReveal,
  onCardPress,
  onCardLongPress,
  onSaveToJournal,
}: ReadingCanvasProps) {
  const router = useRouter();
  const screenWidth = Dimensions.get('window').width;
  const canvasWidth = screenWidth - 32;
  const canvasHeight = canvasWidth * 1.2;
  const cardWidth = 120;

  const allRevealed = cards.every(c => c.isRevealed);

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
          <Text className="text-xl font-bold" style={{ color: COLORS.textInverse }}>
            {spread.name}
          </Text>
          {question && (
            <Text className="text-sm mt-1" style={{ color: COLORS.goldLight }} numberOfLines={1}>
              {question}
            </Text>
          )}
        </View>
      </View>

      <ScrollView className="flex-1" contentContainerStyle={{ padding: 16 }}>
        <View
          style={{
            width: canvasWidth,
            height: canvasHeight,
            position: 'relative',
            alignSelf: 'center',
          }}
        >
          {spread.positions.map((position, index) => {
            const drawnCard = cards[index];
            if (!drawnCard) return null;

            const leftPercent = position.x;
            const topPercent = position.y;

            return (
              <View
                key={index}
                style={{
                  position: 'absolute',
                  left: `${leftPercent}%`,
                  top: `${topPercent}%`,
                  transform: [
                    { translateX: -cardWidth / 2 },
                    { translateY: -cardWidth / (2 * 0.58) },
                  ],
                }}
              >
                <CardSlot
                  drawnCard={drawnCard}
                  positionName={position.name}
                  cardWidth={cardWidth}
                  onReveal={() => onCardReveal(index)}
                  onPress={() => onCardPress(index)}
                  onLongPress={() => onCardLongPress(index)}
                />
              </View>
            );
          })}
        </View>

        {allRevealed && (
          <View className="mt-8 space-y-3">
            <TouchableOpacity
              className="w-full py-4 rounded-lg"
              style={{ backgroundColor: COLORS.purple, opacity: 0.5 }}
              disabled
            >
              <Text className="text-center font-semibold text-base" style={{ color: COLORS.textInverse }}>
                Get Full Reading (Premium)
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              className="w-full py-4 rounded-lg"
              style={{ backgroundColor: COLORS.forest }}
              onPress={onSaveToJournal}
            >
              <Text className="text-center font-semibold text-base" style={{ color: COLORS.textInverse }}>
                Save to Journal
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </View>
  );
}
