import { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowLeft, Trash2, Share2 } from 'lucide-react-native';
import { COLORS, CARD_ASPECT_RATIO } from '../constants/theme';
import { getReadings, deleteReading, updateNotes } from '../lib/journal';
import { getSpreadById } from '../data/spreads';
import { getCardById } from '../data/cards';
import { Reading, DrawnCard } from '../types/reading';

export default function ReadingReviewScreen() {
  const { readingId } = useLocalSearchParams();
  const router = useRouter();
  const [reading, setReading] = useState<Reading | null>(null);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    loadReading();
  }, [readingId]);

  const loadReading = async () => {
    const readings = await getReadings();
    const found = readings.find(r => r.id === readingId);
    if (found) {
      setReading(found);
      setNotes('');
    }
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Reading',
      'Are you sure you want to delete this reading? This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await deleteReading(readingId as string);
            router.back();
          },
        },
      ]
    );
  };

  const handleSaveNotes = async () => {
    if (notes.trim()) {
      await updateNotes(readingId as string, notes);
      Alert.alert('Saved', 'Notes updated');
    }
  };

  const handleCardLongPress = (drawnCard: DrawnCard) => {
    const card = getCardById(drawnCard.cardId);
    if (card) {
      router.push({
        pathname: '/card-viewer',
        params: {
          imageUrl: card.imageUrl,
          cardName: card.name,
          isReversed: drawnCard.isReversed.toString(),
        },
      });
    }
  };

  if (!reading) {
    return (
      <View className="flex-1 items-center justify-center" style={{ backgroundColor: COLORS.parchment }}>
        <Text style={{ color: COLORS.textSecondary }}>Loading...</Text>
      </View>
    );
  }

  const spread = getSpreadById(reading.spreadId);

  if (!spread) {
    return null;
  }

  const formatDate = (dateString?: string) => {
    if (!dateString) return 'Just now';
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
  };

  const cardWidth = 100;
  const cardHeight = cardWidth / CARD_ASPECT_RATIO;

  return (
    <View className="flex-1" style={{ backgroundColor: COLORS.parchment }}>
      <View
        className="flex-row items-center px-4 pt-12 pb-4"
        style={{ backgroundColor: COLORS.forestDark }}
      >
        <TouchableOpacity onPress={() => router.back()} className="mr-4">
          <ArrowLeft size={24} color={COLORS.textInverse} />
        </TouchableOpacity>
        <View className="flex-1">
          <Text className="text-xl font-bold" style={{ color: COLORS.textInverse }}>
            {reading.spreadName}
          </Text>
          <Text className="text-sm mt-1" style={{ color: COLORS.goldLight }}>
            {formatDate(reading.createdAt)}
          </Text>
        </View>
        <TouchableOpacity className="ml-2" disabled>
          <Share2 size={24} color={COLORS.textMuted} />
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1" contentContainerStyle={{ padding: 16 }}>
        {reading.question && (
          <View className="mb-6">
            <Text className="text-sm font-semibold mb-2" style={{ color: COLORS.textSecondary }}>
              Question
            </Text>
            <Text className="text-base" style={{ color: COLORS.textPrimary }}>
              {reading.question}
            </Text>
          </View>
        )}

        <View className="mb-6">
          <Text className="text-lg font-bold mb-4" style={{ color: COLORS.forest }}>
            Cards Drawn
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {reading.cards.map((drawnCard, index) => {
              const card = getCardById(drawnCard.cardId);
              const position = spread.positions[index];
              if (!card) return null;

              return (
                <TouchableOpacity
                  key={index}
                  className="mr-4 items-center"
                  onLongPress={() => handleCardLongPress(drawnCard)}
                  delayLongPress={500}
                >
                  <View
                    className="rounded-lg overflow-hidden"
                    style={{
                      width: cardWidth,
                      height: cardHeight,
                      backgroundColor: COLORS.rose,
                      transform: drawnCard.isReversed ? [{ rotate: '180deg' }] : [],
                    }}
                  >
                    <View className="w-full h-full items-center justify-center">
                      <Text className="text-4xl">{card.arcana === 'major' ? '★' : '◆'}</Text>
                    </View>
                  </View>
                  <Text
                    className="text-sm font-semibold mt-2 text-center"
                    style={{ color: COLORS.textPrimary, maxWidth: cardWidth }}
                    numberOfLines={2}
                  >
                    {card.name}
                    {drawnCard.isReversed && ' (R)'}
                  </Text>
                  <Text className="text-xs text-center mt-1" style={{ color: COLORS.textSecondary }}>
                    {position.name}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        <View className="mb-6">
          <Text className="text-lg font-bold mb-3" style={{ color: COLORS.forest }}>
            Personal Notes
          </Text>
          <TextInput
            className="w-full px-4 py-3 rounded-lg"
            style={{
              backgroundColor: COLORS.parchmentDark,
              color: COLORS.textPrimary,
              borderWidth: 1,
              borderColor: COLORS.border,
              minHeight: 120,
            }}
            placeholder="Add your thoughts and reflections..."
            placeholderTextColor={COLORS.textMuted}
            value={notes}
            onChangeText={setNotes}
            multiline
            textAlignVertical="top"
          />
          {notes.trim() && (
            <TouchableOpacity
              className="mt-3 py-3 rounded-lg"
              style={{ backgroundColor: COLORS.forest }}
              onPress={handleSaveNotes}
            >
              <Text className="text-center font-semibold" style={{ color: COLORS.textInverse }}>
                Save Notes
              </Text>
            </TouchableOpacity>
          )}
        </View>

        <TouchableOpacity
          className="py-4 rounded-lg flex-row items-center justify-center"
          style={{ backgroundColor: COLORS.danger }}
          onPress={handleDelete}
        >
          <Trash2 size={20} color={COLORS.textInverse} />
          <Text className="ml-2 font-semibold text-base" style={{ color: COLORS.textInverse }}>
            Delete Reading
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
