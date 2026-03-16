import AsyncStorage from '@react-native-async-storage/async-storage';
import { supabase } from './supabase';
import { Spread } from '../types/spread';

const CUSTOM_SPREADS_KEY = '@infinite_thread_tarot:custom_spreads';

export async function saveCustomSpread(spread: Spread): Promise<boolean> {
  try {
    const existing = await getCustomSpreads();
    const updated = [spread, ...existing];

    await AsyncStorage.setItem(CUSTOM_SPREADS_KEY, JSON.stringify(updated));

    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      await supabase.from('custom_spreads').insert({
        id: spread.id,
        user_id: user.id,
        name: spread.name,
        description: spread.description,
        positions: spread.positions,
        is_favorite: spread.isFavorite || false,
      });
    }

    return true;
  } catch (error) {
    console.error('Error saving custom spread:', error);
    return false;
  }
}

export async function getCustomSpreads(): Promise<Spread[]> {
  try {
    const stored = await AsyncStorage.getItem(CUSTOM_SPREADS_KEY);
    if (stored) {
      return JSON.parse(stored);
    }

    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      const { data, error } = await supabase
        .from('custom_spreads')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (!error && data) {
        const spreads: Spread[] = data.map(s => ({
          id: s.id,
          name: s.name,
          description: s.description,
          category: 'custom',
          positions: s.positions,
          isBuiltIn: false,
          isPremium: false,
          isFavorite: s.is_favorite,
          createdBy: user.id,
        }));

        await AsyncStorage.setItem(CUSTOM_SPREADS_KEY, JSON.stringify(spreads));
        return spreads;
      }
    }

    return [];
  } catch (error) {
    console.error('Error getting custom spreads:', error);
    return [];
  }
}

export async function deleteCustomSpread(spreadId: string): Promise<boolean> {
  try {
    const spreads = await getCustomSpreads();
    const updated = spreads.filter(s => s.id !== spreadId);

    await AsyncStorage.setItem(CUSTOM_SPREADS_KEY, JSON.stringify(updated));

    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      await supabase
        .from('custom_spreads')
        .delete()
        .eq('id', spreadId)
        .eq('user_id', user.id);
    }

    return true;
  } catch (error) {
    console.error('Error deleting custom spread:', error);
    return false;
  }
}

export async function getCustomSpreadCount(): Promise<number> {
  try {
    const spreads = await getCustomSpreads();
    return spreads.length;
  } catch {
    return 0;
  }
}
