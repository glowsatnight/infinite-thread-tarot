import { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Modal, Alert } from 'react-native';
import { Sparkles, Brain } from 'lucide-react-native';
import { COLORS } from '../../constants/theme';
import { TarotCard } from '../../types/card';
import CreditGate from '../shop/CreditGate';
import WarpCardButton from './WarpCardButton';
import InterpretationPanel from './InterpretationPanel';
import { interpretReadingViaSupabase } from '../../services/api';

interface CardInfoPanelProps {
  visible: boolean;
  card: TarotCard;
  positionName: string;
  positionQuestion?: string;
  isReversed: boolean;
  spreadName: string;
  question?: string;
  onClose: () => void;
  onWarpComplete?: (imageUrl: string) => void;
}

export default function CardInfoPanel({
  visible,
  card,
  positionName,
  positionQuestion,
  isReversed,
  spreadName,
  question,
  onClose,
  onWarpComplete,
}: CardInfoPanelProps) {
  const [interpretation, setInterpretation] = useState<string | null>(null);
  const [isLoadingInterpretation, setIsLoadingInterpretation] = useState(false);

  const handleGetInterpretation = async () => {
    setIsLoadingInterpretation(true);
    try {
      const result = await interpretReadingViaSupabase(
        [{ name: card.name, isReversed }],
        `Single Card - ${positionName}`,
        [{ name: positionName, question: positionQuestion }],
        question,
        false
      );

      if (result.success && result.interpretation) {
        setInterpretation(result.interpretation);
      } else {
        Alert.alert('Error', result.error || 'Failed to get interpretation');
        setInterpretation(
          `AI interpretation unavailable. Here's what the cards say:\n\n${isReversed ? card.meaningReversed : card.meaningUpright}`
        );
      }
    } catch (error) {
      Alert.alert('Error', 'Connection error. Please try again.');
      setInterpretation(
        `AI interpretation unavailable. Here's what the cards say:\n\n${isReversed ? card.meaningReversed : card.meaningUpright}`
      );
    } finally {
      setIsLoadingInterpretation(false);
    }
  };

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View className="flex-1 justify-end" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
        <View
          className="rounded-t-3xl"
          style={{ backgroundColor: COLORS.parchment, maxHeight: '80%' }}
        >
          <View className="px-6 pt-6 pb-4 border-b" style={{ borderBottomColor: COLORS.divider }}>
            <View className="flex-row items-center justify-between mb-2">
              <Text className="text-2xl font-bold flex-1" style={{ color: COLORS.forest }}>
                {card.name}
              </Text>
              <TouchableOpacity onPress={onClose}>
                <Text className="text-base font-semibold" style={{ color: COLORS.forest }}>
                  Done
                </Text>
              </TouchableOpacity>
            </View>
            <View className="flex-row items-center">
              <View
                className="px-2 py-1 rounded-full mr-2"
                style={{
                  backgroundColor: card.arcana === 'major' ? COLORS.gold : COLORS.forestLight,
                }}
              >
                <Text className="text-xs font-semibold" style={{ color: COLORS.textInverse }}>
                  {card.arcana === 'major' ? 'Major Arcana' : card.suit}
                </Text>
              </View>
              {isReversed && (
                <View
                  className="px-2 py-1 rounded-full"
                  style={{ backgroundColor: COLORS.purple }}
                >
                  <Text className="text-xs font-semibold" style={{ color: COLORS.textInverse }}>
                    Reversed
                  </Text>
                </View>
              )}
            </View>
          </View>

          <ScrollView className="px-6 py-4">
            <View className="mb-4">
              <Text className="text-sm font-semibold mb-1" style={{ color: COLORS.textSecondary }}>
                Position
              </Text>
              <Text className="text-base font-semibold" style={{ color: COLORS.forest }}>
                {positionName}
              </Text>
              {positionQuestion && (
                <Text className="text-sm mt-1" style={{ color: COLORS.textSecondary }}>
                  {positionQuestion}
                </Text>
              )}
            </View>

            <View className="mb-4">
              <Text className="text-lg font-bold mb-2" style={{ color: COLORS.forest }}>
                Keywords
              </Text>
              <View className="flex-row flex-wrap">
                {card.keywords.map((keyword, index) => (
                  <View
                    key={index}
                    className="px-3 py-1 rounded-full mr-2 mb-2"
                    style={{
                      backgroundColor: isReversed ? COLORS.purple : COLORS.forest,
                    }}
                  >
                    <Text className="text-sm" style={{ color: COLORS.textInverse }}>
                      {keyword}
                    </Text>
                  </View>
                ))}
              </View>
            </View>

            <View className="mb-4">
              <Text className="text-lg font-bold mb-2" style={{ color: COLORS.forest }}>
                {isReversed ? 'Reversed Meaning' : 'Upright Meaning'}
              </Text>
              <Text className="text-base leading-7" style={{ color: COLORS.textPrimary }}>
                {isReversed ? card.meaningReversed : card.meaningUpright}
              </Text>
            </View>

            <WarpCardButton
              cardName={card.name}
              isReversed={isReversed}
              positionName={positionName}
              positionMeaning={positionQuestion || positionName}
              spreadName={spreadName}
              question={question}
              onWarpComplete={onWarpComplete}
            />

            {!interpretation && !isLoadingInterpretation && (
              <CreditGate cost={1} action="interpretation" onProceed={handleGetInterpretation}>
                <TouchableOpacity
                  className="w-full py-4 rounded-lg flex-row items-center justify-center mb-4"
                  style={{ backgroundColor: COLORS.forest }}
                  activeOpacity={0.7}
                >
                  <Brain size={20} color={COLORS.textInverse} />
                  <Text className="ml-2 font-bold" style={{ color: COLORS.textInverse }}>
                    Get AI Interpretation
                  </Text>
                </TouchableOpacity>
              </CreditGate>
            )}

            <InterpretationPanel
              interpretation={interpretation || ''}
              isLoading={isLoadingInterpretation}
            />
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}
