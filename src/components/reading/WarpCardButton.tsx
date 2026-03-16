import { useState } from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { Sparkles, Save } from 'lucide-react-native';
import { COLORS } from '../../constants/theme';
import CreditGate from '../shop/CreditGate';
import { warpCard } from '../../services/api';

interface WarpCardButtonProps {
  cardId: number;
  cardName: string;
  isReversed: boolean;
  positionName: string;
  positionMeaning?: string;
  spreadName: string;
  question?: string;
  onWarpComplete?: (imageUrl: string) => void;
  onSaveToCollection?: (imageUrl: string, storagePath: string) => void;
}

export default function WarpCardButton({
  cardId,
  cardName,
  isReversed,
  positionName,
  positionMeaning,
  spreadName,
  question,
  onWarpComplete,
  onSaveToCollection,
}: WarpCardButtonProps) {
  const [isWarping, setIsWarping] = useState(false);
  const [warpedImageUrl, setWarpedImageUrl] = useState<string | null>(null);
  const [warpedStoragePath, setWarpedStoragePath] = useState<string | null>(null);
  const [loadingMessage, setLoadingMessage] = useState('Weaving your thread...');
  const [saved, setSaved] = useState(false);

  const shimmerOpacity = useSharedValue(0.3);

  const handleWarp = async () => {
    setIsWarping(true);

    shimmerOpacity.value = withRepeat(
      withSequence(
        withTiming(0.8, { duration: 1000, easing: Easing.inOut(Easing.ease) }),
        withTiming(0.3, { duration: 1000, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    );

    try {
      setTimeout(() => setLoadingMessage('Consulting the quantum field...'), 3000);
      setTimeout(() => setLoadingMessage('Almost there...'), 10000);

      const result = await warpCard({
        card_name: cardName,
        orientation: isReversed ? 'reversed' : 'upright',
        position_name: positionName,
        position_meaning: positionMeaning || positionName,
        question: question || '',
        spread_name: spreadName,
      });

      if (result.success && result.image_url) {
        setWarpedImageUrl(result.image_url);
        setWarpedStoragePath(`warps/${cardId}/${Date.now()}.png`);
        if (onWarpComplete) {
          onWarpComplete(result.image_url);
        }
      } else {
        Alert.alert('Warp Failed', result.error || 'Unable to warp card');
      }
    } catch (error) {
      Alert.alert('Error', 'Connection error. Please try again.');
    } finally {
      setIsWarping(false);
      setLoadingMessage('Weaving your thread...');
    }
  };

  const shimmerStyle = useAnimatedStyle(() => ({
    opacity: shimmerOpacity.value,
  }));

  const handleSaveToCollection = () => {
    if (warpedImageUrl && warpedStoragePath && onSaveToCollection) {
      onSaveToCollection(warpedImageUrl, warpedStoragePath);
      setSaved(true);
    }
  };

  if (warpedImageUrl) {
    return (
      <View className="mb-4">
        {saved ? (
          <View
            className="p-4 rounded-lg flex-row items-center justify-center"
            style={{ backgroundColor: COLORS.success }}
          >
            <Save size={20} color={COLORS.textInverse} />
            <Text className="ml-2 font-bold" style={{ color: COLORS.textInverse }}>
              Saved to Collection
            </Text>
          </View>
        ) : (
          <>
            <View
              className="p-4 rounded-lg flex-row items-center justify-center mb-2"
              style={{ backgroundColor: COLORS.success, opacity: 0.8 }}
            >
              <Sparkles size={20} color={COLORS.textInverse} />
              <Text className="ml-2 font-bold" style={{ color: COLORS.textInverse }}>
                Card Warped Successfully
              </Text>
            </View>
            <TouchableOpacity
              className="p-4 rounded-lg flex-row items-center justify-center"
              style={{ backgroundColor: COLORS.purple }}
              onPress={handleSaveToCollection}
              activeOpacity={0.7}
            >
              <Save size={20} color={COLORS.textInverse} />
              <Text className="ml-2 font-bold" style={{ color: COLORS.textInverse }}>
                Save to Collection
              </Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    );
  }

  if (isWarping) {
    return (
      <View className="mb-4 p-4 rounded-lg items-center" style={{ backgroundColor: COLORS.parchmentDark }}>
        <Animated.View style={shimmerStyle}>
          <Sparkles size={48} color={COLORS.gold} />
        </Animated.View>
        <ActivityIndicator size="large" color={COLORS.gold} className="mt-4" />
        <Text className="text-center mt-3 font-semibold" style={{ color: COLORS.forest }}>
          {loadingMessage}
        </Text>
      </View>
    );
  }

  return (
    <CreditGate cost={1} action="warp" onProceed={handleWarp}>
      <TouchableOpacity
        className="mb-4 p-4 rounded-lg flex-row items-center justify-center"
        style={{ backgroundColor: COLORS.gold }}
        activeOpacity={0.7}
      >
        <Sparkles size={20} color={COLORS.textInverse} />
        <Text className="ml-2 font-bold" style={{ color: COLORS.textInverse }}>
          Warp This Card
        </Text>
      </TouchableOpacity>
    </CreditGate>
  );
}
