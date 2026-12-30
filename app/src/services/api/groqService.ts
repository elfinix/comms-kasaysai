export const GROQ_ENDPOINT = "https://api.groq.com/openai/v1/chat/completions";
export const GROQ_FALLBACK_MODEL = "qwen/qwen3.8-27b";

export interface GroqFallbackRequest {
  systemPrompt: string;
  userPrompt: string;
}

/**
 * Calls Groq's OpenAI-compatible chat completions endpoint using qwen/qwen3.8-27b.
 * Returns the raw assistant message content (expected JSON string).
 */
export async function callGroqFallback(
  req: GroqFallbackRequest
): Promise<string> {
  const apiKey = (import.meta.env.VITE_GROQ_API_KEY as string | undefined)?.trim();
  if (!apiKey) {
    throw new Error("Missing VITE_GROQ_API_KEY");
  }

  const response = await fetch(GROQ_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: GROQ_FALLBACK_MODEL,
      temperature: 0.85,
      max_tokens: 750,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: req.systemPrompt },
        { role: "user", content: req.userPrompt },
      ],
    }),
  });

  if (!response.ok) {
    throw new Error(`Groq (${GROQ_FALLBACK_MODEL}) HTTP ${response.status}`);
  }

  const data = (await response.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };

  const raw = data.choices?.[0]?.message?.content?.trim();
  if (!raw) {
    throw new Error(`Groq (${GROQ_FALLBACK_MODEL}) returned empty content`);
  }

  return raw;
}
