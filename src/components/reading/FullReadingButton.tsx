import { useState } from 'react';
import { TouchableOpacity, Text, Alert } from 'react-native';
import { BookOpen } from 'lucide-react-native';
import { COLORS } from '../../constants/theme';
import CreditGate from '../shop/CreditGate';
import InterpretationPanel from './InterpretationPanel';
import { interpretReadingViaSupabase } from '../../services/api';
import { TarotCard } from '../../types/card';
import { SpreadPosition } from '../../types/spread';

interface FullReadingButtonProps {
  cards: Array<{ card: TarotCard; isReversed: boolean }>;
  positions: SpreadPosition[];
  spreadName: string;
  question?: string;
  isPremium?: boolean;
}

export default function FullReadingButton({
  cards,
  positions,
  spreadName,
  question,
  isPremium = false,
}: FullReadingButtonProps) {
  const [interpretation, setInterpretation] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [model, setModel] = useState<string>();

  const handleGetFullReading = async () => {
    setIsLoading(true);
    try {
      const cardData = cards.map((c) => ({
        name: c.card.name,
        isReversed: c.isReversed,
      }));

      const positionData = positions.map((p) => ({
        name: p.name,
        question: p.question,
      }));

      const result = await interpretReadingViaSupabase(
        cardData,
        spreadName,
        positionData,
        question,
        isPremium
      );

      if (result.success && result.interpretation) {
        setInterpretation(result.interpretation);
        setModel(result.model);
      } else {
        Alert.alert('Error', result.error || 'Failed to get interpretation');

        const fallbackText = cards
          .map((c, i) => {
            const meaning = c.isReversed ? c.card.meaningReversed : c.card.meaningUpright;
            return `${positions[i].name}: ${c.card.name} (${c.isReversed ? 'Reversed' : 'Upright'})\n${meaning}`;
          })
          .join('\n\n');

        setInterpretation(
          `AI interpretation unavailable. Here's what the cards say:\n\n${fallbackText}`
        );
      }
    } catch (error) {
      Alert.alert('Error', 'Connection error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  if (interpretation) {
    return <InterpretationPanel interpretation={interpretation} model={model} />;
  }

  if (isLoading) {
    return <InterpretationPanel interpretation="" isLoading={true} />;
  }

  return (
    <CreditGate cost={1} action="interpretation" onProceed={handleGetFullReading}>
      <TouchableOpacity
        className="w-full py-4 rounded-lg flex-row items-center justify-center mb-6"
        style={{ backgroundColor: COLORS.purple }}
        activeOpacity={0.7}
      >
        <BookOpen size={24} color={COLORS.textInverse} />
        <Text className="ml-2 text-lg font-bold" style={{ color: COLORS.textInverse }}>
          Get Full Reading
        </Text>
      </TouchableOpacity>
    </CreditGate>
  );
}
