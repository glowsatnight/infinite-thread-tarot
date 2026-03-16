import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { CollectedCard, CollectionProgress } from '../types/collection';

export function useCollection(userId: string | undefined) {
  const [collection, setCollection] = useState<CollectedCard[]>([]);
  const [progress, setProgress] = useState<CollectionProgress>({
    majorArcanaCount: 0,
    totalUniqueCount: 0,
    majorArcanaComplete: false,
    fullDeckComplete: false,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (userId) {
      fetchCollection();
    }
  }, [userId]);

  const fetchCollection = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('card_collection')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (error) throw error;

      const collectedCards = (data || []) as CollectedCard[];
      setCollection(collectedCards);

      const uniqueCardIds = new Set(collectedCards.map((c) => c.cardId));
      const majorArcanaIds = Array.from(uniqueCardIds).filter((id) => id >= 0 && id <= 21);

      const newProgress: CollectionProgress = {
        majorArcanaCount: majorArcanaIds.length,
        totalUniqueCount: uniqueCardIds.size,
        majorArcanaComplete: majorArcanaIds.length === 22,
        fullDeckComplete: uniqueCardIds.size === 78,
      };

      setProgress(newProgress);
    } catch (error) {
      console.error('Error fetching collection:', error);
    } finally {
      setLoading(false);
    }
  };

  const saveToCollection = async (
    cardId: number,
    imageUrl: string,
    storagePath: string
  ): Promise<{ success: boolean; isNewCard: boolean; error?: string }> => {
    try {
      const existingCard = collection.find((c) => c.cardId === cardId);
      const isNewCard = !existingCard;

      const { error } = await supabase.from('card_collection').insert({
        user_id: userId,
        card_id: cardId,
        image_url: imageUrl,
        storage_path: storagePath,
        is_primary: isNewCard,
      });

      if (error) throw error;

      await fetchCollection();

      return { success: true, isNewCard };
    } catch (error) {
      console.error('Error saving to collection:', error);
      return {
        success: false,
        isNewCard: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  };

  return {
    collection,
    progress,
    loading,
    fetchCollection,
    saveToCollection,
  };
}
