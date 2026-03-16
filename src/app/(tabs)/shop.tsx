import { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withSpring,
} from 'react-native-reanimated';
import { Coins, Sparkles, Check } from 'lucide-react-native';
import { COLORS } from '../../constants/theme';
import { getCreditBalance, CREDIT_PACKS, CreditBalance } from '../../lib/credits';

export default function ShopScreen() {
  const [balance, setBalance] = useState<CreditBalance | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'annual'>('annual');

  const pulseScale = useSharedValue(1);

  useEffect(() => {
    loadBalance();
  }, []);

  useEffect(() => {
    if (balance && balance.credits === 0) {
      pulseScale.value = withRepeat(
        withSequence(
          withSpring(1.05, { damping: 10 }),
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

  const handlePurchasePack = (packId: string) => {
    Alert.alert(
      'Coming Soon',
      'Payment processing will be available in the next update via RevenueCat.',
      [{ text: 'OK' }]
    );
  };

  const handleSubscribe = (plan: 'monthly' | 'annual') => {
    Alert.alert(
      'Coming Soon',
      'Subscription processing will be available in the next update via RevenueCat.',
      [{ text: 'OK' }]
    );
  };

  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulseScale.value }],
  }));

  return (
    <View className="flex-1" style={{ backgroundColor: COLORS.parchment }}>
      <View className="px-4 pt-12 pb-4">
        <Text className="text-3xl font-bold" style={{ color: COLORS.forest }}>
          Shop
        </Text>
        <Text className="text-base mt-2" style={{ color: COLORS.textSecondary }}>
          Credits and subscriptions
        </Text>
      </View>

      <ScrollView className="flex-1" contentContainerStyle={{ padding: 16 }}>
        <View
          className="mb-6 p-6 rounded-lg items-center"
          style={{ backgroundColor: COLORS.parchmentDark }}
        >
          <Animated.View style={pulseStyle}>
            <Coins size={48} color={COLORS.gold} />
          </Animated.View>
          <Text className="mt-3 text-sm font-semibold" style={{ color: COLORS.textSecondary }}>
            Your Balance
          </Text>
          <Text className="text-4xl font-bold mt-1" style={{ color: COLORS.forest }}>
            {balance?.credits || 0} credits
          </Text>
          {balance && balance.credits === 0 && (
            <View className="mt-4 px-4 py-2 rounded-full" style={{ backgroundColor: COLORS.gold }}>
              <Text className="text-sm font-bold" style={{ color: COLORS.textInverse }}>
                Get Credits
              </Text>
            </View>
          )}
          {balance && (balance.freeWarpsRemaining > 0 || balance.freeInterpretationsRemaining > 0) && (
            <View className="mt-4 w-full">
              <Text className="text-xs text-center" style={{ color: COLORS.textSecondary }}>
                Free uses remaining:
              </Text>
              <View className="flex-row justify-center mt-1">
                {balance.freeWarpsRemaining > 0 && (
                  <Text className="text-xs mx-2" style={{ color: COLORS.textPrimary }}>
                    {balance.freeWarpsRemaining} warps
                  </Text>
                )}
                {balance.freeInterpretationsRemaining > 0 && (
                  <Text className="text-xs mx-2" style={{ color: COLORS.textPrimary }}>
                    {balance.freeInterpretationsRemaining} interpretations
                  </Text>
                )}
              </View>
            </View>
          )}
        </View>

        <Text className="text-xl font-bold mb-4" style={{ color: COLORS.forest }}>
          Credit Packs
        </Text>

        {CREDIT_PACKS.map((pack, index) => (
          <TouchableOpacity
            key={pack.id}
            className="mb-3 rounded-lg overflow-hidden"
            style={{
              borderWidth: pack.badge ? 2 : 0,
              borderColor: pack.badge ? COLORS.gold : 'transparent',
            }}
            onPress={() => handlePurchasePack(pack.id)}
            activeOpacity={0.7}
          >
            <View
              className="p-4"
              style={{
                backgroundColor: `rgba(196, 169, 98, ${0.1 + index * 0.05})`,
              }}
            >
              <View className="flex-row items-center justify-between mb-2">
                <Text className="text-lg font-bold" style={{ color: COLORS.forest }}>
                  {pack.name}
                </Text>
                {pack.badge && (
                  <View className="px-2 py-1 rounded-full" style={{ backgroundColor: COLORS.gold }}>
                    <Text className="text-xs font-bold" style={{ color: COLORS.textInverse }}>
                      {pack.badge}
                    </Text>
                  </View>
                )}
              </View>
              <View className="flex-row items-center justify-between">
                <View className="flex-row items-center">
                  <Coins size={20} color={COLORS.gold} />
                  <Text className="ml-2 text-2xl font-bold" style={{ color: COLORS.gold }}>
                    {pack.credits}
                  </Text>
                  <Text className="ml-1 text-sm" style={{ color: COLORS.textSecondary }}>
                    credits
                  </Text>
                </View>
                <View className="px-6 py-3 rounded-full" style={{ backgroundColor: COLORS.forest }}>
                  <Text className="font-bold text-lg" style={{ color: COLORS.textInverse }}>
                    {pack.price}
                  </Text>
                </View>
              </View>
            </View>
          </TouchableOpacity>
        ))}

        <View className="mt-8 mb-4">
          <Text className="text-xl font-bold" style={{ color: COLORS.forest }}>
            Thread Weaver Subscription
          </Text>
        </View>

        <View
          className="rounded-lg overflow-hidden"
          style={{
            borderWidth: 3,
            borderColor: COLORS.purple,
          }}
        >
          <View
            className="p-4"
            style={{
              background: `linear-gradient(135deg, ${COLORS.purple}22 0%, ${COLORS.gold}22 100%)`,
            }}
          >
            <View className="flex-row items-center mb-3">
              <Sparkles size={24} color={COLORS.purple} />
              <Text className="ml-2 text-2xl font-bold" style={{ color: COLORS.purple }}>
                Thread Weaver
              </Text>
            </View>

            <View className="flex-row mb-4">
              <TouchableOpacity
                className="flex-1 mr-2 p-4 rounded-lg"
                style={{
                  backgroundColor: selectedPlan === 'monthly' ? COLORS.purple : COLORS.parchmentDark,
                  borderWidth: selectedPlan === 'monthly' ? 2 : 1,
                  borderColor: selectedPlan === 'monthly' ? COLORS.purple : COLORS.border,
                }}
                onPress={() => setSelectedPlan('monthly')}
              >
                <Text
                  className="text-center font-semibold mb-1"
                  style={{ color: selectedPlan === 'monthly' ? COLORS.textInverse : COLORS.textPrimary }}
                >
                  Monthly
                </Text>
                <Text
                  className="text-center text-xl font-bold"
                  style={{ color: selectedPlan === 'monthly' ? COLORS.textInverse : COLORS.forest }}
                >
                  $7.99
                </Text>
                <Text
                  className="text-center text-xs"
                  style={{ color: selectedPlan === 'monthly' ? COLORS.textInverse : COLORS.textSecondary }}
                >
                  per month
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                className="flex-1 ml-2 p-4 rounded-lg"
                style={{
                  backgroundColor: selectedPlan === 'annual' ? COLORS.purple : COLORS.parchmentDark,
                  borderWidth: selectedPlan === 'annual' ? 2 : 1,
                  borderColor: selectedPlan === 'annual' ? COLORS.purple : COLORS.border,
                }}
                onPress={() => setSelectedPlan('annual')}
              >
                <View className="absolute -top-2 -right-2 px-2 py-1 rounded-full" style={{ backgroundColor: COLORS.gold }}>
                  <Text className="text-xs font-bold" style={{ color: COLORS.textInverse }}>
                    BEST VALUE
                  </Text>
                </View>
                <Text
                  className="text-center font-semibold mb-1"
                  style={{ color: selectedPlan === 'annual' ? COLORS.textInverse : COLORS.textPrimary }}
                >
                  Annual
                </Text>
                <Text
                  className="text-center text-xl font-bold"
                  style={{ color: selectedPlan === 'annual' ? COLORS.textInverse : COLORS.forest }}
                >
                  $59.99
                </Text>
                <Text
                  className="text-center text-xs"
                  style={{ color: selectedPlan === 'annual' ? COLORS.textInverse : COLORS.gold }}
                >
                  save 37%
                </Text>
              </TouchableOpacity>
            </View>

            <View className="mb-4">
              {[
                '30 credits per month',
                'Premium AI model (Claude Sonnet 4.6)',
                'Unlimited journal entries',
                'Unlimited custom spreads',
                'Unlimited custom decks',
              ].map((benefit, index) => (
                <View key={index} className="flex-row items-center mb-2">
                  <Check size={16} color={COLORS.success} />
                  <Text className="ml-2 text-sm" style={{ color: COLORS.textPrimary }}>
                    {benefit}
                  </Text>
                </View>
              ))}
            </View>

            <TouchableOpacity
              className="py-4 rounded-lg"
              style={{ backgroundColor: COLORS.purple }}
              onPress={() => handleSubscribe(selectedPlan)}
            >
              <Text className="text-center font-bold text-lg" style={{ color: COLORS.textInverse }}>
                Subscribe {selectedPlan === 'monthly' ? 'Monthly' : 'Annually'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <Text className="text-xs text-center mt-6 mb-4" style={{ color: COLORS.textMuted }}>
          Credits are used for AI-powered card warping and interpretations. All spreads, card meanings, and daily draws are always free.
        </Text>
      </ScrollView>
    </View>
  );
}
