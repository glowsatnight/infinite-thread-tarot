import { useState, useEffect } from 'react';
import { Modal, View, Text, TouchableOpacity, ScrollView, Switch } from 'react-native';
import { X, Settings } from 'lucide-react-native';
import { COLORS } from '../../constants/theme';
import { useCustomDecks } from '../../hooks/useCustomDecks';
import { supabase } from '../../lib/supabase';

interface ReadingSettingsProps {
  visible: boolean;
  onClose: () => void;
  selectedDeckId?: string;
  onDeckChange?: (deckId: string | undefined) => void;
}

export default function ReadingSettings({
  visible,
  onClose,
  selectedDeckId,
  onDeckChange,
}: ReadingSettingsProps) {
  const [userId, setUserId] = useState<string | undefined>();
  const [allowReversals, setAllowReversals] = useState(true);
  const [cardSubset, setCardSubset] = useState<'full' | 'major' | 'minor'>('full');

  const { decks } = useCustomDecks(userId);

  useEffect(() => {
    supabase.auth.getUser().then((result) => {
      setUserId(result.data.user?.id);
    });
  }, []);

  const handleDeckSelect = (deckId: string | undefined) => {
    if (onDeckChange) {
      onDeckChange(deckId);
    }
  };

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View className="flex-1 justify-end" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
        <View
          className="rounded-t-3xl"
          style={{ backgroundColor: COLORS.parchment, maxHeight: '70%' }}
        >
          <View
            className="flex-row items-center justify-between px-6 pt-6 pb-4 border-b"
            style={{ borderBottomColor: COLORS.divider }}
          >
            <View className="flex-row items-center">
              <Settings size={24} color={COLORS.forest} />
              <Text className="text-xl font-bold ml-2" style={{ color: COLORS.forest }}>
                Reading Settings
              </Text>
            </View>
            <TouchableOpacity onPress={onClose}>
              <X size={24} color={COLORS.textSecondary} />
            </TouchableOpacity>
          </View>

          <ScrollView className="px-6 py-4">
            <View className="mb-6">
              <Text className="text-base font-semibold mb-3" style={{ color: COLORS.forest }}>
                Choose Deck
              </Text>

              <TouchableOpacity
                className="p-4 rounded-lg mb-2"
                style={{
                  backgroundColor:
                    !selectedDeckId ? COLORS.forestLight : COLORS.parchmentDark,
                  borderWidth: 1,
                  borderColor: !selectedDeckId ? COLORS.forest : COLORS.border,
                }}
                onPress={() => handleDeckSelect(undefined)}
                activeOpacity={0.7}
              >
                <Text
                  className="font-semibold"
                  style={{
                    color: !selectedDeckId ? COLORS.textInverse : COLORS.textPrimary,
                  }}
                >
                  Standard Deck
                </Text>
                <Text
                  className="text-sm mt-1"
                  style={{
                    color: !selectedDeckId ? COLORS.textInverse : COLORS.textSecondary,
                    opacity: 0.8,
                  }}
                >
                  Classic Rider-Waite or generate new warps
                </Text>
              </TouchableOpacity>

              {decks.map((deck) => (
                <TouchableOpacity
                  key={deck.id}
                  className="p-4 rounded-lg mb-2"
                  style={{
                    backgroundColor:
                      selectedDeckId === deck.id ? COLORS.purple : COLORS.parchmentDark,
                    borderWidth: 1,
                    borderColor: selectedDeckId === deck.id ? COLORS.purple : COLORS.border,
                  }}
                  onPress={() => handleDeckSelect(deck.id)}
                  activeOpacity={0.7}
                >
                  <Text
                    className="font-semibold"
                    style={{
                      color: selectedDeckId === deck.id ? COLORS.textInverse : COLORS.textPrimary,
                    }}
                  >
                    {deck.name}
                  </Text>
                  <Text
                    className="text-sm mt-1"
                    style={{
                      color: selectedDeckId === deck.id ? COLORS.textInverse : COLORS.textSecondary,
                      opacity: 0.8,
                    }}
                  >
                    {deck.deckType === 'major_arcana' ? 'Major Arcana (22 cards)' : 'Full Deck (78 cards)'}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <View className="mb-6">
              <View className="flex-row items-center justify-between mb-2">
                <Text className="text-base font-semibold" style={{ color: COLORS.forest }}>
                  Allow Reversals
                </Text>
                <Switch
                  value={allowReversals}
                  onValueChange={setAllowReversals}
                  trackColor={{ false: COLORS.border, true: COLORS.forest }}
                  thumbColor={COLORS.textInverse}
                />
              </View>
              <Text className="text-sm" style={{ color: COLORS.textSecondary }}>
                Cards may appear upside-down with reversed meanings
              </Text>
            </View>

            <View className="mb-6">
              <Text className="text-base font-semibold mb-3" style={{ color: COLORS.forest }}>
                Card Subset
              </Text>
              {(['full', 'major', 'minor'] as const).map((subset) => (
                <TouchableOpacity
                  key={subset}
                  className="p-3 rounded-lg mb-2"
                  style={{
                    backgroundColor:
                      cardSubset === subset ? COLORS.forestLight : COLORS.parchmentDark,
                    borderWidth: 1,
                    borderColor: cardSubset === subset ? COLORS.forest : COLORS.border,
                  }}
                  onPress={() => setCardSubset(subset)}
                  activeOpacity={0.7}
                >
                  <Text
                    className="font-semibold"
                    style={{
                      color: cardSubset === subset ? COLORS.textInverse : COLORS.textPrimary,
                    }}
                  >
                    {subset === 'full' ? 'Full 78 Cards' : subset === 'major' ? 'Major Arcana Only' : 'Minor Arcana Only'}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}
