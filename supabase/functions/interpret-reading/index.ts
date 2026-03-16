import { serve } from "https://deno.land/std@0.177.0/http/server.ts";
import Anthropic from "npm:@anthropic-ai/sdk@0.32.1";

const ANTHROPIC_API_KEY = Deno.env.get("ANTHROPIC_API_KEY")!;

const INTERPRETATION_SYSTEM_PROMPT = `You are a perceptive and warmly analytical tarot reader. You provide thoughtful, psychologically grounded interpretations that help people reflect on their lives. Your interpretations should:
- Be deeply personal and emotionally resonant
- Ground insights in the traditional symbolism and imagery of each card
- Acknowledge both light and shadow aspects of each card
- Connect cards to each other within the spread's narrative — show how positions interact
- Be 150-250 words for single card interpretations
- Be 400-600 words for full spread interpretations
- Never be dismissive or overly negative — even difficult cards carry wisdom
- End with a gentle, actionable insight or reflection question
- Speak directly to the querent in second person ("you")
- Frame readings as tools for self-reflection, never as fortune-telling
You never mention being an AI. You are a thoughtful reader offering perspective.`;

serve(async (req) => {
  const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
  };

  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const { cards, spreadName, positions, question, isPremium } = await req.json();

    const model = isPremium ? "claude-sonnet-4" : "claude-haiku-4";
    const anthropic = new Anthropic({ apiKey: ANTHROPIC_API_KEY });

    let userMessage = `Please interpret this ${spreadName} tarot reading.\n`;
    if (question) userMessage += `The querent asks: "${question}"\n\n`;

    cards.forEach((card: any, i: number) => {
      const pos = positions[i];
      const orientation = card.isReversed ? "Reversed" : "Upright";
      userMessage += `- Position ${i + 1} (${pos.name}${pos.question ? ' / ' + pos.question : ''}): ${card.name} (${orientation})\n`;
    });

    userMessage += `\nPlease provide a cohesive interpretation that weaves all cards together into a unified narrative for the querent.`;

    const response = await anthropic.messages.create({
      model,
      max_tokens: 1024,
      system: INTERPRETATION_SYSTEM_PROMPT,
      messages: [{ role: "user", content: userMessage }],
    });

    const interpretation = response.content[0].type === 'text'
      ? response.content[0].text
      : '';

    return new Response(
      JSON.stringify({ success: true, interpretation, model }),
      {
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  } catch (error) {
    console.error('Interpretation error:', error);
    return new Response(
      JSON.stringify({
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      }),
      {
        status: 500,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  }
});
