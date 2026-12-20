import type { Language, LessonSlug } from "../types";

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
  source: "groq" | "smart-fallback";
}

const GROQ_ENDPOINT = "https://api.groq.com/openai/v1/chat/completions";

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
      en: "linking Sumerian and Babylonian breakthroughs like cuneiform, irrigation, and written laws to civic life",
      fil: "pag-uugnay ng mga ambag tulad ng cuneiform, irigasyon, at kodigo ng batas sa kaayusan ng lipunan",
      keywords: ["cuneiform", "law", "batas", "hammurabi", "ziggurat", "tigris", "euphrates", "writing", "sulat"],
    },
    "ancient-egypt": {
      en: "highlighting how the Nile's rhythm, leadership, and monumental engineering reinforced Egyptian unity",
      fil: "pagpapakita kung paano pinatatag ng Ilog Nilo, pamumuno ng paraon, at arkitektura ang Ehipto",
      keywords: ["nile", "nilo", "pyramid", "piramide", "pharaoh", "paraon", "hieroglyph", "papyrus", "afterlife"],
    },
    "indus-valley": {
      en: "recognizing how Harappan city grids, public drainage, and fair trade prioritized community well-being",
      fil: "pagpapahalaga sa planadong grid ng lungsod, paagusan, at patas na kalakalan ng Harappa at Mohenjo-daro",
      keywords: ["grid", "drain", "paagusan", "harappa", "mohenjo", "clean", "linis", "citadel", "bath", "seal"],
    },
    "ancient-china": {
      en: "connecting dynasties, ethical philosophies, and Silk Road exchanges to lasting cultural influence",
      fil: "pag-uugnay ng mga dinastiya, pilosopiya, at Silk Road sa pangmatagalang impluwensya sa Asya",
      keywords: ["silk", "confuc", "dynast", "dinastiya", "paper", "papel", "wall", "mandate", "huang"],
    },
  };

  const hint = topicHints[req.lessonSlug];
  const matchedConcept = hint.keywords.some((kw) => lower.includes(kw));

  if (req.language === "fil") {
    const praise = matchedConcept
      ? `Mahusay na pagninilay, ${req.studentFirstName}! Malinaw mong naipakita ang pag-unawa sa ${hint.fil}.`
      : `Magandang simula ang iyong pagninilay, ${req.studentFirstName}! Nagpakita ka ng sariling pag-iisip tungkol sa araling "${req.lessonTitle}".`;
    const depth =
      wordCount >= 20
        ? " Napakaganda ng lalim ng iyong paliwanag—ipinapakita nito na iniuugnay mo ang sinaunang kasaysayan sa ating makabagong lipunan."
        : " Sa susunod, maaari ka pang magdagdag ng isang kongkretong halimbawa mula sa aralin upang mas lalong tumibay ang iyong punto.";
    return `${praise}${depth} Ipagpatuloy ang iyong mausisang pag-aaral!`;
  }

  const praise = matchedConcept
    ? `Thoughtful reflection, ${req.studentFirstName}! You did a great job ${hint.en}.`
    : `Nice work sharing your perspective, ${req.studentFirstName}! Your response shows genuine curiosity about "${req.lessonTitle}".`;
  const depth =
    wordCount >= 20
      ? " I love how clearly you elaborated your reasoning—making links between ancient innovations and today's world is how real historians think."
      : " To push your thinking even further, try weaving in one specific historical artifact or innovation from this chapter next time.";
  return `${praise}${depth} Keep up the awesome momentum!`;
}

export async function generateKaiFeedback(
  req: KaiFeedbackRequest
): Promise<KaiFeedbackResponse> {
  const apiKey = (import.meta.env.VITE_GROQ_API_KEY as string | undefined)?.trim();
  const model =
    (import.meta.env.VITE_GROQ_MODEL as string | undefined)?.trim() ||
    "llama-3.3-70b-versatile";

  if (!apiKey) {
    await new Promise((resolve) => setTimeout(resolve, 650));
    return {
      feedback: buildSmartFallbackFeedback(req),
      source: "smart-fallback",
    };
  }

  try {
    const systemPrompt =
      req.language === "fil"
        ? "Ikaw si KAI, isang magiliw at nakabubuong AI tutor para sa Grade 8 Araling Panlipunan sa Pilipinas. Magbigay ng maikli (2-4 pangungusap), positibo, at makabuluhang puna sa wikang Filipino batay sa pagninilay ng mag-aaral. Huwag gumamit ng markdown headers."
        : "You are KAI, a warm, encouraging AI learning companion for Grade 8 World History (Araling Panlipunan) students. Provide concise (2-4 sentences), constructive, student-friendly feedback in English referencing the student's reflection. Do not use markdown headers.";

    const response = await fetch(GROQ_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.6,
        max_tokens: 220,
        messages: [
          { role: "system", content: systemPrompt },
          {
            role: "user",
            content: `Student first name: ${req.studentFirstName}\nLesson: ${req.lessonTitle}\nGuide question: ${req.guideQuestion}\nStudent reflection: ${req.studentResponse}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      throw new Error(`Groq API error ${response.status}`);
    }

    const data = (await response.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    const content = data.choices?.[0]?.message?.content?.trim();

    if (!content) {
      throw new Error("Empty Groq response");
    }

    return { feedback: content, source: "groq" };
  } catch {
    return {
      feedback: buildSmartFallbackFeedback(req),
      source: "smart-fallback",
    };
  }
}
