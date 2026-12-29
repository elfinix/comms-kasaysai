import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { CheckCircle2, Lightbulb, X } from "lucide-react";
import CustomDropdown from "../../../components/common/CustomDropdown";
import { useLanguage } from "../../../context/LanguageContext";
import { usePreferences } from "../../../context/PreferencesContext";
import { LESSONS_BY_SLUG } from "../../../services/lessonsData";
import { QUIZ_BANKS } from "../../../services/quizData";
import type { QuizLessonSlug } from "../../../services/types";

interface QuizAnswerKeyModalProps {
  open: boolean;
  onClose: () => void;
}

const QUIZ_TABS: { slug: QuizLessonSlug; label: { en: string; fil: string } }[] = [
  { slug: "mesopotamia", label: { en: "Mesopotamia", fil: "Mesopotamia" } },
  { slug: "indus-valley", label: { en: "Indus Valley", fil: "Lambak Indus" } },
  { slug: "ancient-china", label: { en: "Ancient China", fil: "Sinaunang Tsina" } },
  { slug: "ancient-egypt", label: { en: "Ancient Egypt", fil: "Sinaunang Ehipto" } },
];

function QuizAnswerKeyModal({ open, onClose }: QuizAnswerKeyModalProps) {
  const { pick, language } = useLanguage();
  const { effectiveMobileView } = usePreferences();
  const [activeSlug, setActiveSlug] = useState<QuizLessonSlug>("mesopotamia");

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open || typeof document === "undefined") return null;

  const bank = QUIZ_BANKS[activeSlug];
  const lesson = LESSONS_BY_SLUG[activeSlug];

  return createPortal(
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6 bg-[#1C0F08]/70 backdrop-blur-xs ks-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="answer-key-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] flex flex-col rounded-3xl overflow-hidden bg-[#FDF9F6] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <header
          className="px-5 sm:px-6 py-4 sm:py-5 text-[#FBF4EE] flex items-start justify-between gap-4 shrink-0"
          style={{
            background: "linear-gradient(125deg, #2A160B 0%, #4C2C17 65%, #6D481B 100%)",
          }}
        >
          <div className="space-y-1 min-w-0">
            <h2
              id="answer-key-modal-title"
              className="font-display text-xl sm:text-2xl font-bold text-[#FBF4EE]"
            >
              {language === "fil" ? "Mga Tamang Sagot sa Pagsusulit" : "Quiz Answer Key"}
            </h2>
            <p className="text-xs text-[#F8EDE5]/78">
              {language === "fil"
                ? "Kumpletong gabay sa lahat ng 4 na pagsusulit (20 tanong sa kabuuan)."
                : "Complete answer guide across all 4 chapter quizzes (20 questions total)."}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={language === "fil" ? "Isara" : "Close"}
            className="w-9 h-9 rounded-full bg-white/10 border border-white/15 text-[#F8EDE5] hover:bg-[#E3B261] hover:border-[#E3B261] hover:text-[#2A160B] inline-flex items-center justify-center transition shrink-0 cursor-pointer"
          >
            <X size={18} />
          </button>
        </header>

        {/* Chapter Quiz Selector: dropdown on mobile, tabs on desktop */}
        <div className="px-4 sm:px-6 pt-3.5 pb-3 border-b border-[#4C2C17]/10 bg-white shrink-0">
          {effectiveMobileView ? (
            <CustomDropdown
              value={activeSlug}
              options={QUIZ_TABS.map((tab, idx) => ({
                value: tab.slug,
                label: `#${idx + 1} · ${pick(tab.label)}`,
              }))}
              onChange={setActiveSlug}
              ariaLabel={
                language === "fil" ? "Pumili ng pagsusulit" : "Select quiz"
              }
              className="w-full"
            />
          ) : (
            <div className="overflow-x-auto">
              <div className="flex items-center gap-2 min-w-max">
                {QUIZ_TABS.map((tab, idx) => {
                  const isSelected = tab.slug === activeSlug;
                  return (
                    <button
                      key={tab.slug}
                      type="button"
                      onClick={() => setActiveSlug(tab.slug)}
                      className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
                        isSelected
                          ? "bg-[#016180] text-[#F8EDE5] shadow-xs"
                          : "bg-[#F8EDE5] text-[#4C2C17]/80 hover:bg-[#4C2C17]/10"
                      }`}
                    >
                      <span
                        className={`font-mono text-[10px] px-1.5 py-0.5 rounded-md ${
                          isSelected
                            ? "bg-white/20 text-[#FEF08A]"
                            : "bg-white text-[#8C5C47]"
                        }`}
                      >
                        #{idx + 1}
                      </span>
                      <span>{pick(tab.label)}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Questions & Correct Answers */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 sm:py-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-1">
            <div>
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#8C5C47]">
                {pick(bank.mechanicBadge)} · {pick(bank.themeTitle)}
              </span>
              <h3 className="font-display text-lg font-bold text-[#4C2C17]">
                {pick(lesson.title)}
              </h3>
            </div>
            <span className="rounded-full bg-[#1E7A56]/12 text-[#1E7A56] px-3 py-1 text-xs font-mono font-bold">
              {bank.questions.length}{" "}
              {language === "fil" ? "aytem" : "items"}
            </span>
          </div>

          {bank.questions.map((q, qIdx) => (
            <article
              key={q.id}
              className="rounded-2xl bg-white border border-[#4C2C17]/12 p-4 space-y-3 shadow-2xs"
            >
              <div className="flex items-start gap-3">
                <span className="w-7 h-7 rounded-lg bg-[#4C2C17] text-[#E3B261] font-mono text-xs font-bold inline-flex items-center justify-center shrink-0 mt-0.5">
                  Q{qIdx + 1}
                </span>
                <p className="text-sm sm:text-[15px] font-bold text-[#4C2C17] leading-snug pt-0.5">
                  {pick(q.prompt)}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pl-0 sm:pl-10">
                {q.choices.map((choice, cIdx) => {
                  const isCorrect = cIdx === q.correctIndex;
                  const letter = String.fromCharCode(65 + cIdx);
                  return (
                    <div
                      key={cIdx}
                      className={`flex items-center gap-2 rounded-xl px-3 py-2 text-xs sm:text-[13px] border ${
                        isCorrect
                          ? "bg-[#1E7A56]/10 border-[#1E7A56]/40 text-[#14533A] font-bold"
                          : "bg-[#FDF9F6] border-[#4C2C17]/8 text-[#4C2C17]/60"
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded-md font-mono text-[10px] font-bold inline-flex items-center justify-center shrink-0 ${
                          isCorrect
                            ? "bg-[#1E7A56] text-white"
                            : "bg-[#4C2C17]/10 text-[#4C2C17]/65"
                        }`}
                      >
                        {letter}
                      </span>
                      <span className="flex-1 leading-snug">{pick(choice)}</span>
                      {isCorrect && (
                        <CheckCircle2
                          size={15}
                          className="text-[#1E7A56] shrink-0"
                        />
                      )}
                    </div>
                  );
                })}
              </div>

              {q.explanation && (
                <div className="sm:ml-10 rounded-xl bg-[#FDF2E3] border border-[#E3B261]/35 px-3 py-2 flex items-start gap-2 text-xs text-[#4C2C17]/85 leading-relaxed">
                  <Lightbulb
                    size={14}
                    className="text-[#B8843C] shrink-0 mt-0.5"
                  />
                  <span>{pick(q.explanation)}</span>
                </div>
              )}
            </article>
          ))}
        </div>

        {/* Footer */}
        <footer className="px-5 sm:px-6 py-3.5 border-t border-[#4C2C17]/10 bg-white flex items-center justify-end shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-[#4C2C17] hover:bg-[#016180] text-[#FBF4EE] px-5 py-2 text-xs sm:text-sm font-bold transition cursor-pointer"
          >
            {language === "fil" ? "Isara" : "Done"}
          </button>
        </footer>
      </div>
    </div>,
    document.body
  );
}

export default QuizAnswerKeyModal;
