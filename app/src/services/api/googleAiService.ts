import type { KaiReaction, Language, LessonSlug } from "../types";
import { callGroqFallback, GROQ_FALLBACK_MODEL } from "./groqService";

export interface KaiFeedbackRequest {
  studentFirstName: string;
  lessonSlug: LessonSlug;
  lessonTitle: string;
  guideQuestion: string;
  studentResponse: string;
  language: Language;
}

export interface KaiFeedbackResponse {
  feedback: string;
  reaction: KaiReaction;
  source: "google-ai" | "groq" | "smart-fallback";
  model?: string;
}

const VALID_REACTIONS: KaiReaction[] = ["happy", "curious", "wink", "excited"];

const FEEDBACK_STYLES: Record<Language, readonly string[]> = {
  en: [
    "Respond in two short, warm conversational paragraphs (no bullet points needed), ending with a thought-provoking *italicized* question that stretches their critical thinking.",
    "Write like a curious time-traveling historian: open with a vivid observation reacting to their idea, add 2 creative bullet points with unique headings (never generic template labels), and close with a playful challenge.",
    "Use a Socratic coaching approach: affirm their insight briefly, then present a numbered pair (1., 2.) of 'What if…' scenarios tying their point to ancient river-valley choices.",
    "Connect their reflection directly to modern life vs. ancient times using 2 crisp comparison bullets, highlighting **key terms** and ending with a sharp takeaway sentence.",
    "Act as a supportive mentor sharing a 'Did you notice?' historical link in a short paragraph, followed by a single bolded reflection prompt to ponder.",
    "Praise their sharpest idea directly, gently offer one surprising counter-perspective or risk ancient communities faced, and wrap up with an inspiring nudge.",
  ],
  fil: [
    "Sumagot sa dalawang maikli at magiliw na talata (walang kailangang bullets), at magtapos sa isang *nakapupukaw na tanong* na magpapalalim ng kritikal na pag-iisip.",
    "Sumulat na parang mausisang mananalaysay: magbigay ng malinaw na obserbasyon sa sagot nila, dagdagan ng 2 malikhaing bullet points na may sariling pamagat (huwag gumamit ng paulit-ulit na template label), at magtapos sa magiliw na hamon.",
    "Gumamit ng Socratic na estilo: purihin nang maikli ang kanilang ideya, pagkatapos ay magbigay ng 2 numerong tanong (1., 2.) na 'Paano kung…' na nag-uugnay sa sinaunang kabihasnan.",
    "Iugnay ang repleksyon nila sa pagkakatulad o pagkakaiba ng buhay noon at ngayon gamit ang 2 maikling bullet points, na may **bold** na mahahalagang termino.",
    "Magbahagi ng isang 'Alam mo ba?' na kaugnay na detalye mula sa kasaysayan sa maikling talata, at sundan ng isang tanong na magpapaisip pa nang malalim.",
    "Purihin ang pinakamalinaw nilang punto, maglahad ng isang hamon o panganib na hinarap ng sinaunang pamayanan, at magtapos sa nakahihikayat na linya.",
  ],
};

function pickRandomReaction(): KaiReaction {
  return VALID_REACTIONS[Math.floor(Math.random() * VALID_REACTIONS.length)];
}

function normalizeReaction(value: unknown): KaiReaction {
  if (typeof value === "string") {
    const lower = value.trim().toLowerCase() as KaiReaction;
    if (VALID_REACTIONS.includes(lower)) return lower;
  }
  return pickRandomReaction();
}

function pickFeedbackStyle(language: Language): string {
  const pool = FEEDBACK_STYLES[language];
  return pool[Math.floor(Math.random() * pool.length)];
}

function extractJsonPayload(raw: string): { feedback?: string; reaction?: unknown } | null {
  const trimmed = raw.trim();
  const unfenced = trimmed
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  try {
    return JSON.parse(unfenced) as { feedback?: string; reaction?: unknown };
  } catch {
    const start = unfenced.indexOf("{");
    const end = unfenced.lastIndexOf("}");
    if (start !== -1 && end > start) {
      try {
        return JSON.parse(unfenced.slice(start, end + 1)) as {
          feedback?: string;
          reaction?: unknown;
        };
      } catch {
        return null;
      }
    }
    return null;
  }
}

