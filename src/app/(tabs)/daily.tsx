import { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
  Easing,
} from 'react-native-reanimated';
import { Flame } from 'lucide-react-native';
import { COLORS, CARD_ASPECT_RATIO } from '../../constants/theme';
import { getTodaysDraw, drawDailyCard, getCurrentStreak, getStreakMilestoneMessage, DailyDraw } from '../../lib/dailyCard';
import { getCardById } from '../../data/cards';
import CreditDisplay from '../../components/shop/CreditDisplay';

export default function DailyScreen() {
  const router = useRouter();
  const [todaysDraw, setTodaysDraw] = useState<DailyDraw | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [streak, setStreak] = useState(0);
  const [isDrawing, setIsDrawing] = useState(false);

  const cardWidth = 200;
  const cardHeight = cardWidth / CARD_ASPECT_RATIO;

  const floatY = useSharedValue(0);
  const rotateY = useSharedValue(0);
  const scale = useSharedValue(1);

  useEffect(() => {
    loadTodaysDraw();
    loadStreak();
  }, []);

  useEffect(() => {
    if (!isRevealed) {
      floatY.value = withRepeat(
        withSequence(
          withTiming(-6, { duration: 2000, easing: Easing.inOut(Easing.ease) }),
          withTiming(6, { duration: 2000, easing: Easing.inOut(Easing.ease) })
        ),
        -1,
        true
      );
    }
  }, [isRevealed]);

  const loadTodaysDraw = async () => {
    const draw = await getTodaysDraw();
    if (draw) {
      setTodaysDraw(draw);
      setIsRevealed(true);
    }
  };

  const loadStreak = async () => {
    const currentStreak = await getCurrentStreak();
    setStreak(currentStreak);
  };

  const handleDraw = async () => {
    if (isDrawing || isRevealed) return;

    setIsDrawing(true);

    try {
      const draw = await drawDailyCard();
      setTodaysDraw(draw);
      setStreak(draw.streak);

      scale.value = withSequence(
        withTiming(1.05, { duration: 150 }),
        withTiming(1, { duration: 150 })
      );

      rotateY.value = withSequence(
        withTiming(90, { duration: 300, easing: Easing.inOut(Easing.ease) }),
        withTiming(0, { duration: 300, easing: Easing.inOut(Easing.ease) })
      );

      setTimeout(() => {
        setIsRevealed(true);
        const milestone = getStreakMilestoneMessage(draw.streak);
        if (milestone) {
          setTimeout(() => {
            Alert.alert('Milestone Reached!', milestone);
          }, 500);
        }
      }, 600);
    } catch (error) {
      Alert.alert('Error', 'Failed to draw daily card');
    } finally {
      setIsDrawing(false);
    }
  };

  const handleCardLongPress = () => {
    if (isRevealed && todaysDraw) {
      const card = getCardById(todaysDraw.cardId);
      if (card) {
        router.push({
          pathname: '/card-viewer',
          params: {
            imageUrl: card.imageUrl,
            cardName: card.name,
            isReversed: todaysDraw.isReversed.toString(),
          },
        });
      }
    }
  };

  const floatingStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: floatY.value },
      { rotateY: `${rotateY.value}deg` },
      { scale: scale.value },
    ],
  }));

  const card = todaysDraw ? getCardById(todaysDraw.cardId) : null;

  return (
    <View className="flex-1" style={{ backgroundColor: COLORS.parchment }}>
      <View className="px-4 pt-12 pb-4">
        <View className="flex-row items-center justify-between mb-2">
          <Text className="text-3xl font-bold" style={{ color: COLORS.forest }}>
            Daily Card
          </Text>
          <CreditDisplay />
        </View>
        <Text className="text-base" style={{ color: COLORS.textSecondary }}>
          {isRevealed ? 'Your card for today' : 'Tap the card to reveal your daily guidance'}
        </Text>
      </View>

      <ScrollView className="flex-1" contentContainerStyle={{ padding: 16 }}>
        <View className="items-center mt-8">
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={handleDraw}
            onLongPress={handleCardLongPress}
            delayLongPress={500}
            disabled={isRevealed || isDrawing}
          >
            <Animated.View
              className="rounded-lg overflow-hidden"
              style={[
                {
                  width: cardWidth,
                  height: cardHeight,
                  backgroundColor: isRevealed ? COLORS.parchmentDark : COLORS.charcoal,
                },
                floatingStyle,
              ]}
            >
              {isRevealed && card ? (
                <View
                  className="w-full h-full items-center justify-center"
                  style={{
                    transform: todaysDraw?.isReversed ? [{ rotate: '180deg' }] : [],
                  }}
                >
                  <Text className="text-6xl">{card.arcana === 'major' ? '★' : '◆'}</Text>
                </View>
              ) : (
                <View className="w-full h-full items-center justify-center">
                  <Text className="text-6xl" style={{ color: COLORS.gold }}>
                    ?
                  </Text>
                </View>
              )}
            </Animated.View>
          </TouchableOpacity>

          {isRevealed && card && todaysDraw && (
            <View className="mt-6 w-full">
              <View className="flex-row items-center justify-center mb-4">
                <Text className="text-2xl font-bold text-center" style={{ color: COLORS.forest }}>
                  {card.name}
                </Text>
                <View
                  className="ml-3 px-3 py-1 rounded-full"
                  style={{ backgroundColor: todaysDraw.isReversed ? COLORS.warning : COLORS.success }}
                >
                  <Text className="text-xs font-semibold" style={{ color: COLORS.textInverse }}>
                    {todaysDraw.isReversed ? 'REVERSED' : 'UPRIGHT'}
                  </Text>
                </View>
              </View>

              <View className="mb-4">
                <Text className="text-sm font-semibold mb-2" style={{ color: COLORS.textSecondary }}>
                  Keywords
                </Text>
                <View className="flex-row flex-wrap">
                  {card.keywords.map((keyword, index) => (
                    <View
                      key={index}
                      className="mr-2 mb-2 px-3 py-1 rounded-full"
                      style={{ backgroundColor: COLORS.forestLight }}
                    >
                      <Text className="text-xs font-semibold" style={{ color: COLORS.textInverse }}>
                        {keyword}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>

              <View className="mb-4">
                <Text className="text-sm font-semibold mb-2" style={{ color: COLORS.textSecondary }}>
                  Meaning
                </Text>
                <Text className="text-base leading-6" style={{ color: COLORS.textPrimary }}>
                  {todaysDraw.isReversed ? card.meaningReversed : card.meaningUpright}
                </Text>
              </View>

              <View
                className="p-4 rounded-lg"
                style={{ backgroundColor: COLORS.parchmentDark, borderLeftWidth: 4, borderLeftColor: COLORS.gold }}
              >
                <Text className="text-sm font-semibold mb-2" style={{ color: COLORS.gold }}>
                  Thought for the Day
                </Text>
                <Text className="text-base italic leading-6" style={{ color: COLORS.textPrimary }}>
                  {todaysDraw.isReversed
                    ? card.associations.affirmationReversed || card.associations.affirmationUpright
                    : card.associations.affirmationUpright}
                </Text>
              </View>
            </View>
          )}
        </View>
      </ScrollView>

      <View
        className="flex-row items-center justify-center py-4"
        style={{ backgroundColor: COLORS.parchmentDark }}
      >
        <Flame size={20} color={streak > 0 ? COLORS.warning : COLORS.textMuted} />
        <Text className="ml-2 text-lg font-semibold" style={{ color: COLORS.textPrimary }}>
          {streak} Day Streak
        </Text>
      </View>
    </View>
  );
}
