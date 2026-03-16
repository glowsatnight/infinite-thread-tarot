import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, Alert, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { Link } from 'expo-router';
import { COLORS } from '../../constants/theme';
import { useAuth } from '../../context/AuthContext';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { signIn, signInAnonymously } = useAuth();

  const handleSignIn = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter both email and password');
      return;
    }

    setLoading(true);
    const { error } = await signIn(email, password);
    setLoading(false);

    if (error) {
      Alert.alert('Sign In Failed', error.message);
    }
  };

  const handleGuestSignIn = async () => {
    setLoading(true);
    const { error } = await signInAnonymously();
    setLoading(false);

    if (error) {
      Alert.alert('Guest Sign In Failed', error.message);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1"
      style={{ backgroundColor: COLORS.parchment }}
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
      >
        <View className="flex-1 items-center justify-center px-6">
          <Text
            className="text-4xl font-bold mb-2"
            style={{ color: COLORS.forest, fontFamily: 'System' }}
          >
            Infinite Thread Tarot
          </Text>
          <Text className="text-base mb-12" style={{ color: COLORS.textSecondary }}>
            Every card is a thread. Every reading weaves your story.
          </Text>

          <View className="w-full max-w-sm p-8 rounded-2xl" style={{ backgroundColor: COLORS.parchmentDark }}>
            <Text className="text-2xl font-bold mb-6 text-center" style={{ color: COLORS.forest }}>
              Sign In
            </Text>

            <TextInput
              className="w-full px-4 py-3 mb-4 rounded-lg"
              style={{ backgroundColor: COLORS.parchment, color: COLORS.textPrimary, borderWidth: 1, borderColor: COLORS.border }}
              placeholder="Email"
              placeholderTextColor={COLORS.textMuted}
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
              editable={!loading}
            />

            <TextInput
              className="w-full px-4 py-3 mb-6 rounded-lg"
              style={{ backgroundColor: COLORS.parchment, color: COLORS.textPrimary, borderWidth: 1, borderColor: COLORS.border }}
              placeholder="Password"
              placeholderTextColor={COLORS.textMuted}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              editable={!loading}
            />

            <TouchableOpacity
              className="w-full py-4 rounded-lg mb-4"
              style={{ backgroundColor: COLORS.forest }}
              onPress={handleSignIn}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color={COLORS.textInverse} />
              ) : (
                <Text className="text-center font-semibold text-base" style={{ color: COLORS.textInverse }}>
                  Sign In
                </Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              className="w-full py-4 rounded-lg mb-4"
              style={{ backgroundColor: COLORS.gold }}
              onPress={handleGuestSignIn}
              disabled={loading}
            >
              <Text className="text-center font-semibold text-base" style={{ color: COLORS.textPrimary }}>
                Continue as Guest
              </Text>
            </TouchableOpacity>

            <Link href="/(auth)/register" asChild>
              <TouchableOpacity disabled={loading}>
                <Text className="text-center text-base" style={{ color: COLORS.forest }}>
                  Don't have an account? <Text className="font-semibold">Create Account</Text>
                </Text>
              </TouchableOpacity>
            </Link>
          </View>

          <Text className="text-xs mt-8 text-center px-8" style={{ color: COLORS.textMuted }}>
            For entertainment purposes only
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
