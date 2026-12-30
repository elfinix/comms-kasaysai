import { useRef, useState, type FormEvent } from "react";
import { Bot, CheckCircle2, Loader2, Send } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useData } from "../../context/DataContext";
import { useLanguage } from "../../context/LanguageContext";
import { generateKaiFeedback } from "../../services/api/googleAiService";
import type { KaiReaction, LessonContent } from "../../services/types";
import MarkdownText from "../common/MarkdownText";
import KaiReflectionMascot from "./KaiReflectionMascot";

interface KaiReflectionBoxProps {
  lesson: LessonContent;
}

const MIN_CHARS = 50;

const THINKING_BUBBLES = {
  en: [
    "Hmm, interesting point…",
    "Checking my scrolls…",
    "Ooh, I like that thought!",
    "Dusting off the archives…",
    "Connecting the clues…",
    "Crafting your feedback…",
  ],
  fil: [
    "Hmm, magandang punto…",
    "Binabasa ko ang mga scroll…",
    "Uy, gusto ko 'yang ideya!",
    "Iniuugnay ang kasaysayan…",
    "Pinag-iisipan nang mabuti…",
    "Inihahanda ang puna ko…",
  ],
} as const;

function getTypingMood(len: number): KaiReaction {
  if (len === 0) return "happy";
  if (len < 25) return "curious";
  if (len < MIN_CHARS) return "wink";
  return "excited";
}

function getKaiStatusLine(
  len: number,
  loading: boolean,
  hasExisting: boolean,
  language: "en" | "fil"
): string {
  if (loading) {
    return language === "fil"
      ? "Pinag-iisipan ni KAI ang iyong repleksyon..."
      : "KAI is reading your thoughts carefully...";
  }
  if (hasExisting) {
    return language === "fil"
      ? "Nabasa na ni KAI ang iyong sagot!"
      : "KAI loved reading your reflection!";
  }
  if (len === 0) {
    return language === "fil"
      ? "Handang makinig si KAI sa iyong ideya."
      : "KAI is ready to listen to your ideas.";
  }
  if (len < 25) {
    return language === "fil"
      ? "Magandang simula — ituloy lang!"
      : "Great start — keep those thoughts flowing!";
  }
  if (len < MIN_CHARS) {
    return language === "fil"
      ? "Malapit na! Konti na lang."
      : "Almost there! Just a few more words.";
  }
  return language === "fil"
    ? "Perpekto! Handa na itong ipadala kay KAI."
    : "Awesome depth! Ready to send to KAI.";
}

