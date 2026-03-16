import { useEffect } from 'react';
import { Modal, View, Text } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
  withSequence,
  Easing,
  FadeIn,
} from 'react-native-reanimated';
import { COLORS } from '../../constants/theme';

interface MilestoneAnimationProps {
  visible: boolean;
  type: 'major_arcana' | 'full_deck';
  onComplete: () => void;
}

export default function MilestoneAnimation({
  visible,
  type,
  onComplete,
}: MilestoneAnimationProps) {
  const iconOpacity = useSharedValue(0);
  const iconScale = useSharedValue(0.8);
  const shimmerPosition = useSharedValue(-100);

  useEffect(() => {
    if (visible) {
      iconOpacity.value = withTiming(1, { duration: 200 });

      iconScale.value = withSpring(1, {
        damping: 10,
        stiffness: 100,
      });

      shimmerPosition.value = withSequence(
        withTiming(-100, { duration: 0 }),
        withTiming(200, {
          duration: 300,
          easing: Easing.linear,
        })
      );

      setTimeout(() => {
        onComplete();
      }, 800);
    }
  }, [visible]);

  const iconStyle = useAnimatedStyle(() => ({
    opacity: iconOpacity.value,
    transform: [{ scale: iconScale.value }],
  }));

  const shimmerStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: shimmerPosition.value }],
  }));

  const isMajorArcana = type === 'major_arcana';
  const icon = isMajorArcana ? '🧵' : '∞';
  const color = isMajorArcana ? COLORS.gold : COLORS.purple;
  const title = isMajorArcana ? 'Major Arcana Complete' : 'Full Deck Complete';
  const message = isMajorArcana
    ? 'The Major Arcana is yours. Your personal deck awaits.'
    : 'Every thread collected. Weave your complete deck.';

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View
        className="flex-1 items-center justify-center"
        style={{ backgroundColor: 'rgba(0,0,0,0.8)' }}
      >
        <Animated.View
          entering={FadeIn.duration(200)}
          className="items-center px-8 py-12 rounded-2xl"
          style={{ backgroundColor: COLORS.parchment }}
        >
          <View className="relative overflow-hidden">
            <Animated.Text
              style={[
                iconStyle,
                {
                  fontSize: 64,
                  textAlign: 'center',
                },
              ]}
            >
              {icon}
            </Animated.Text>
            <Animated.View
              style={[
                shimmerStyle,
                {
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  backgroundColor: color,
                  opacity: 0.3,
                },
              ]}
            />
          </View>

          <Text className="text-2xl font-bold mt-6 text-center" style={{ color }}>
            {title}
          </Text>
          <Text className="text-base mt-3 text-center" style={{ color: COLORS.textSecondary }}>
            {message}
          </Text>
        </Animated.View>
      </View>
    </Modal>
  );
}
