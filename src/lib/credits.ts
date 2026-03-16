import { supabase } from './supabase';

export interface CreditBalance {
  credits: number;
  freeWarpsRemaining: number;
  freeInterpretationsRemaining: number;
  isThreadWeaver: boolean;
}

export async function getCreditBalance(): Promise<CreditBalance | null> {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return null;

    const { data } = await supabase
      .from('profiles')
      .select('credits, free_warps_remaining, free_interpretations_remaining, is_thread_weaver')
      .eq('id', user.id)
      .single();

    if (!data) return null;

    return {
      credits: data.credits || 0,
      freeWarpsRemaining: data.free_warps_remaining || 0,
      freeInterpretationsRemaining: data.free_interpretations_remaining || 0,
      isThreadWeaver: data.is_thread_weaver || false,
    };
  } catch (error) {
    console.error('Error getting credit balance:', error);
    return null;
  }
}

export async function canAffordAction(action: 'warp' | 'interpretation'): Promise<boolean> {
  try {
    const balance = await getCreditBalance();
    if (!balance) return false;

    if (action === 'warp') {
      return balance.freeWarpsRemaining > 0 || balance.credits > 0;
    }

    if (action === 'interpretation') {
      return balance.freeInterpretationsRemaining > 0 || balance.credits > 0;
    }

    return false;
  } catch {
    return false;
  }
}

export async function deductCredit(action: 'warp' | 'interpretation'): Promise<boolean> {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return false;

    const { data, error } = await supabase.rpc('deduct_credit', {
      p_user_id: user.id,
      p_type: action,
    });

    if (error) {
      console.error('Error deducting credit:', error);
      return false;
    }

    return data === true;
  } catch (error) {
    console.error('Error deducting credit:', error);
    return false;
  }
}

export async function addCredits(amount: number): Promise<boolean> {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return false;

    const { error } = await supabase
      .from('profiles')
      .update({ credits: supabase.raw(`credits + ${amount}`) })
      .eq('id', user.id);

    if (error) {
      console.error('Error adding credits:', error);
      return false;
    }

    await supabase.from('credit_transactions').insert({
      user_id: user.id,
      amount,
      type: 'purchase',
      description: `Purchased ${amount} credits`,
    });

    return true;
  } catch (error) {
    console.error('Error adding credits:', error);
    return false;
  }
}

export interface CreditPack {
  id: string;
  name: string;
  credits: number;
  price: string;
  priceValue: number;
  badge?: string;
}

export const CREDIT_PACKS: CreditPack[] = [
  {
    id: 'starter_thread',
    name: "Starter Thread",
    credits: 5,
    price: '$0.99',
    priceValue: 0.99,
  },
  {
    id: 'seekers_bundle',
    name: "Seeker's Bundle",
    credits: 15,
    price: '$2.99',
    priceValue: 2.99,
  },
  {
    id: 'mystic_bundle',
    name: "Mystic Bundle",
    credits: 35,
    price: '$4.99',
    priceValue: 4.99,
    badge: 'POPULAR',
  },
  {
    id: 'oracles_trove',
    name: "Oracle's Trove",
    credits: 80,
    price: '$9.99',
    priceValue: 9.99,
    badge: 'BEST VALUE',
  },
];