function KaiReflectionBox({ lesson }: KaiReflectionBoxProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const { studentUser } = useAuth();
  const { getStudentProgress, saveReflection } = useData();
  const { language, pick, t } = useLanguage();

  const existing = studentUser
    ? getStudentProgress(studentUser.lrn).reflections[lesson.slug]
    : undefined;

  const [text, setText] = useState(existing?.responseText ?? "");
  const [loading, setLoading] = useState(false);
  const [thinkingPhrase, setThinkingPhrase] = useState<string>("");
  const [waveTrigger, setWaveTrigger] = useState(0);
  const [isDirtyTyping, setIsDirtyTyping] = useState(false);

  if (!studentUser) return null;

  const trimmedLen = text.trim().length;
  const isLocked = Boolean(existing);
  const canSubmit = !isLocked && trimmedLen >= MIN_CHARS && !loading;
  const progressPct = Math.min(100, Math.round((trimmedLen / MIN_CHARS) * 100));

  // Determine KAI's live 3D expression:
  // thinking -> "curious"; submitted -> AI's reaction; typing -> length-reactive
  const activeMood: KaiReaction = loading
    ? "curious"
    : existing?.kaiReaction
      ? existing.kaiReaction
      : !isDirtyTyping
        ? "happy"
        : getTypingMood(trimmedLen);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!canSubmit || isLocked) return;
    const pool = THINKING_BUBBLES[language];
    setThinkingPhrase(pool[Math.floor(Math.random() * pool.length)]);
    setLoading(true);
    try {
      const result = await generateKaiFeedback({
        studentFirstName: studentUser.firstName,
        lessonSlug: lesson.slug,
        lessonTitle: pick(lesson.title),
        guideQuestion: pick(lesson.kaiGuideQuestion),
        studentResponse: text.trim(),
        language,
      });

      await saveReflection(studentUser.lrn, lesson.slug, {
        id: `ref-${Date.now()}`,
        studentLrn: studentUser.lrn,
        lessonSlug: lesson.slug,
        language,
        responseText: text.trim(),
        kaiFeedback: result.feedback,
        kaiReaction: result.reaction,
        feedbackSource: result.source,
        feedbackModel: result.model,
        submittedAt: new Date().toISOString(),
      });

      setIsDirtyTyping(false);
      setWaveTrigger((n) => n + 1);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      ref={cardRef}
      className="rounded-3xl bg-white border border-[#4C2C17]/15 overflow-hidden hover:shadow-xl hover:shadow-[#4C2C17]/10 transition-shadow duration-300"
    >
      {/* Warm espresso-to-terracotta header aligned with 60-30-10 scheme */}
      <div
        className="relative overflow-hidden text-[#F8EDE5] px-5 sm:px-6 py-4 flex items-center gap-3"
        style={{
          background:
            "linear-gradient(125deg, #2A160B 0%, #4C2C17 55%, #7B4B36 100%)",
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 -right-10 w-44 h-44 rounded-full opacity-20 blur-3xl"
          style={{
            background: "radial-gradient(circle, #E3B261 0%, transparent 70%)",
          }}
        />
        <div className="relative z-10 w-10 h-10 rounded-xl bg-[#F8EDE5]/12 border border-[#F8EDE5]/15 flex items-center justify-center shrink-0">
          <Bot size={21} className="text-[#E3B261]" />
        </div>
        <div className="relative z-10 min-w-0">
          <h3 className="font-display text-lg font-bold text-[#FBF4EE]">
            {t.student.kaiReflectionTitle}
          </h3>
          <p className="text-xs text-[#F8EDE5]/82">
            {language === "fil"
              ? "Magbahagi ng iyong repleksyon at makatanggap ng puna mula kay KAI."
              : "Share your thoughts and receive constructive feedback from KAI."}
          </p>
        </div>
      </div>

      <div className="p-5 sm:p-6 space-y-5">
        {/* Interactive 3D KAI Companion + Guide Question */}
        <div className="relative rounded-2xl bg-[#F8EDE5]/80 border border-[#8C5C47]/20 px-4 sm:px-5 pt-4 sm:pt-3 pb-0 overflow-hidden flex flex-col-reverse sm:flex-row items-center sm:items-end gap-2 sm:gap-5">
          <div className="relative shrink-0 self-center sm:self-end">
            {/* Varied floating thought bubble while sending */}
            {loading && (
              <div
                aria-live="polite"
                className="pointer-events-none absolute left-[62%] -top-1 sm:left-[72%] sm:top-1 z-20 ks-fade-in"
              >
                <div className="relative rounded-2xl bg-white border border-[#016180]/25 px-3 py-1.5 shadow-md shadow-[#4C2C17]/10 whitespace-nowrap flex items-center gap-2">
                  <span className="text-[11px] font-semibold text-[#016180]">
                    {thinkingPhrase}
                  </span>
                  <span className="inline-flex items-center gap-0.5" aria-hidden="true">
                    <span className="w-1 h-1 rounded-full bg-[#E3B261] animate-bounce [animation-delay:0ms]" />
                    <span className="w-1 h-1 rounded-full bg-[#016180] animate-bounce [animation-delay:120ms]" />
                    <span className="w-1 h-1 rounded-full bg-[#8C5C47] animate-bounce [animation-delay:240ms]" />
                  </span>
                </div>
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1.5 left-3 w-2.5 h-2.5 rounded-full bg-white border border-[#016180]/25"
                />
                <span
                  aria-hidden="true"
                  className="absolute -bottom-3 left-1.5 w-1.5 h-1.5 rounded-full bg-white border border-[#016180]/25"
                />
              </div>
            )}

            <KaiReflectionMascot
              mood={activeMood}
              isThinking={loading}
              waveTrigger={waveTrigger}
              cardRef={cardRef}
            />
          </div>

          <div className="flex-1 min-w-0 space-y-2 text-center sm:text-left pb-3 sm:pb-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8C5C47]">
              {language === "fil"
                ? "Gabay na Tanong ni KAI"
                : "KAI's Guide Question"}
            </p>
            <p className="text-sm sm:text-base font-semibold text-[#4C2C17] leading-relaxed">
              {pick(lesson.kaiGuideQuestion)}
            </p>
            <p className="text-xs font-medium text-[#016180] pt-0.5">
              {getKaiStatusLine(trimmedLen, loading, Boolean(existing), language)}
            </p>
          </div>
        </div>

        {existing ? (
          <div className="rounded-2xl border border-[#4C2C17]/15 bg-[#FDF9F6] p-4 sm:p-5 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#8C5C47]">
                {language === "fil"
                  ? "Iyong Isinumiteng Repleksyon"
                  : "Your Submitted Reflection"}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#E7F5EE] text-[#1E7A56] px-2.5 py-0.5 text-[11px] font-bold">
                <CheckCircle2 size={12} />
                {language === "fil" ? "Isinumite" : "Submitted"}
              </span>
            </div>
            <p className="text-sm sm:text-[15px] text-[#3B2112] leading-relaxed whitespace-pre-wrap">
              {existing.responseText}
            </p>
            <p className="text-[11px] text-[#4C2C17]/55 pt-1">
              {language === "fil"
                ? "Isang repleksyon lamang bawat aralin."
                : "One reflection attempt per lesson."}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5">
            <textarea
              rows={4}
              value={text}
              onChange={(e) => {
                setText(e.target.value);
                if (!isDirtyTyping) setIsDirtyTyping(true);
              }}
              placeholder={
                language === "fil"
                  ? "Isulat ang iyong repleksyon rito (hindi bababa sa 50 karakter)..."
                  : "Write your historical reflection here (at least 50 characters)..."
              }
              className="w-full rounded-2xl border border-[#4C2C17]/18 bg-[#FDF9F6] p-4 text-sm text-[#4C2C17] placeholder:text-[#4C2C17]/40 focus:bg-white focus:border-[#016180] focus:outline-none focus:ring-2 focus:ring-[#4A8CB0]/30 transition-all resize-y"
            />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex-1 space-y-1.5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-0.5 sm:gap-2 text-xs font-mono">
                  <span
                    className={`whitespace-nowrap ${
                      trimmedLen >= MIN_CHARS
                        ? "text-[#1E7A56] font-bold"
                        : "text-[#8C5C47] font-semibold"
                    }`}
                  >
                    {trimmedLen >= MIN_CHARS
                      ? language === "fil"
                        ? `${trimmedLen} karakter · Sapat na!`
                        : `${trimmedLen} characters · Ready!`
                      : `${trimmedLen} / ${MIN_CHARS} ${
                          language === "fil" ? "karakter" : "characters"
                        }`}
                  </span>
                  <span className="text-[11px] font-sans text-[#4C2C17]/60 leading-snug">
                    {trimmedLen >= MIN_CHARS
                      ? language === "fil"
                        ? "Isang pagsubok lamang bawat aralin"
                        : "1 attempt only per lesson"
                      : language === "fil"
                        ? `${t.student.kaiMinChars} · Isang beses lang`
                        : `${t.student.kaiMinChars} · 1 attempt only`}
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-[#4C2C17]/10 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${progressPct}%`,
                      backgroundColor:
                        trimmedLen >= MIN_CHARS ? "#1E7A56" : "#8C5C47",
                    }}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={!canSubmit}
                className="group inline-flex h-[46px] items-center justify-center gap-2 rounded-full bg-[#016180] hover:bg-[#0E7A9C] text-[#F8EDE5] font-bold px-6 text-sm hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#016180]/20 active:scale-[0.98] transition-all duration-200 disabled:opacity-45 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none shrink-0"
              >
                {loading ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <Send
                    size={15}
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                )}
                <span>{loading ? t.student.kaiThinking : t.student.kaiSubmit}</span>
              </button>
            </div>
          </form>
        )}

        {/* KAI Feedback Response */}
        {existing && (
          <div className="rounded-2xl bg-[#FDF9F6] border border-[#016180]/20 border-l-4 border-l-[#016180] p-4 sm:p-5 space-y-2.5 ks-fade-in">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#016180]">
                <CheckCircle2 size={16} className="text-[#1E7A56]" />
                <span>
                  {language === "fil"
                    ? "Sa Kaisipan ni KAI"
                    : "KAI's Feedback"}
                </span>
              </div>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                  existing.feedbackSource !== "smart-fallback"
                    ? "bg-[#016180] text-[#F8EDE5]"
                    : "bg-[#8C5C47]/15 text-[#8C5C47] border border-[#8C5C47]/30"
                }`}
              >
                <Bot size={11} />
                {existing.feedbackSource !== "smart-fallback"
                  ? "KAI"
                  : "Smart-Feedback"}
              </span>
            </div>
            <MarkdownText content={existing.kaiFeedback} />
          </div>
        )}
      </div>
    </section>
  );
}

export default KaiReflectionBox;
