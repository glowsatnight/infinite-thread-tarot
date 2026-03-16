const API_URL = process.env.EXPO_PUBLIC_API_URL || 'https://placeholder-api.example.com';

export interface QuantumReadingRequest {
  question: string;
  spread: string;
  generate_images?: boolean;
}

export interface QuantumReadingResponse {
  success: boolean;
  cards?: Array<{
    card_id: number;
    card_name: string;
    orientation: 'upright' | 'reversed';
    position_name: string;
    position_meaning: string;
    image_url?: string;
  }>;
  interpretation?: string;
  error?: string;
}

export interface WarpCardRequest {
  card_name: string;
  orientation: 'upright' | 'reversed';
  position_name: string;
  position_meaning: string;
  question: string;
  spread_name: string;
}

export interface WarpCardResponse {
  success: boolean;
  image_url?: string;
  error?: string;
}

export async function quantumReading(
  question: string,
  spread: string,
  generateImages: boolean = false
): Promise<QuantumReadingResponse> {
  try {
    const response = await fetch(`${API_URL}/api/quantum-reading`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        question,
        spread,
        generate_images: generateImages,
      }),
      signal: AbortSignal.timeout(30000),
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Quantum reading error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

export async function warpCard(request: WarpCardRequest): Promise<WarpCardResponse> {
  try {
    const response = await fetch(`${API_URL}/api/warp-card`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(request),
      signal: AbortSignal.timeout(60000),
    });

    if (!response.ok) {
      throw new Error(`Warp API error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Warp card error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

export async function interpretReading(
  cards: Array<{ name: string; orientation: string }>,
  spreadName: string,
  positions: Array<{ name: string; question?: string }>,
  question?: string,
  isPremium: boolean = false
): Promise<{ success: boolean; interpretation?: string; error?: string }> {
  try {
    const response = await fetch(`${API_URL}/api/interpret`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        cards,
        spread_name: spreadName,
        positions,
        question,
        is_premium: isPremium,
      }),
      signal: AbortSignal.timeout(30000),
    });

    if (!response.ok) {
      throw new Error(`Interpret API error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Interpret reading error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

export async function checkApiHealth(): Promise<boolean> {
  try {
    const response = await fetch(`${API_URL}/api/health`, {
      signal: AbortSignal.timeout(5000),
    });
    return response.ok;
  } catch {
    return false;
  }
}

export async function interpretReadingViaSupabase(
  cards: Array<{ name: string; isReversed: boolean }>,
  spreadName: string,
  positions: Array<{ name: string; question?: string }>,
  question?: string,
  isPremium: boolean = false
): Promise<{ success: boolean; interpretation?: string; model?: string; error?: string }> {
  try {
    const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL!;
    const SUPABASE_ANON_KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!;

    const response = await fetch(
      `${SUPABASE_URL}/functions/v1/interpret-reading`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
          'apikey': SUPABASE_ANON_KEY,
        },
        body: JSON.stringify({
          cards,
          spreadName,
          positions,
          question,
          isPremium,
        }),
        signal: AbortSignal.timeout(45000),
      }
    );

    if (!response.ok) {
      throw new Error(`Supabase interpretation error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Supabase interpretation error:', error);

    try {
      const fallbackCards = cards.map(c => ({
        name: c.name,
        orientation: c.isReversed ? 'reversed' : 'upright',
      }));
      return await interpretReading(fallbackCards, spreadName, positions, question, isPremium);
    } catch (fallbackError) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }
}