function buildPrompts(req: KaiFeedbackRequest, styleHint: string) {
  const systemPrompt =
    req.language === "fil"
      ? [
          "Ikaw si KAI, isang magiliw at nakabubuong AI kasama sa pag-aaral para sa Grade 8 Araling Panlipunan sa Pilipinas (edad 13-14).",
          "Sumagot LAMANG ng valid JSON object na may dalawang key: feedback (string na naka-Markdown) at reaction (isa sa: happy, curious, wink, excited).",
          "Sumulat nang buo sa FILIPINO lamang (huwag gumamit ng Ingles na label).",
          "Gumamit ng simple, malinaw, at madaling maintindihang salita na bagay sa Grade 8. Iwasan ang sobrang lalim, matalinghaga, o mahirap na salita.",
          "Maging malikhain, iba-iba ang ayos, at nakapupukaw ng kritikal na pag-iisip (humigit-kumulang 85-135 salita). Huwag laging gumamit ng parehong template na 3 bullets o paulit-ulit na label.",
          `Estilo para sa tugong ito: ${styleHint}`,
          "Gumamit ng natural na Markdown formatting (**bold** para sa 2-4 mahahalagang konsepto, *italic* para sa tanong o diin, at bagong linya '\\n\\n' sa pagitan ng mga talata/listahan).",
          "Kung malayo sa aralin ang sagot, magiliw itong i-redirect pabalik sa paksa.",
          "Pumili ng pinakaakmang reaction: happy, curious, wink, o excited.",
        ].join("\n")
      : [
          "You are KAI, a warm, constructive AI learning companion for Grade 8 World History (Araling Panlipunan) students (ages 13-14).",
          "Respond ONLY with a valid JSON object containing two keys: feedback (a Markdown string) and reaction (one of: happy, curious, wink, excited).",
          "Write strictly in clear, everyday English that a Grade 8 student can easily understand. Avoid overly poetic, dramatic, sci-fi, or deep vocabulary (no words like 'chronosphere', 'foresight', 'spatial design', or heavy metaphors). Keep sentences friendly, direct, and natural.",
          "Keep responses genuinely varied, constructive, and thought-provoking (roughly 85-135 words). Never repeat a rigid 3-bullet template or generic labels like 'What worked well' / 'Historical link to explore' / 'Follow-up question'.",
          `Style for this response: ${styleHint}`,
          "Use natural, readable Markdown formatting (**bold** on 2-4 key concepts/terms, *italic* on emphasis or thought-provoking questions, and blank lines '\\n\\n' between paragraphs and lists).",
          "If the student goes off-topic, playfully and gently redirect them back to the lesson.",
          "Choose the best-fitting reaction: happy, curious, wink, or excited.",
        ].join("\n");

  const userPrompt = [
    `Student first name: ${req.studentFirstName}`,
    `Lesson: ${req.lessonTitle}`,
    `Guide question: ${req.guideQuestion}`,
    `Student reflection: ${req.studentResponse}`,
  ].join("\n");

  return { systemPrompt, userPrompt };
}

function parseModelOutput(
  raw: string,
  source: "google-ai" | "groq",
  model: string
): KaiFeedbackResponse {
  const parsed = extractJsonPayload(raw);
  const parsedFeedback = parsed?.feedback?.trim() ?? "";

  if (parsedFeedback.length >= 20 && !/^<[^>]+>$/.test(parsedFeedback)) {
    return {
      feedback: parsedFeedback,
      reaction: normalizeReaction(parsed?.reaction),
      source,
      model,
    };
  }

  throw new Error(`${source} (${model}) returned invalid or placeholder JSON`);
}

function buildSmartFallbackFeedback(req: KaiFeedbackRequest): string {
  const lower = req.studentResponse.toLowerCase();
  const wordCount = req.studentResponse.trim().split(/\s+/).length;

  const topicHints: Record<LessonSlug, { en: string; fil: string; keywords: string[] }> = {
    introduction: {
      en: "connecting geography and river systems to how early communities organized food and trade",
      fil: "pag-uugnay ng heograpiya at mga lambak-ilog sa pag-usbong ng agrikultura at kalakalan",
      keywords: ["river", "ilog", "farm", "saka", "water", "tubig", "flood", "baha", "trade"],
    },
    mesopotamia: {
      en: "linking the Tigris and Euphrates rivers, irrigation, mudbrick cities, and ziggurats to early civilization",
      fil: "pag-uugnay ng Ilog Tigris at Euphrates, irigasyon, mga lungsod-estado, at ziggurat sa kabihasnan",
      keywords: ["cuneiform", "ziggurat", "tigris", "euphrates", "fertile", "crescent", "irrigation", "writing", "sulat"],
    },
    "indus-valley": {
      en: "recognizing how Harappan grid streets, uniform bricks, and advanced drainage prioritized urban planning",
      fil: "pagpapahalaga sa planadong grid ng kalsada, lutong ladrilyo, at sistema ng kanal sa Mohenjo-Daro",
      keywords: ["grid", "drain", "kanal", "harappa", "mohenjo", "clean", "linis", "brick", "ladrilyo", "indus"],
    },
    "ancient-china": {
      en: "connecting the Huang He River, fertile loess soil, flood control, and agriculture to lasting settlements",
      fil: "pag-uugnay ng Ilog Huang He, matabang lupang loess, dike laban sa baha, at agrikultura sa pamayanan",
      keywords: ["huang", "yellow", "loess", "flood", "baha", "dike", "farm", "saka", "sorrow", "river", "ilog"],
    },
    "ancient-egypt": {
      en: "highlighting how the Nile's predictable flooding, fertile silt, surrounding deserts, and pyramids shaped Egypt",
      fil: "pagpapakita kung paano hinubog ng regular na pagbaha ng Nile, banlik, disyerto, at piramide ang Ehipto",
      keywords: ["nile", "nilo", "pyramid", "piramide", "delta", "silt", "banlik", "desert", "disyerto", "flood"],
    },
  };

  const hint = topicHints[req.lessonSlug];
  const matchedConcept = hint.keywords.some((kw) => lower.includes(kw));

  if (req.language === "fil") {
    const praise = matchedConcept
      ? `Mahusay na repleksyon, **${req.studentFirstName}**! Malinaw mong naipakita ang pag-unawa sa ${hint.fil}.`
      : `Magandang simula ang iyong repleksyon, **${req.studentFirstName}**! Nagpakita ka ng sariling pag-iisip tungkol sa araling *${req.lessonTitle}*.`;
    const nextStep =
      wordCount >= 20
        ? "\n- **Malakas na punto:** Malalim at malinaw ang pagpapaliwanag mo sa iyong ideya.\n- **Susunod na hakbang:** *Paano mo kaya ito maiuugnay sa ating modernong pamayanan?*"
        : "\n- **Susunod na hakbang:** Magdagdag ng isang kongkretong halimbawa mula sa aralin upang mas tumibay ang iyong punto.";
    return `${praise}\n${nextStep}\n\nIpagpatuloy ang iyong mausisang pag-aaral!`;
  }

  const praise = matchedConcept
    ? `Thoughtful reflection, **${req.studentFirstName}**! You did a great job ${hint.en}.`
    : `Nice work sharing your perspective, **${req.studentFirstName}**! Your response shows genuine curiosity about *${req.lessonTitle}*.`;
  const nextStep =
    wordCount >= 20
      ? "\n- **Strong insight:** Your reasoning connects ancient geography to real human choices.\n- **To ponder:** *How might a similar challenge still appear in communities today?*"
      : "\n- **Next step:** Try weaving in one specific historical feature or term from this chapter next time.";
  return `${praise}\n${nextStep}\n\nKeep up the awesome momentum!`;
}

