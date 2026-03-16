import { useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Alert } from 'react-native';
import ReadingCanvas from '../../../components/reading/ReadingCanvas';
import CardInfoPanel from '../../../components/reading/CardInfoPanel';
import { getSpreadById } from '../../../data/spreads';
import { getCardById } from '../../../data/cards';
import { DrawnCard, selectCardsFromHash, generateHashSeed, Reading } from '../../../types/reading';
import { saveReading, getReadingCount } from '../../../lib/journal';

export default function ReadingScreen() {
  const { spreadId, question, allowReversals } = useLocalSearchParams();
  const router = useRouter();

  const spread = getSpreadById(spreadId as string);
  const [hashSeed] = useState(() =>
    generateHashSeed((question as string) || '', Date.now())
  );
  const [cards, setCards] = useState<DrawnCard[]>(() => {
    return selectCardsFromHash(
      hashSeed,
      spread?.positions.length || 1,
      allowReversals === 'true'
    );
  });

  const [selectedCardIndex, setSelectedCardIndex] = useState<number | null>(null);

  if (!spread) {
    return null;
  }

  const handleCardReveal = (index: number) => {
    setCards(prev =>
      prev.map((card, i) =>
        i === index ? { ...card, isRevealed: true } : card
      )
    );
  };

  const handleCardPress = (index: number) => {
    setSelectedCardIndex(index);
  };

  const handleCardLongPress = (index: number) => {
    const drawnCard = cards[index];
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

  const handleSaveToJournal = async () => {
    const count = await getReadingCount();
    if (count >= 30) {
      Alert.alert(
        'Journal Full',
        'Your journal is full (30/30). Upgrade to Thread Weaver for unlimited entries.',
        [{ text: 'OK' }]
      );
      return;
    }

    const reading: Reading = {
      id: `reading_${Date.now()}`,
      spreadId: spreadId as string,
      spreadName: spread!.name,
      question: question as string,
      cards,
      readingType: 'hash',
      hashSeed,
      createdAt: new Date().toISOString(),
    };

    const success = await saveReading(reading);
    if (success) {
      Alert.alert('Saved', 'Reading saved to your journal', [
        {
          text: 'View Journal',
          onPress: () => router.push('/(tabs)/journal'),
        },
        { text: 'OK' },
      ]);
    }
  };

  const selectedCard = selectedCardIndex !== null ? cards[selectedCardIndex] : null;
  const selectedCardData = selectedCard ? getCardById(selectedCard.cardId) : null;
  const selectedPosition = selectedCardIndex !== null ? spread.positions[selectedCardIndex] : null;

  return (
    <>
      <ReadingCanvas
        spread={spread}
        cards={cards}
        question={question as string}
        onCardReveal={handleCardReveal}
        onCardPress={handleCardPress}
        onCardLongPress={handleCardLongPress}
        onSaveToJournal={handleSaveToJournal}
      />

      {selectedCardData && selectedPosition && selectedCard && (
        <CardInfoPanel
          visible={selectedCardIndex !== null}
          card={selectedCardData}
          positionName={selectedPosition.name}
          positionQuestion={selectedPosition.question}
          isReversed={selectedCard.isReversed}
          onClose={() => setSelectedCardIndex(null)}
        />
      )}
    </>
  );
}
