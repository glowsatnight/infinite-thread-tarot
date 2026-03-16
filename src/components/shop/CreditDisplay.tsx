import { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withRepeat,
  withSequence,
} from 'react-native-reanimated';
import { Coins } from 'lucide-react-native';
import { COLORS } from '../../constants/theme';
import { getCreditBalance, CreditBalance } from '../../lib/credits';

export default function CreditDisplay() {
  const router = useRouter();
  const [balance, setBalance] = useState<CreditBalance | null>(null);
  const pulseScale = useSharedValue(1);

  useEffect(() => {
    loadBalance();
    const interval = setInterval(loadBalance, 30000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (balance && balance.credits === 0) {
      pulseScale.value = withRepeat(
        withSequence(
          withSpring(1.1, { damping: 10 }),
          withSpring(1, { damping: 10 })
        ),
        -1,
        false
      );
    }
  }, [balance?.credits]);

  const loadBalance = async () => {
    const creditBalance = await getCreditBalance();
    setBalance(creditBalance);
  };

  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulseScale.value }],
  }));

  if (!balance) return null;

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={() => router.push('/(tabs)/shop')}
      className="flex-row items-center px-3 py-2 rounded-full"
      style={{ backgroundColor: COLORS.goldDark }}
    >
      <Animated.View style={pulseStyle}>
        <Coins size={20} color={COLORS.textInverse} />
      </Animated.View>
      <Text className="ml-2 font-bold" style={{ color: COLORS.textInverse }}>
        {balance.credits}
      </Text>
    </TouchableOpacity>
  );
}
