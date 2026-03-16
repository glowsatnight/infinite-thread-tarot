import { ReactNode, useState } from 'react';
import { View, Text, TouchableOpacity, Modal, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { X, Coins } from 'lucide-react-native';
import { COLORS } from '../../constants/theme';
import { canAffordAction, deductCredit, CREDIT_PACKS } from '../../lib/credits';

interface CreditGateProps {
  cost: number;
  action: 'warp' | 'interpretation';
  onProceed: () => void | Promise<void>;
  children: ReactNode;
}

export default function CreditGate({ cost, action, onProceed, children }: CreditGateProps) {
  const router = useRouter();
  const [showInsufficientModal, setShowInsufficientModal] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePress = async () => {
    if (isProcessing) return;

    setIsProcessing(true);

    try {
      const canAfford = await canAffordAction(action);

      if (!canAfford) {
        setShowInsufficientModal(true);
        setIsProcessing(false);
        return;
      }

      const success = await deductCredit(action);

      if (!success) {
        setShowInsufficientModal(true);
        setIsProcessing(false);
        return;
      }

      await onProceed();
    } catch (error) {
      console.error('Error in CreditGate:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <>
      <TouchableOpacity onPress={handlePress} activeOpacity={0.7}>
        {children}
      </TouchableOpacity>

      <Modal
        visible={showInsufficientModal}
        animationType="slide"
        transparent
        onRequestClose={() => setShowInsufficientModal(false)}
      >
        <View className="flex-1 justify-end" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <View
            className="rounded-t-3xl"
            style={{ backgroundColor: COLORS.parchment, maxHeight: '80%' }}
          >
            <View className="px-6 pt-6 pb-4 border-b" style={{ borderBottomColor: COLORS.divider }}>
              <View className="flex-row items-center justify-between">
                <View className="flex-row items-center">
                  <Coins size={24} color={COLORS.gold} />
                  <Text className="ml-2 text-xl font-bold" style={{ color: COLORS.forest }}>
                    Not Enough Credits
                  </Text>
                </View>
                <TouchableOpacity onPress={() => setShowInsufficientModal(false)}>
                  <X size={24} color={COLORS.forest} />
                </TouchableOpacity>
              </View>
            </View>

            <ScrollView className="px-6 py-4">
              <Text className="text-base mb-6" style={{ color: COLORS.textPrimary }}>
                You need {cost} credit{cost > 1 ? 's' : ''} to {action === 'warp' ? 'warp this card' : 'get an AI interpretation'}. Choose a credit pack below:
              </Text>

              {CREDIT_PACKS.map((pack) => (
                <TouchableOpacity
                  key={pack.id}
                  className="mb-3 p-4 rounded-lg flex-row items-center justify-between"
                  style={{
                    backgroundColor: COLORS.parchmentDark,
                    borderWidth: pack.badge ? 2 : 1,
                    borderColor: pack.badge ? COLORS.gold : COLORS.border,
                  }}
                  onPress={() => {
                    setShowInsufficientModal(false);
                    router.push('/(tabs)/shop');
                  }}
                >
                  <View className="flex-1">
                    <View className="flex-row items-center mb-1">
                      <Text className="text-lg font-bold" style={{ color: COLORS.forest }}>
                        {pack.name}
                      </Text>
                      {pack.badge && (
                        <View
                          className="ml-2 px-2 py-1 rounded-full"
                          style={{ backgroundColor: COLORS.gold }}
                        >
                          <Text className="text-xs font-bold" style={{ color: COLORS.textInverse }}>
                            {pack.badge}
                          </Text>
                        </View>
                      )}
                    </View>
                    <Text className="text-sm" style={{ color: COLORS.textSecondary }}>
                      {pack.credits} credits
                    </Text>
                  </View>
                  <View
                    className="px-4 py-2 rounded-full"
                    style={{ backgroundColor: COLORS.forest }}
                  >
                    <Text className="font-semibold" style={{ color: COLORS.textInverse }}>
                      {pack.price}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}

              <View
                className="mt-4 p-4 rounded-lg"
                style={{ backgroundColor: COLORS.purpleLight, opacity: 0.2 }}
              >
                <Text className="text-sm font-semibold mb-2" style={{ color: COLORS.purple }}>
                  Or subscribe to Thread Weaver
                </Text>
                <Text className="text-sm" style={{ color: COLORS.textPrimary }}>
                  Get 30 credits/month + unlimited premium features
                </Text>
                <TouchableOpacity
                  className="mt-3 py-2 px-4 rounded-full self-start"
                  style={{ backgroundColor: COLORS.purple }}
                  onPress={() => {
                    setShowInsufficientModal(false);
                    router.push('/(tabs)/shop');
                  }}
                >
                  <Text className="font-semibold" style={{ color: COLORS.textInverse }}>
                    Learn More
                  </Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </>
  );
}
