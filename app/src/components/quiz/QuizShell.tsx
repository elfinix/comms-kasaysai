import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Compass,
  Grid2x2,
  HelpCircle,
  KeyRound,
  Layers,
  Send,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useData } from "../../context/DataContext";
import { useLanguage } from "../../context/LanguageContext";
import { useQuizGuard } from "../../hooks/useQuizGuard";
import { isLessonUnlocked } from "../../services/achievementEngine";
import { LESSONS_BY_SLUG } from "../../services/lessonsData";
import { QUIZ_BANKS } from "../../services/quizData";
import type { QuizLessonSlug } from "../../services/types";
import QuizExitModal from "./QuizExitModal";

interface QuizShellProps {
  lessonSlug: QuizLessonSlug;
  gameVariant: "ziggurat" | "pyramid" | "citadel" | "silk-road";
}

const VARIANT_META = {
  ziggurat: {
    bg: "from-[#8C5C47] to-[#4C2C17]",
    stepLabel: { en: "Tablet", fil: "Tableta" },
    icon: Layers,
  },
  pyramid: {
    bg: "from-[#B37A3A] to-[#4C2C17]",
    stepLabel: { en: "Chamber Seal", fil: "Selyo" },
    icon: KeyRound,
  },
  citadel: {
    bg: "from-[#016180] to-[#4A8CB0]",
    stepLabel: { en: "Grid Sector", fil: "Sektor" },
    icon: Grid2x2,
  },
  "silk-road": {
    bg: "from-[#016180] to-[#8C5C47]",
    stepLabel: { en: "Checkpoint", fil: "Himpilan" },
    icon: Compass,
  },
};

