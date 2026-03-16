import { useState } from 'react';
import { View, Text, Image, Pressable, Dimensions } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { COLORS, CARD_ASPECT_RATIO } from '../constants/theme';

export default function CardViewerScreen() {
  const { imageUrl, cardName, isReversed } = useLocalSearchParams();
  const router = useRouter();

  const scale = useSharedValue(1);
  const savedScale = useSharedValue(1);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);

  const screenWidth = Dimensions.get('window').width;
  const cardWidth = screenWidth * 0.9;
  const cardHeight = cardWidth / CARD_ASPECT_RATIO;

  const pinchGesture = Gesture.Pinch()
    .onUpdate((e) => {
      scale.value = savedScale.value * e.scale;
    })
    .onEnd(() => {
      if (scale.value < 1) {
        scale.value = withSpring(1);
        savedScale.value = 1;
      } else if (scale.value > 3) {
        scale.value = withSpring(3);
        savedScale.value = 3;
      } else {
        savedScale.value = scale.value;
      }
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: scale.value },
      { translateX: translateX.value },
      { translateY: translateY.value },
    ],
  }));

  const handleClose = () => {
    scale.value = withTiming(1);
    savedScale.value = 1;
    translateX.value = withTiming(0);
    translateY.value = withTiming(0);
    router.back();
  };

  return (
    <View className="flex-1" style={{ backgroundColor: 'rgba(0,0,0,0.95)' }}>
      <Pressable className="flex-1" onPress={handleClose}>
        <View className="flex-1 items-center justify-center">
          <GestureDetector gesture={pinchGesture}>
            <Animated.View
              style={[
                {
                  width: cardWidth,
                  height: cardHeight,
                },
                animatedStyle,
              ]}
            >
              <View
                className="rounded-lg overflow-hidden"
                style={{
                  width: '100%',
                  height: '100%',
                  backgroundColor: COLORS.rose,
                  transform: isReversed === 'true' ? [{ rotate: '180deg' }] : [],
                }}
              >
                <Image
                  source={{ uri: imageUrl as string }}
                  style={{ width: '100%', height: '100%' }}
                  resizeMode="cover"
                />
              </View>
            </Animated.View>
          </GestureDetector>

          <View className="absolute bottom-12 items-center">
            <View
              className="px-6 py-3 rounded-full"
              style={{ backgroundColor: 'rgba(0,0,0,0.7)' }}
            >
              <Text className="text-lg font-semibold" style={{ color: COLORS.textInverse }}>
                {cardName}
              </Text>
            </View>
            {isReversed === 'true' && (
              <View
                className="px-4 py-2 rounded-full mt-2"
                style={{ backgroundColor: COLORS.purple }}
              >
                <Text className="text-sm font-semibold" style={{ color: COLORS.textInverse }}>
                  REVERSED
                </Text>
              </View>
            )}
          </View>
        </View>
      </Pressable>
    </View>
  );
}