async function callGemini(
  apiKey: string,
  model: string,
  systemPrompt: string,
  userPrompt: string
): Promise<KaiFeedbackResponse> {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      system_instruction: { parts: [{ text: systemPrompt }] },
      contents: [{ role: "user", parts: [{ text: userPrompt }] }],
      generationConfig: {
        temperature: 0.6,
        maxOutputTokens: 800,
        responseMimeType: "application/json",
        responseSchema: {
          type: "OBJECT",
          properties: {
            feedback: { type: "STRING" },
            reaction: {
              type: "STRING",
              enum: ["happy", "curious", "wink", "excited"],
            },
          },
          required: ["feedback", "reaction"],
        },
      },
    }),
  });

  if (!response.ok) {
    throw new Error(`Google AI (${model}) HTTP ${response.status}`);
  }

  const data = (await response.json()) as {
    candidates?: Array<{
      content?: { parts?: Array<{ text?: string; thought?: boolean }> };
    }>;
  };

  // Exclude any internal thinking parts (`thought: true`)
  const raw = data.candidates?.[0]?.content?.parts
    ?.filter((p) => !p.thought)
    .map((p) => p.text ?? "")
    .join("")
    .trim();

  if (!raw) {
    throw new Error(`Google AI (${model}) returned empty content`);
  }

  return parseModelOutput(raw, "google-ai", model);
}

/**
 * Feedback chain:
 *   1. Google AI — Gemini 3.5 Flash-Lite
 *   2. Groq      — qwen/qwen3.8-27b (via ./groqService)
 *   3. Local Smart Hardcoded Feedback
 */
export async function generateKaiFeedback(
  req: KaiFeedbackRequest
): Promise<KaiFeedbackResponse> {
  const googleKey = (import.meta.env.VITE_GOOGLE_API_KEY as string | undefined)?.trim();
  const googleModel =
    (import.meta.env.VITE_GOOGLE_AI_MODEL as string | undefined)?.trim() ||
    "gemini-3.5-flash-lite";
  const groqKey = (import.meta.env.VITE_GROQ_API_KEY as string | undefined)?.trim();

  const { systemPrompt, userPrompt } = buildPrompts(
    req,
    pickFeedbackStyle(req.language)
  );

  // 1. Primary: Google Gemini 3.5 Flash-Lite
  if (googleKey) {
    try {
      return await callGemini(googleKey, googleModel, systemPrompt, userPrompt);
    } catch {
      // Fall through to Groq
    }
  }

  // 2. Fallback: Groq qwen/qwen3.8-27b (isolated in ./groqService.ts)
  if (groqKey) {
    try {
      const raw = await callGroqFallback({ systemPrompt, userPrompt });
      return parseModelOutput(raw, "groq", GROQ_FALLBACK_MODEL);
    } catch {
      // Fall through to smart hardcoded feedback
    }
  }

  // 3. Final fallback: Smart Hardcoded Feedback
  if (!googleKey && !groqKey) {
    await new Promise((resolve) => setTimeout(resolve, 900));
  }
  return {
    feedback: buildSmartFallbackFeedback(req),
    reaction: pickRandomReaction(),
    source: "smart-fallback",
  };
}