function QuizShell({ lessonSlug, gameVariant }: QuizShellProps) {
  const { studentUser } = useAuth();
  const { getStudentProgress, submitQuizAttempt } = useData();
  const { pick, t, language } = useLanguage();
  const navigate = useNavigate();

  const bank = QUIZ_BANKS[lessonSlug];
  const lesson = LESSONS_BY_SLUG[lessonSlug];
  const meta = VARIANT_META[gameVariant];
  const VariantIcon = meta.icon;

  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [showHint, setShowHint] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const progress = studentUser ? getStudentProgress(studentUser.lrn) : null;
  const alreadyCompleted = Boolean(progress?.quizAttempts[lessonSlug]);
  const unlocked = progress
    ? isLessonUnlocked(lessonSlug, progress.completedLessons)
    : false;

  const blocker = useQuizGuard(!submitted && !alreadyCompleted && unlocked);

  useEffect(() => {
    if (submitted || alreadyCompleted) return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [submitted, alreadyCompleted]);

  if (!studentUser) return null;
  if (!unlocked) return <Navigate to="/student/learning" replace />;
  if (alreadyCompleted && !submitted) {
    return (
      <Navigate to={`/student/learning/${lessonSlug}/quiz/results`} replace />
    );
  }

  const question = bank.questions[currentIdx];
  const total = bank.questions.length;
  const answeredCount = Object.keys(selectedAnswers).length;
  const allAnswered = answeredCount === total;
  const currentSelection = selectedAnswers[question.id];

  const handleSelectChoice = (choiceIdx: number) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [question.id]: choiceIdx,
    }));
  };

  const handleSubmit = async () => {
    if (!allAnswered || submitted) return;
    setSubmitted(true);

    const answerRecords = bank.questions.map((q) => {
      const chosen = selectedAnswers[q.id] ?? -1;
      return {
        questionId: q.id,
        selectedIndex: chosen,
        correctIndex: q.correctIndex,
        isCorrect: chosen === q.correctIndex,
      };
    });

    const score = answerRecords.filter((a) => a.isCorrect).length;
    const percentage = Math.round((score / total) * 100);

    const res = await submitQuizAttempt(studentUser.lrn, {
      id: `att-${studentUser.lrn}-${lessonSlug}-${Date.now()}`,
      studentLrn: studentUser.lrn,
      lessonSlug,
      answers: answerRecords,
      score,
      totalQuestions: total,
      percentage,
      durationSeconds: Math.max(1, elapsedSeconds),
      completedAt: new Date().toISOString(),
    });

    navigate(`/student/learning/${lessonSlug}/quiz/results`, {
      replace: true,
      state: { newlyUnlocked: res.data?.newlyUnlocked ?? [] },
    });
  };

  const formatTimer = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const rem = sec % 60;
    return `${String(mins).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
  };

  return (
    <div className="space-y-6 ks-fade-in">
      {/* Game-Themed Header */}
      <header
        className={`rounded-3xl bg-gradient-to-r ${meta.bg} text-[#F8EDE5] p-5 sm:p-6 shadow-xl`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold">
            <VariantIcon size={14} />
            <span>{pick(bank.mechanicBadge)}</span>
          </div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-black/20 px-3 py-1 text-xs font-mono font-bold">
            <Clock size={13} />
            <span>{formatTimer(elapsedSeconds)}</span>
          </div>
        </div>

        <h1 className="mt-3 font-display text-2xl sm:text-3xl font-bold">
          {pick(bank.themeTitle)} — {pick(lesson.title)}
        </h1>
        <p className="text-xs sm:text-sm text-[#F8EDE5]/85 mt-1">
          {pick(bank.themeTagline)}
        </p>

        {/* Distinct Game-Themed Progress Visual per Civilization */}
        <div className="mt-5 grid grid-cols-5 gap-2">
          {bank.questions.map((q, idx) => {
            const isAnswered = selectedAnswers[q.id] !== undefined;
            const isCurrent = idx === currentIdx;
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => {
                  setCurrentIdx(idx);
                  setShowHint(false);
                }}
                className={`rounded-xl py-2 px-2 text-center transition border ${
                  isCurrent
                    ? "bg-[#F8EDE5] text-[#4C2C17] border-white font-bold shadow-md scale-[1.02]"
                    : isAnswered
                      ? "bg-[#1E7A56] text-white border-[#1E7A56] font-semibold"
                      : "bg-white/12 text-[#F8EDE5]/85 border-white/20 hover:bg-white/20"
                }`}
              >
                <span className="block text-[10px] uppercase opacity-80">
                  {pick(meta.stepLabel)}
                </span>
                <span className="text-xs font-mono font-bold flex items-center justify-center gap-1 mt-0.5">
                  {isAnswered && <CheckCircle2 size={12} />}
                  {idx + 1}
                </span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Question Card */}
      <section className="ks-card rounded-3xl p-5 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#016180]">
            {t.quiz.questionOf} {currentIdx + 1} / {total}
          </span>
          {question.hint && (
            <button
              type="button"
              onClick={() => setShowHint((p) => !p)}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#8C5C47] hover:text-[#4C2C17]"
            >
              <HelpCircle size={14} />
              <span>{language === "fil" ? "Pahiwatig" : "Relic Hint"}</span>
            </button>
          )}
        </div>

        <h2 className="font-display text-xl sm:text-2xl font-bold text-[#4C2C17] leading-snug">
          {pick(question.prompt)}
        </h2>

        {showHint && question.hint && (
          <div className="rounded-xl bg-[#FDF2E3] border border-[#B86B19]/30 px-4 py-2.5 text-xs font-semibold text-[#4C2C17]">
            {pick(question.hint)}
          </div>
        )}

        <div className="space-y-3">
          {question.choices.map((choice, cIdx) => {
            const letter = String.fromCharCode(65 + cIdx);
            const isSelected = currentSelection === cIdx;
            return (
              <button
                key={cIdx}
                type="button"
                onClick={() => handleSelectChoice(cIdx)}
                className={`w-full text-left rounded-2xl p-4 border-2 transition flex items-start gap-3.5 ${
                  isSelected
                    ? "bg-[#016180] text-[#F8EDE5] border-[#016180] shadow-md"
                    : "bg-[#FDF9F6] text-[#4C2C17] border-[#4C2C17]/15 hover:border-[#4A8CB0] hover:bg-white"
                }`}
              >
                <span
                  className={`w-7 h-7 rounded-lg font-mono text-xs font-bold inline-flex items-center justify-center shrink-0 ${
                    isSelected
                      ? "bg-[#F8EDE5] text-[#016180]"
                      : "bg-[#4C2C17]/10 text-[#4C2C17]"
                  }`}
                >
                  {letter}
                </span>
                <span className="text-sm sm:text-base font-medium leading-snug pt-0.5">
                  {pick(choice)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Navigation Controls */}
        <div className="pt-4 border-t border-[#4C2C17]/10 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            disabled={currentIdx === 0}
            onClick={() => {
              setCurrentIdx((i) => Math.max(0, i - 1));
              setShowHint(false);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#4C2C17]/20 bg-white px-4 py-2.5 text-xs sm:text-sm font-bold text-[#4C2C17] hover:border-[#016180] disabled:opacity-40 transition"
          >
            <ArrowLeft size={16} />
            <span>{t.quiz.prevQuestion}</span>
          </button>

          <span className="text-xs font-mono text-[#4C2C17]/65">
            {answeredCount}/{total}{" "}
            {language === "fil" ? "nasagutan" : "answered"}
          </span>

          {currentIdx < total - 1 ? (
            <button
              type="button"
              onClick={() => {
                setCurrentIdx((i) => Math.min(total - 1, i + 1));
                setShowHint(false);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#016180] hover:bg-[#4A8CB0] text-[#F8EDE5] px-5 py-2.5 text-xs sm:text-sm font-bold transition"
            >
              <span>{t.quiz.nextQuestion}</span>
              <ArrowRight size={16} />
            </button>
          ) : (
            <button
              type="button"
              disabled={!allAnswered}
              onClick={handleSubmit}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#8C5C47] hover:bg-[#4C2C17] text-[#F8EDE5] px-6 py-2.5 text-xs sm:text-sm font-bold shadow-md disabled:opacity-45 disabled:cursor-not-allowed transition"
            >
              <Send size={15} />
              <span>{t.quiz.submitQuiz}</span>
            </button>
          )}
        </div>
      </section>

      <QuizExitModal
        open={blocker.state === "blocked"}
        onStay={() => blocker.reset?.()}
        onLeave={() => blocker.proceed?.()}
      />
    </div>
  );
}

export default QuizShell;
