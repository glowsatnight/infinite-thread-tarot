import { View, Text } from 'react-native';
import { COLORS } from '../constants/theme';

export default function SettingsScreen() {
  return (
    <View className="flex-1 items-center justify-center" style={{ backgroundColor: COLORS.parchment }}>
      <Text className="text-3xl font-bold" style={{ color: COLORS.forest }}>
        Settings
      </Text>
      <Text className="text-base mt-4" style={{ color: COLORS.textSecondary }}>
        Settings screen placeholder
      </Text>
    </View>
  );
}
