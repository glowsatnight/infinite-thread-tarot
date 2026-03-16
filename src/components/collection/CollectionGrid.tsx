import { View, Text, TouchableOpacity, FlatList, Image } from 'react-native';
import { Lock } from 'lucide-react-native';
import { COLORS, CARD_ASPECT_RATIO } from '../../constants/theme';
import { CollectedCard, CardFilter } from '../../types/collection';
import { TarotCard } from '../../types/card';

interface CollectionGridProps {
  cards: TarotCard[];
  collection: CollectedCard[];
  filter: CardFilter;
  onCardPress: (card: TarotCard, collectedCard?: CollectedCard) => void;
}

export default function CollectionGrid({
  cards,
  collection,
  filter,
  onCardPress,
}: CollectionGridProps) {
  const getFilteredCards = (): TarotCard[] => {
    switch (filter) {
      case 'major':
        return cards.filter((c) => c.arcana === 'major');
      case 'wands':
        return cards.filter((c) => c.suit === 'wands');
      case 'cups':
        return cards.filter((c) => c.suit === 'cups');
      case 'swords':
        return cards.filter((c) => c.suit === 'swords');
      case 'pentacles':
        return cards.filter((c) => c.suit === 'pentacles');
      default:
        return cards;
    }
  };

  const filteredCards = getFilteredCards();

  const getCollectedCard = (cardId: number): CollectedCard | undefined => {
    return collection.find((c) => c.cardId === cardId && c.isPrimary);
  };

  const renderCard = ({ item }: { item: TarotCard }) => {
    const collectedCard = getCollectedCard(item.id);
    const isCollected = !!collectedCard;

    return (
      <TouchableOpacity
        className="m-1 rounded-lg overflow-hidden"
        style={{
          width: 120,
          aspectRatio: CARD_ASPECT_RATIO,
          backgroundColor: COLORS.parchmentDark,
        }}
        onPress={() => onCardPress(item, collectedCard)}
        activeOpacity={0.7}
      >
        {isCollected ? (
          <Image
            source={{ uri: collectedCard.imageUrl }}
            style={{ width: '100%', height: '100%' }}
            resizeMode="cover"
          />
        ) : (
          <View className="flex-1 items-center justify-center" style={{ opacity: 0.4 }}>
            <Lock size={32} color={COLORS.textMuted} />
            <Text
              className="text-xs text-center mt-2 px-2"
              style={{ color: COLORS.textMuted }}
              numberOfLines={2}
            >
              {item.name}
            </Text>
          </View>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <FlatList
      data={filteredCards}
      renderItem={renderCard}
      keyExtractor={(item) => item.id.toString()}
      numColumns={3}
      contentContainerStyle={{ padding: 8 }}
      columnWrapperStyle={{ justifyContent: 'space-around' }}
    />
  );
}
