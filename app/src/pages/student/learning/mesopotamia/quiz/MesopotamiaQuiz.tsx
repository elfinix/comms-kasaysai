import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  HelpCircle,
  Layers,
  Send,
} from "lucide-react";
import QuizExitModal from "../../../../../components/quiz/QuizExitModal";
import { useAuth } from "../../../../../context/AuthContext";
import { useData } from "../../../../../context/DataContext";
import { useLanguage } from "../../../../../context/LanguageContext";
import { useQuizGuard } from "../../../../../hooks/useQuizGuard";
import { isLessonUnlocked } from "../../../../../services/achievementEngine";
import { LESSONS_BY_SLUG } from "../../../../../services/lessonsData";
import { QUIZ_BANKS } from "../../../../../services/quizData";
import CivilizationScenery from "../../../dashboard/components/CivilizationScenery";
import MesopotamiaClayTablet from "./MesopotamiaClayTablet";

const LESSON_SLUG = "mesopotamia" as const;

function MesopotamiaQuiz() {
  const { studentUser } = useAuth();
  const { getStudentProgress, submitQuizAttempt } = useData();
  const { pick, t, language } = useLanguage();
  const navigate = useNavigate();

  const bank = QUIZ_BANKS[LESSON_SLUG];
  const lesson = LESSONS_BY_SLUG[LESSON_SLUG];

  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [showHint, setShowHint] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const progress = studentUser ? getStudentProgress(studentUser.lrn) : null;
  const alreadyCompleted = Boolean(progress?.quizAttempts[LESSON_SLUG]);
  const unlocked = progress
    ? isLessonUnlocked(LESSON_SLUG, progress.completedLessons)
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
      <Navigate to={`/student/learning/${LESSON_SLUG}/quiz/results`} replace />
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

  const handleClearChoice = () => {
    setSelectedAnswers((prev) => {
      const next = { ...prev };
      delete next[question.id];
      return next;
    });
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
      id: `att-${studentUser.lrn}-${LESSON_SLUG}-${Date.now()}`,
      studentLrn: studentUser.lrn,
      lessonSlug: LESSON_SLUG,
      answers: answerRecords,
      score,
      totalQuestions: total,
      percentage,
      durationSeconds: Math.max(1, elapsedSeconds),
      completedAt: new Date().toISOString(),
    });

    navigate(`/student/learning/${LESSON_SLUG}/quiz/results`, {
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
      {/* Mesopotamian Ziggurat Header */}
      <header
        className="relative overflow-hidden rounded-3xl text-[#F8EDE5] p-5 sm:p-7 shadow-xl"
        style={{
          background:
            "linear-gradient(125deg, #4C2C17 0%, #7B4B36 58%, #8C5C47 100%)",
        }}
      >
        <CivilizationScenery slug={LESSON_SLUG} />

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-xs px-3 py-1 text-xs font-bold">
            <Layers size={14} className="text-[#E3B261]" />
            <span>{pick(bank.mechanicBadge)}</span>
          </div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-black/25 backdrop-blur-xs border border-white/15 px-3 py-1 text-xs font-mono font-bold text-[#E3B261]">
            <Clock size={13} />
            <span>{formatTimer(elapsedSeconds)}</span>
          </div>
        </div>

        <h1 className="relative z-10 mt-3 font-display text-2xl sm:text-3xl font-bold text-[#FBF4EE]">
          {pick(bank.themeTitle)} — {pick(lesson.title)}
        </h1>
        <p className="relative z-10 text-xs sm:text-sm text-[#F8EDE5]/85 mt-1 max-w-2xl">
          {pick(bank.themeTagline)}
        </p>

        {/* 5-Tablet Ziggurat Progress Bar */}
        <div className="relative z-10 mt-5 grid grid-cols-5 gap-2">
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
                className={`rounded-xl py-2 px-1.5 sm:px-2 text-center transition-all duration-200 border cursor-pointer ${
                  isCurrent
                    ? "bg-[#F8EDE5] text-[#2A160B] border-white font-bold shadow-md scale-[1.03]"
                    : isAnswered
                      ? "bg-[#1E7A56] text-white border-[#1E7A56] font-semibold"
                      : "bg-white/12 text-[#F8EDE5]/85 border-white/20 hover:bg-white/22"
                }`}
              >
                <span className="block text-[10px] uppercase tracking-wider opacity-80 truncate">
                  {language === "fil" ? "Tableta" : "Tablet"}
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

      {/* Cuneiform Clay Tablet Inscription Stage */}
      <section className="rounded-3xl p-5 sm:p-7 space-y-5 shadow-md bg-gradient-to-b from-[#FDF7EE] to-[#F6E8D6] border-2 border-[#B58963]/40">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#016180]">
            {t.quiz.questionOf} {currentIdx + 1} / {total}
          </span>
          {question.hint && (
            <button
              type="button"
              onClick={() => setShowHint((p) => !p)}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#8C5C47] hover:text-[#4C2C17] cursor-pointer"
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

        <MesopotamiaClayTablet
          questionId={question.id}
          choices={question.choices}
          selectedIndex={currentSelection}
          onSelect={handleSelectChoice}
          onClear={handleClearChoice}
        />

        {/* Navigation Controls */}
        <div className="pt-4 border-t border-[#4C2C17]/10 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            disabled={currentIdx === 0}
            onClick={() => {
              setCurrentIdx((i) => Math.max(0, i - 1));
              setShowHint(false);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#4C2C17]/20 bg-white px-4 py-2.5 text-xs sm:text-sm font-bold text-[#4C2C17] hover:border-[#016180] disabled:opacity-40 transition cursor-pointer"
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
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#016180] hover:bg-[#4A8CB0] text-[#F8EDE5] px-5 py-2.5 text-xs sm:text-sm font-bold transition cursor-pointer"
            >
              <span>{t.quiz.nextQuestion}</span>
              <ArrowRight size={16} />
            </button>
          ) : (
            <button
              type="button"
              disabled={!allAnswered}
              onClick={handleSubmit}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#8C5C47] hover:bg-[#4C2C17] text-[#F8EDE5] px-6 py-2.5 text-xs sm:text-sm font-bold shadow-md disabled:opacity-45 disabled:cursor-not-allowed transition cursor-pointer"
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

export default MesopotamiaQuiz;
