import { useState } from 'react';
import { View, Text, TouchableOpacity, Image, Pressable } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolate,
  Extrapolate,
} from 'react-native-reanimated';
import { COLORS, CARD_ASPECT_RATIO } from '../../constants/theme';
import { getCardById } from '../../data/cards';
import { DrawnCard } from '../../types/reading';

interface CardSlotProps {
  drawnCard: DrawnCard;
  positionName: string;
  cardWidth: number;
  onReveal: () => void;
  onPress?: () => void;
  onLongPress?: () => void;
}

export default function CardSlot({
  drawnCard,
  positionName,
  cardWidth,
  onReveal,
  onPress,
  onLongPress,
}: CardSlotProps) {
  const [isFlipping, setIsFlipping] = useState(false);
  const flipAnimation = useSharedValue(0);
  const cardHeight = cardWidth / CARD_ASPECT_RATIO;

  const card = getCardById(drawnCard.cardId);

  const handleCardPress = () => {
    if (!drawnCard.isRevealed && !isFlipping) {
      setIsFlipping(true);
      flipAnimation.value = withTiming(180, { duration: 600 }, () => {
        setIsFlipping(false);
        onReveal();
      });
    } else if (drawnCard.isRevealed && onPress) {
      onPress();
    }
  };

  const frontAnimatedStyle = useAnimatedStyle(() => {
    const rotateY = interpolate(
      flipAnimation.value,
      [0, 180],
      [0, 180],
      Extrapolate.CLAMP
    );

    return {
      transform: [
        { perspective: 1000 },
        { rotateY: `${rotateY}deg` },
        {
          scale: withTiming(drawnCard.isRevealed && !isFlipping ? 1 : 1, {
            duration: 150,
          }),
        },
      ],
      backfaceVisibility: 'hidden' as const,
      opacity: interpolate(rotateY, [0, 90], [1, 0], Extrapolate.CLAMP),
    };
  });

  const backAnimatedStyle = useAnimatedStyle(() => {
    const rotateY = interpolate(
      flipAnimation.value,
      [0, 180],
      [180, 360],
      Extrapolate.CLAMP
    );

    return {
      transform: [
        { perspective: 1000 },
        { rotateY: `${rotateY}deg` },
        drawnCard.isReversed && drawnCard.isRevealed
          ? { rotate: '180deg' }
          : { rotate: '0deg' },
      ],
      backfaceVisibility: 'hidden' as const,
      opacity: interpolate(rotateY, [180, 270], [0, 1], Extrapolate.CLAMP),
    };
  });

  return (
    <View className="items-center">
      <Pressable
        onPress={handleCardPress}
        onLongPress={drawnCard.isRevealed ? onLongPress : undefined}
        delayLongPress={500}
      >
        <View style={{ width: cardWidth, height: cardHeight }}>
          <Animated.View
            style={[
              {
                position: 'absolute',
                width: cardWidth,
                height: cardHeight,
                borderRadius: 8,
                overflow: 'hidden',
                backgroundColor: COLORS.forestDark,
              },
              frontAnimatedStyle,
            ]}
          >
            <View
              className="flex-1 items-center justify-center"
              style={{ backgroundColor: COLORS.forestDark }}
            >
              <Text className="text-4xl" style={{ color: COLORS.gold }}>
                ✦
              </Text>
            </View>
          </Animated.View>

          <Animated.View
            style={[
              {
                position: 'absolute',
                width: cardWidth,
                height: cardHeight,
                borderRadius: 8,
                overflow: 'hidden',
                backgroundColor: COLORS.rose,
              },
              backAnimatedStyle,
            ]}
          >
            {card && (
              <Image
                source={{ uri: card.imageUrl }}
                style={{ width: '100%', height: '100%' }}
                resizeMode="cover"
              />
            )}
          </Animated.View>
        </View>
      </Pressable>

      {drawnCard.isRevealed && card && (
        <View className="mt-2 items-center">
          <Text
            className="text-sm font-semibold text-center"
            style={{ color: COLORS.textPrimary }}
            numberOfLines={2}
          >
            {card.name}
            {drawnCard.isReversed && ' (R)'}
          </Text>
          <Text className="text-xs text-center mt-1" style={{ color: COLORS.textSecondary }}>
            {positionName}
          </Text>
        </View>
      )}
    </View>
  );
}
