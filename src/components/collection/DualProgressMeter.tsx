import { View, Text } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { useEffect } from 'react';
import { COLORS } from '../../constants/theme';
import { CollectionProgress } from '../../types/collection';

interface DualProgressMeterProps {
  progress: CollectionProgress;
}

export default function DualProgressMeter({ progress }: DualProgressMeterProps) {
  const majorArcanaProgress = useSharedValue(0);
  const fullDeckProgress = useSharedValue(0);

  useEffect(() => {
    majorArcanaProgress.value = withTiming(progress.majorArcanaCount / 22, {
      duration: 400,
      easing: Easing.out(Easing.ease),
    });

    fullDeckProgress.value = withTiming(progress.totalUniqueCount / 78, {
      duration: 400,
      easing: Easing.out(Easing.ease),
    });
  }, [progress.majorArcanaCount, progress.totalUniqueCount]);

  const majorArcanaStyle = useAnimatedStyle(() => ({
    width: `${majorArcanaProgress.value * 100}%`,
  }));

  const fullDeckStyle = useAnimatedStyle(() => ({
    width: `${fullDeckProgress.value * 100}%`,
  }));

  return (
    <View className="px-4 py-6">
      <View className="mb-4">
        <View className="flex-row items-center justify-between mb-2">
          <Text className="text-sm font-semibold" style={{ color: COLORS.textSecondary }}>
            Major Arcana
          </Text>
          <Text className="text-sm font-semibold" style={{ color: COLORS.gold }}>
            {progress.majorArcanaCount} / 22
          </Text>
        </View>
        <View
          className="w-full rounded"
          style={{
            height: 8,
            backgroundColor: COLORS.border,
          }}
        >
          <Animated.View
            style={[
              majorArcanaStyle,
              {
                height: 8,
                borderRadius: 4,
                backgroundColor: COLORS.gold,
              },
            ]}
          />
        </View>
        {progress.majorArcanaComplete && (
          <View className="flex-row items-center justify-center mt-2">
            <Text className="text-xs font-semibold" style={{ color: COLORS.gold }}>
              ✨ Major Arcana Complete
            </Text>
          </View>
        )}
      </View>

      <View>
        <View className="flex-row items-center justify-between mb-2">
          <Text className="text-sm font-semibold" style={{ color: COLORS.textSecondary }}>
            Complete Deck
          </Text>
          <Text className="text-sm font-semibold" style={{ color: COLORS.purple }}>
            {progress.totalUniqueCount} / 78
          </Text>
        </View>
        <View
          className="w-full rounded"
          style={{
            height: 8,
            backgroundColor: COLORS.border,
          }}
        >
          <Animated.View
            style={[
              fullDeckStyle,
              {
                height: 8,
                borderRadius: 4,
                backgroundColor: COLORS.purple,
              },
            ]}
          />
        </View>
        {progress.fullDeckComplete && (
          <View className="flex-row items-center justify-center mt-2">
            <Text className="text-xs font-semibold" style={{ color: COLORS.purple }}>
              🌟 Full Deck Complete
            </Text>
          </View>
        )}
      </View>
    </View>
  );
}
