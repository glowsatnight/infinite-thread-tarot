import { View, Text, ScrollView, ActivityIndicator } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { COLORS } from '../../constants/theme';

interface InterpretationPanelProps {
  interpretation: string;
  isLoading?: boolean;
  model?: string;
}

export default function InterpretationPanel({
  interpretation,
  isLoading = false,
  model,
}: InterpretationPanelProps) {
  if (isLoading) {
    return (
      <View
        className="p-6 rounded-lg mb-4"
        style={{
          backgroundColor: COLORS.parchmentDark,
          borderWidth: 1,
          borderColor: COLORS.gold,
        }}
      >
        <View className="items-center py-8">
          <ActivityIndicator size="large" color={COLORS.gold} />
          <Text className="mt-4 text-center" style={{ color: COLORS.textSecondary }}>
            Consulting the cards...
          </Text>
        </View>
      </View>
    );
  }

  if (!interpretation) {
    return null;
  }

  return (
    <Animated.View
      entering={FadeIn.duration(400)}
      className="p-6 rounded-lg mb-4"
      style={{
        backgroundColor: COLORS.parchmentDark,
        borderWidth: 1,
        borderColor: COLORS.gold,
      }}
    >
      <Text className="text-xl font-bold mb-4" style={{ color: COLORS.forest }}>
        Interpretation
      </Text>
      <ScrollView className="max-h-96">
        <Text
          className="text-base leading-7"
          style={{ color: COLORS.textPrimary, fontSize: 16 }}
        >
          {interpretation}
        </Text>
      </ScrollView>
      {model && (
        <Text className="text-xs mt-4 text-center" style={{ color: COLORS.textMuted }}>
          {model.includes('sonnet') ? 'Premium interpretation' : 'Standard interpretation'}
        </Text>
      )}
    </Animated.View>
  );
}
