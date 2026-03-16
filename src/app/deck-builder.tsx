import { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  FlatList,
  Image,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { ArrowLeft, Save } from 'lucide-react-native';
import { COLORS } from '../constants/theme';
import { TAROT_CARDS } from '../data/cards';
import { DeckCardSlot, CollectedCard } from '../types/collection';
import VersionPicker from '../components/collection/VersionPicker';
import { useCollection } from '../hooks/useCollection';
import { supabase } from '../lib/supabase';

export default function DeckBuilderScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ deckType: 'major_arcana' | 'full_deck' }>();
  const deckType = params.deckType || 'full_deck';

  const [deckName, setDeckName] = useState('');
  const [deckSlots, setDeckSlots] = useState<DeckCardSlot[]>([]);
  const [showVersionPicker, setShowVersionPicker] = useState(false);
  const [selectedCardId, setSelectedCardId] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);
  const [userId, setUserId] = useState<string | undefined>();

  const { collection } = useCollection(userId);

  useEffect(() => {
    supabase.auth.getUser().then((result) => {
      setUserId(result.data.user?.id);
    });
  }, []);

  useEffect(() => {
    if (collection.length > 0) {
      initializeDeckSlots();
    }
  }, [collection]);

  const initializeDeckSlots = () => {
    const cardIds =
      deckType === 'major_arcana'
        ? Array.from({ length: 22 }, (_, i) => i)
        : Array.from({ length: 78 }, (_, i) => i);

    const slots: DeckCardSlot[] = cardIds.map((cardId) => {
      const primaryCard = collection.find((c) => c.cardId === cardId && c.isPrimary);
      return {
        cardId,
        selectedCollectionId: primaryCard?.id,
        imageUrl: primaryCard?.imageUrl,
      };
    });

    setDeckSlots(slots);
  };

  const getVersionsForCard = (cardId: number): CollectedCard[] => {
    return collection.filter((c) => c.cardId === cardId);
  };

  const handleCardPress = (cardId: number) => {
    const versions = getVersionsForCard(cardId);
    if (versions.length === 0) {
      Alert.alert('No Versions', 'You have not collected this card yet.');
      return;
    }

    if (versions.length === 1) {
      return;
    }

    setSelectedCardId(cardId);
    setShowVersionPicker(true);
  };

  const handleVersionSelect = (collectionId: string, imageUrl: string) => {
    if (selectedCardId === null) return;

    setDeckSlots((prev) =>
      prev.map((slot) =>
        slot.cardId === selectedCardId
          ? { ...slot, selectedCollectionId: collectionId, imageUrl }
          : slot
      )
    );
  };

  const handleSaveDeck = async () => {
    if (!deckName.trim()) {
      Alert.alert('Name Required', 'Please enter a name for your deck.');
      return;
    }

    const incompleteSlots = deckSlots.filter((s) => !s.selectedCollectionId);
    if (incompleteSlots.length > 0) {
      Alert.alert(
        'Incomplete Deck',
        `You are missing ${incompleteSlots.length} cards. Collect all cards before saving.`
      );
      return;
    }

    setSaving(true);
    try {
      if (!userId) throw new Error('Not authenticated');

      const cardMappings: Record<number, string> = {};
      deckSlots.forEach((slot) => {
        if (slot.selectedCollectionId) {
          cardMappings[slot.cardId] = slot.selectedCollectionId;
        }
      });

      const { error } = await supabase.from('custom_decks').insert({
        user_id: userId,
        name: deckName.trim(),
        deck_type: deckType,
        card_mappings: cardMappings,
      });

      if (error) throw error;

      Alert.alert('Success', 'Your custom deck has been saved!', [
        { text: 'OK', onPress: () => router.back() },
      ]);
    } catch (error) {
      Alert.alert('Error', 'Failed to save deck. Please try again.');
      console.error('Save deck error:', error);
    } finally {
      setSaving(false);
    }
  };

  const renderCardSlot = ({ item }: { item: DeckCardSlot }) => {
    const card = TAROT_CARDS.find((c) => c.id === item.cardId);
    if (!card) return null;

    const versions = getVersionsForCard(item.cardId);
    const hasMultipleVersions = versions.length > 1;

    return (
      <TouchableOpacity
        className="m-1 rounded-lg overflow-hidden"
        style={{
          width: 100,
          aspectRatio: 0.58,
          backgroundColor: COLORS.parchmentDark,
          opacity: item.imageUrl ? 1 : 0.4,
        }}
        onPress={() => handleCardPress(item.cardId)}
        activeOpacity={0.7}
      >
        {item.imageUrl ? (
          <Image
            source={{ uri: item.imageUrl }}
            style={{ width: '100%', height: '100%' }}
            resizeMode="cover"
          />
        ) : (
          <View className="flex-1 items-center justify-center p-2">
            <Text
              className="text-xs text-center"
              style={{ color: COLORS.textMuted }}
              numberOfLines={2}
            >
              {card.name}
            </Text>
          </View>
        )}
        {hasMultipleVersions && (
          <View
            className="absolute top-1 right-1 w-5 h-5 rounded-full items-center justify-center"
            style={{ backgroundColor: COLORS.gold }}
          >
            <Text style={{ color: COLORS.textInverse, fontSize: 10, fontWeight: 'bold' }}>
              {versions.length}
            </Text>
          </View>
        )}
      </TouchableOpacity>
    );
  };

  const selectedCard =
    selectedCardId !== null ? TAROT_CARDS.find((c) => c.id === selectedCardId) : null;

  return (
    <View className="flex-1" style={{ backgroundColor: COLORS.parchment }}>
      <View
        className="flex-row items-center px-4 pt-12 pb-4"
        style={{ backgroundColor: COLORS.forestDark }}
      >
        <TouchableOpacity onPress={() => router.back()} className="mr-4">
          <ArrowLeft size={24} color={COLORS.textInverse} />
        </TouchableOpacity>
        <Text className="text-2xl font-bold" style={{ color: COLORS.textInverse }}>
          Deck Builder
        </Text>
      </View>

      <View className="px-4 py-4">
        <Text className="text-sm font-semibold mb-2" style={{ color: COLORS.textSecondary }}>
          Deck Name
        </Text>
        <TextInput
          className="px-4 py-3 rounded-lg text-base"
          style={{
            backgroundColor: COLORS.parchmentDark,
            color: COLORS.textPrimary,
            borderWidth: 1,
            borderColor: COLORS.border,
          }}
          placeholder="My Custom Deck"
          placeholderTextColor={COLORS.textMuted}
          value={deckName}
          onChangeText={setDeckName}
        />
      </View>

      <Text className="px-4 pb-2 text-sm" style={{ color: COLORS.textSecondary }}>
        {deckType === 'major_arcana' ? 'Major Arcana (22 cards)' : 'Complete Deck (78 cards)'}
      </Text>

      <FlatList
        data={deckSlots}
        renderItem={renderCardSlot}
        keyExtractor={(item) => item.cardId.toString()}
        numColumns={3}
        contentContainerStyle={{ padding: 8 }}
        columnWrapperStyle={{ justifyContent: 'space-around' }}
      />

      <View className="px-4 pb-6">
        <TouchableOpacity
          className="py-4 rounded-lg flex-row items-center justify-center"
          style={{ backgroundColor: saving ? COLORS.border : COLORS.forest }}
          onPress={handleSaveDeck}
          disabled={saving}
          activeOpacity={0.7}
        >
          {saving ? (
            <ActivityIndicator size="small" color={COLORS.textInverse} />
          ) : (
            <>
              <Save size={20} color={COLORS.textInverse} />
              <Text className="ml-2 font-bold" style={{ color: COLORS.textInverse }}>
                Save Deck
              </Text>
            </>
          )}
        </TouchableOpacity>
      </View>

      {selectedCard && (
        <VersionPicker
          visible={showVersionPicker}
          cardName={selectedCard.name}
          versions={getVersionsForCard(selectedCard.id)}
          selectedId={deckSlots.find((s) => s.cardId === selectedCard.id)?.selectedCollectionId}
          onSelect={handleVersionSelect}
          onClose={() => setShowVersionPicker(false)}
        />
      )}
    </View>
  );
}
