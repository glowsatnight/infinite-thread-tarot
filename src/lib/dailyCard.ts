import AsyncStorage from '@react-native-async-storage/async-storage';
import { supabase } from './supabase';

const DAILY_DRAW_KEY = '@infinite_thread_tarot:daily_draw';

export interface DailyDraw {
  cardId: number;
  isReversed: boolean;
  drawnAt: string;
  streak: number;
}

function getTodayUTC(): string {
  const now = new Date();
  return now.toISOString().split('T')[0];
}

async function simpleHash(str: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(str);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

async function generateDailyCard(userId: string, date: string): Promise<{ cardId: number; isReversed: boolean }> {
  const seed = `${userId}_${date}`;
  const hash = await simpleHash(seed);

  const cardId = parseInt(hash.substring(0, 8), 16) % 78;
  const isReversed = parseInt(hash.substring(8, 16), 16) % 2 === 0;

  return { cardId, isReversed };
}

export async function getTodaysDraw(): Promise<DailyDraw | null> {
  try {
    const stored = await AsyncStorage.getItem(DAILY_DRAW_KEY);
    if (stored) {
      const draw: DailyDraw = JSON.parse(stored);
      if (draw.drawnAt === getTodayUTC()) {
        return draw;
      }
    }

    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      const { data } = await supabase
        .from('daily_draws')
        .select('*')
        .eq('user_id', user.id)
        .eq('drawn_at', getTodayUTC())
        .maybeSingle();

      if (data) {
        const draw: DailyDraw = {
          cardId: data.card_id,
          isReversed: data.is_reversed,
          drawnAt: data.drawn_at,
          streak: 0,
        };
        await AsyncStorage.setItem(DAILY_DRAW_KEY, JSON.stringify(draw));
        return draw;
      }
    }

    return null;
  } catch (error) {
    console.error('Error getting today\'s draw:', error);
    return null;
  }
}

export async function drawDailyCard(): Promise<DailyDraw> {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    const today = getTodayUTC();

    const userId = user?.id || 'anonymous';
    const { cardId, isReversed } = await generateDailyCard(userId, today);

    let newStreak = 1;

    if (user) {
      const { data: profile } = await supabase
        .from('profiles')
        .select('daily_streak, last_daily_draw')
        .eq('id', user.id)
        .single();

      if (profile) {
        const lastDraw = profile.last_daily_draw;
        if (lastDraw) {
          const yesterday = new Date();
          yesterday.setDate(yesterday.getDate() - 1);
          const yesterdayStr = yesterday.toISOString().split('T')[0];

          if (lastDraw === yesterdayStr) {
            newStreak = (profile.daily_streak || 0) + 1;
          } else if (lastDraw !== today) {
            newStreak = 1;
          } else {
            newStreak = profile.daily_streak || 1;
          }
        }
      }

      await supabase.from('daily_draws').insert({
        user_id: user.id,
        card_id: cardId,
        is_reversed: isReversed,
        drawn_at: today,
      });

      await supabase
        .from('profiles')
        .update({
          daily_streak: newStreak,
          last_daily_draw: today,
        })
        .eq('id', user.id);
    }

    const draw: DailyDraw = {
      cardId,
      isReversed,
      drawnAt: today,
      streak: newStreak,
    };

    await AsyncStorage.setItem(DAILY_DRAW_KEY, JSON.stringify(draw));

    return draw;
  } catch (error) {
    console.error('Error drawing daily card:', error);
    throw error;
  }
}

export async function getCurrentStreak(): Promise<number> {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return 0;

    const { data } = await supabase
      .from('profiles')
      .select('daily_streak')
      .eq('id', user.id)
      .single();

    return data?.daily_streak || 0;
  } catch {
    return 0;
  }
}

export function getStreakMilestoneMessage(streak: number): string | null {
  const milestones: Record<number, string> = {
    3: 'Three threads woven. A pattern emerges.',
    7: 'A week of threads. The tapestry grows.',
    14: 'Two weeks of daily wisdom. The threads strengthen.',
    30: 'A moon cycle complete. You are becoming the weaver.',
    100: 'One hundred threads. Mastery through dedication.',
  };

  return milestones[streak] || null;
}
