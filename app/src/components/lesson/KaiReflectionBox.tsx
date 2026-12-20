import { useState, type FormEvent } from "react";
import { Bot, CheckCircle2, Send, Sparkles } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useData } from "../../context/DataContext";
import { useLanguage } from "../../context/LanguageContext";
import { generateKaiFeedback } from "../../services/api/groqService";
import type { LessonContent } from "../../services/types";

interface KaiReflectionBoxProps {
  lesson: LessonContent;
}

const MIN_CHARS = 50;

function KaiReflectionBox({ lesson }: KaiReflectionBoxProps) {
  const { studentUser } = useAuth();
  const { getStudentProgress, saveReflection } = useData();
  const { language, pick, t } = useLanguage();

  const existing = studentUser
    ? getStudentProgress(studentUser.lrn).reflections[lesson.slug]
    : undefined;

  const [text, setText] = useState(existing?.responseText ?? "");
  const [loading, setLoading] = useState(false);

  if (!studentUser) return null;

  const trimmedLen = text.trim().length;
  const canSubmit = trimmedLen >= MIN_CHARS && !loading;
  const progressPct = Math.min(100, Math.round((trimmedLen / MIN_CHARS) * 100));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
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
        feedbackSource: result.source,
        submittedAt: new Date().toISOString(),
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="rounded-3xl bg-white border-2 border-[#4A8CB0]/35 shadow-lg overflow-hidden">
      <div className="bg-gradient-to-r from-[#016180] to-[#4A8CB0] text-[#F8EDE5] px-5 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center">
            <Bot size={22} />
          </div>
          <div>
            <h3 className="font-display text-lg font-bold">
              {t.student.kaiReflectionTitle}
            </h3>
            <p className="text-xs text-[#F8EDE5]/85">
              {language === "fil"
                ? "Magbahagi ng iyong pagninilay at makatanggap ng puna mula kay KAI."
                : "Share your thoughts and receive constructive feedback from KAI."}
            </p>
          </div>
        </div>
        <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
          {t.common.optional}
        </span>
      </div>

      <div className="p-5 sm:p-6 space-y-4">
        {/* KAI Guide Question */}
        <div className="rounded-2xl bg-[#F8EDE5] border border-[#8C5C47]/25 p-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#8C5C47] mb-1">
            {language === "fil" ? "Gabay na Tanong ni KAI" : "KAI's Guide Question"}
          </p>
          <p className="text-sm sm:text-base font-semibold text-[#4C2C17] leading-relaxed">
            {pick(lesson.kaiGuideQuestion)}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <textarea
            rows={4}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={
              language === "fil"
                ? "Isulat ang iyong pagninilay rito (hindi bababa sa 50 karakter)..."
                : "Write your historical reflection here (at least 50 characters)..."
            }
            className="w-full rounded-2xl border border-[#4C2C17]/20 bg-[#FDF9F6] p-3.5 text-sm text-[#4C2C17] placeholder:text-[#4C2C17]/40 focus:border-[#016180] focus:outline-none focus:ring-2 focus:ring-[#4A8CB0]/30 transition resize-y"
          />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex-1 space-y-1">
              <div className="flex items-center justify-between text-xs font-mono">
                <span
                  className={
                    trimmedLen >= MIN_CHARS
                      ? "text-[#1E7A56] font-bold"
                      : "text-[#8C5C47] font-semibold"
                  }
                >
                  {trimmedLen} / {MIN_CHARS}{" "}
                  {language === "fil" ? "karakter" : "characters"}
                </span>
                <span className="text-[11px] font-sans text-[#4C2C17]/60">
                  {t.student.kaiMinChars}
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-[#4C2C17]/10 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${progressPct}%`,
                    backgroundColor: trimmedLen >= MIN_CHARS ? "#1E7A56" : "#8C5C47",
                  }}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={!canSubmit}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#016180] hover:bg-[#4A8CB0] text-[#F8EDE5] font-bold px-5 py-2.5 text-sm shadow-md transition disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
            >
              <Send size={15} />
              <span>{loading ? t.student.kaiThinking : t.student.kaiSubmit}</span>
            </button>
          </div>
        </form>

        {/* KAI Feedback Response */}
        {existing && (
          <div className="rounded-2xl bg-[#016180]/6 border border-[#016180]/25 p-4 space-y-2.5 ks-fade-in">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#016180]">
                <CheckCircle2 size={16} className="text-[#1E7A56]" />
                <span>
                  {language === "fil" ? "Puna ni KAI" : "KAI's Constructive Feedback"}
                </span>
              </div>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                  existing.feedbackSource === "groq"
                    ? "bg-[#016180] text-[#F8EDE5]"
                    : "bg-[#8C5C47]/15 text-[#8C5C47] border border-[#8C5C47]/30"
                }`}
              >
                <Sparkles size={11} />
                {existing.feedbackSource === "groq"
                  ? "Groq AI"
                  : language === "fil"
                    ? "Smart-Feedback (Fallback)"
                    : "Smart-Feedback (Fallback)"}
              </span>
            </div>
            <p className="text-sm text-[#4C2C17] leading-relaxed">
              {existing.kaiFeedback}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default KaiReflectionBox;
