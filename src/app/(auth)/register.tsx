import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, Alert, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { Link, useRouter } from 'expo-router';
import { COLORS } from '../../constants/theme';
import { useAuth } from '../../context/AuthContext';

export default function RegisterScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { signUp } = useAuth();
  const router = useRouter();

  const handleSignUp = async () => {
    if (!email || !password || !confirmPassword) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    const { error } = await signUp(email, password);
    setLoading(false);

    if (error) {
      Alert.alert('Sign Up Failed', error.message);
    } else {
      Alert.alert(
        'Success',
        'Account created successfully! Please sign in.',
        [{ text: 'OK', onPress: () => router.replace('/(auth)/login') }]
      );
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
              Create Account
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
              className="w-full px-4 py-3 mb-4 rounded-lg"
              style={{ backgroundColor: COLORS.parchment, color: COLORS.textPrimary, borderWidth: 1, borderColor: COLORS.border }}
              placeholder="Password"
              placeholderTextColor={COLORS.textMuted}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              editable={!loading}
            />

            <TextInput
              className="w-full px-4 py-3 mb-6 rounded-lg"
              style={{ backgroundColor: COLORS.parchment, color: COLORS.textPrimary, borderWidth: 1, borderColor: COLORS.border }}
              placeholder="Confirm Password"
              placeholderTextColor={COLORS.textMuted}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry
              editable={!loading}
            />

            <TouchableOpacity
              className="w-full py-4 rounded-lg mb-4"
              style={{ backgroundColor: COLORS.forest }}
              onPress={handleSignUp}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color={COLORS.textInverse} />
              ) : (
                <Text className="text-center font-semibold text-base" style={{ color: COLORS.textInverse }}>
                  Create Account
                </Text>
              )}
            </TouchableOpacity>

            <Link href="/(auth)/login" asChild>
              <TouchableOpacity disabled={loading}>
                <Text className="text-center text-base" style={{ color: COLORS.forest }}>
                  Already have an account? <Text className="font-semibold">Sign In</Text>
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
