import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { CustomDeck } from '../types/collection';

export function useCustomDecks(userId: string | undefined) {
  const [decks, setDecks] = useState<CustomDeck[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (userId) {
      fetchDecks();
    }
  }, [userId]);

  const fetchDecks = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('custom_decks')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (error) throw error;

      setDecks((data || []) as CustomDeck[]);
    } catch (error) {
      console.error('Error fetching custom decks:', error);
    } finally {
      setLoading(false);
    }
  };

  const getDeckById = async (deckId: string): Promise<CustomDeck | null> => {
    try {
      const { data, error } = await supabase
        .from('custom_decks')
        .select('*')
        .eq('id', deckId)
        .single();

      if (error) throw error;
      return data as CustomDeck;
    } catch (error) {
      console.error('Error fetching deck:', error);
      return null;
    }
  };

  const getCardImageForDeck = async (
    deckId: string,
    cardId: number
  ): Promise<string | null> => {
    try {
      const deck = await getDeckById(deckId);
      if (!deck) return null;

      const collectionId = deck.cardMappings[cardId];
      if (!collectionId) return null;

      const { data, error } = await supabase
        .from('card_collection')
        .select('image_url')
        .eq('id', collectionId)
        .single();

      if (error) throw error;
      return data?.image_url || null;
    } catch (error) {
      console.error('Error fetching card image for deck:', error);
      return null;
    }
  };

  return {
    decks,
    loading,
    fetchDecks,
    getDeckById,
    getCardImageForDeck,
  };
}
