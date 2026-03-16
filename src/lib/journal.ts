import AsyncStorage from '@react-native-async-storage/async-storage';
import { supabase } from './supabase';
import { Reading } from '../types/reading';

const JOURNAL_STORAGE_KEY = '@infinite_thread_tarot:journal';

export async function saveReading(reading: Reading): Promise<boolean> {
  try {
    const existingReadings = await getReadings();
    const updatedReadings = [reading, ...existingReadings];

    await AsyncStorage.setItem(JOURNAL_STORAGE_KEY, JSON.stringify(updatedReadings));

    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      await supabase.from('readings').insert({
        user_id: user.id,
        spread_id: reading.spreadId,
        spread_name: reading.spreadName,
        question: reading.question,
        cards: reading.cards,
        reading_type: reading.readingType,
        hash_seed: reading.hashSeed,
      });
    }

    return true;
  } catch (error) {
    console.error('Error saving reading:', error);
    return false;
  }
}

export async function getReadings(): Promise<Reading[]> {
  try {
    const stored = await AsyncStorage.getItem(JOURNAL_STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }

    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      const { data, error } = await supabase
        .from('readings')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (!error && data) {
        const readings: Reading[] = data.map(r => ({
          id: r.id,
          spreadId: r.spread_id,
          spreadName: r.spread_name,
          question: r.question,
          cards: r.cards,
          readingType: r.reading_type,
          hashSeed: r.hash_seed,
          createdAt: r.created_at,
        }));

        await AsyncStorage.setItem(JOURNAL_STORAGE_KEY, JSON.stringify(readings));
        return readings;
      }
    }

    return [];
  } catch (error) {
    console.error('Error getting readings:', error);
    return [];
  }
}

export async function deleteReading(readingId: string): Promise<boolean> {
  try {
    const readings = await getReadings();
    const updatedReadings = readings.filter(r => r.id !== readingId);

    await AsyncStorage.setItem(JOURNAL_STORAGE_KEY, JSON.stringify(updatedReadings));

    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      await supabase.from('readings').delete().eq('id', readingId).eq('user_id', user.id);
    }

    return true;
  } catch (error) {
    console.error('Error deleting reading:', error);
    return false;
  }
}

export async function toggleFavorite(readingId: string): Promise<boolean> {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      const { data } = await supabase
        .from('readings')
        .select('is_favorite')
        .eq('id', readingId)
        .eq('user_id', user.id)
        .single();

      if (data) {
        await supabase
          .from('readings')
          .update({ is_favorite: !data.is_favorite })
          .eq('id', readingId)
          .eq('user_id', user.id);
      }
    }

    return true;
  } catch (error) {
    console.error('Error toggling favorite:', error);
    return false;
  }
}

export async function updateNotes(readingId: string, notes: string): Promise<boolean> {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      await supabase
        .from('readings')
        .update({ notes })
        .eq('id', readingId)
        .eq('user_id', user.id);
    }

    return true;
  } catch (error) {
    console.error('Error updating notes:', error);
    return false;
  }
}

export async function getReadingCount(): Promise<number> {
  try {
    const readings = await getReadings();
    return readings.length;
  } catch {
    return 0;
  }
}
