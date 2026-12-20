import { useRef } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import {
  ArrowDown,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  XCircle,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useData } from "../../context/DataContext";
import { useLanguage } from "../../context/LanguageContext";
import {
  ACHIEVEMENTS,
  getNextLessonSlug,
} from "../../services/achievementEngine";
import { LESSONS_BY_SLUG } from "../../services/lessonsData";
import { QUIZ_BANKS } from "../../services/quizData";
import type { AchievementId, QuizLessonSlug } from "../../services/types";

interface QuizResultsViewProps {
  lessonSlug: QuizLessonSlug;
}

function QuizResultsView({ lessonSlug }: QuizResultsViewProps) {
  const detailedRef = useRef<HTMLDivElement | null>(null);
  const { studentUser } = useAuth();
  const { getStudentProgress } = useData();
  const { pick, t, language } = useLanguage();
  const location = useLocation();

  if (!studentUser) return null;

  const progress = getStudentProgress(studentUser.lrn);
  const attempt = progress.quizAttempts[lessonSlug];
  if (!attempt) {
    return <Navigate to={`/student/learning/${lessonSlug}`} replace />;
  }

  const lesson = LESSONS_BY_SLUG[lessonSlug];
  const bank = QUIZ_BANKS[lessonSlug];
  const nextSlug = getNextLessonSlug(lessonSlug);

  const routerState = location.state as { newlyUnlocked?: AchievementId[] } | null;
  const lessonDefaultAwardId: AchievementId =
    lessonSlug === "mesopotamia"
      ? "complete-mesopotamia"
      : lessonSlug === "ancient-egypt"
        ? "complete-egypt"
        : lessonSlug === "indus-valley"
          ? "complete-indus"
          : "complete-china";

  const highlightedAwardIds =
    routerState?.newlyUnlocked && routerState.newlyUnlocked.length > 0
      ? routerState.newlyUnlocked
      : [lessonDefaultAwardId];
  const highlightedAwards = ACHIEVEMENTS.filter((a) =>
    highlightedAwardIds.includes(a.id)
  );

  const getScoreMessage = (pct: number) => {
    if (pct === 100) {
      return language === "fil"
        ? "Perpektong marka! Tunay kang dalubhasa sa kabihasnang ito!"
        : "Flawless victory! You mastered every historical challenge in this chapter!";
    }
    if (pct >= 75) {
      return language === "fil"
        ? "Mahusay! Naipasa mo ang pamantayang 75%+ at matatag ang iyong pag-unawa."
        : "Great job! You surpassed the 75% mastery benchmark with solid historical understanding.";
    }
    if (pct >= 50) {
      return language === "fil"
        ? "Magandang pagsisikap! Suriin ang mga paliwanag sa ibaba upang mas mapalalim pa ang iyong kaalaman."
        : "Good effort! Review the detailed notes below to strengthen the concepts you missed.";
    }
    return language === "fil"
      ? "Huwag panghinaan ng loob—balikan ang mga talang pangkasaysayan sa ibaba para sa mas malinaw na pag-unawa."
      : "Keep going! Take time to study the historical explanations below before advancing.";
  };

  return (
    <div className="space-y-6 ks-fade-in">
      {/* 1. Score & Summary */}
      <section className="rounded-3xl bg-[#016180] text-[#F8EDE5] p-6 sm:p-8 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wider">
            {t.quiz.resultsTitle} · {pick(lesson.title)}
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold">
            {attempt.score} / {attempt.totalQuestions}{" "}
            <span className="text-[#F8EDE5]/75 text-2xl">
              ({attempt.percentage}%)
            </span>
          </h1>
          <p className="text-sm text-[#F8EDE5]/90 leading-relaxed">
            {getScoreMessage(attempt.percentage)}
          </p>
          <p className="inline-flex items-center gap-1.5 text-xs font-mono text-[#F8EDE5]/75 pt-1">
            <Clock size={14} />
            {Math.floor(attempt.durationSeconds / 60)}m{" "}
            {attempt.durationSeconds % 60}s
          </p>
        </div>

        {/* Circular Score Pill */}
        <div className="w-32 h-32 rounded-full bg-[#F8EDE5] text-[#016180] flex flex-col items-center justify-center shrink-0 shadow-lg ring-8 ring-white/15 self-center md:self-auto">
          <span className="font-display text-3xl font-bold">
            {attempt.percentage}%
          </span>
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#8C5C47]">
            {attempt.percentage === 100
              ? "Perfect!"
              : attempt.percentage >= 75
                ? "Proficient"
                : "Completed"}
          </span>
        </div>
      </section>

      {/* 2. Action Banner: Achievement Unlocked, Detailed View, Next Lesson */}
      <section className="ks-card-warm rounded-3xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="flex items-start gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-[#8C5C47] text-[#F8EDE5] flex items-center justify-center shrink-0 shadow-md">
            <Award size={24} />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#8C5C47]">
              {t.quiz.achievementUnlocked}
            </p>
            <div className="flex flex-wrap gap-2 mt-1.5">
              {highlightedAwards.map((award) => (
                <span
                  key={award.id}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#8C5C47]/30 px-3 py-1 text-xs font-bold text-[#4C2C17]"
                >
                  <Award size={13} className="text-[#8C5C47]" />
                  {pick(award.title)}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to="/student/awards"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#8C5C47] hover:bg-[#4C2C17] text-[#F8EDE5] px-4 py-2.5 text-xs sm:text-sm font-bold transition"
          >
            <Award size={16} />
            <span>{t.quiz.viewAchievements}</span>
          </Link>

          <button
            type="button"
            onClick={() =>
              detailedRef.current?.scrollIntoView({ behavior: "smooth" })
            }
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#016180]/30 bg-white hover:bg-[#016180]/8 text-[#016180] px-4 py-2.5 text-xs sm:text-sm font-bold transition"
          >
            <ArrowDown size={15} />
            <span>{t.quiz.detailedView}</span>
          </button>

          <Link
            to={nextSlug ? `/student/learning/${nextSlug}` : "/student/awards"}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#016180] hover:bg-[#4A8CB0] text-[#F8EDE5] px-4 py-2.5 text-xs sm:text-sm font-bold transition"
          >
            <span>
              {nextSlug
                ? `${t.quiz.nextLesson}: ${pick(LESSONS_BY_SLUG[nextSlug].title)}`
                : t.student.viewAllAwards}
            </span>
            <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      {/* 3. Detailed View: Your Answers vs. Correct Answers */}
      <section ref={detailedRef} className="space-y-4 scroll-mt-6">
        <h2 className="font-display text-2xl font-bold text-[#4C2C17]">
          {t.quiz.detailedView} — {t.quiz.yourAnswer} vs. {t.quiz.correctAnswer}
        </h2>

        {bank.questions.map((q, idx) => {
          const rec = attempt.answers[idx];
          const chosenText =
            rec && rec.selectedIndex >= 0 && q.choices[rec.selectedIndex]
              ? pick(q.choices[rec.selectedIndex])
              : "—";
          const correctText = pick(q.choices[q.correctIndex]);
          const isCorrect = rec?.isCorrect ?? false;

          return (
            <div
              key={q.id}
              className={`ks-card rounded-2xl p-5 border-l-4 space-y-3 ${
                isCorrect ? "border-l-[#1E7A56]" : "border-l-[#B83B3B]"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <p className="font-bold text-sm sm:text-base text-[#4C2C17]">
                  <span className="font-mono text-[#016180] mr-2">
                    Q{idx + 1}.
                  </span>
                  {pick(q.prompt)}
                </p>
                {isCorrect ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#E7F5EE] text-[#1E7A56] px-2.5 py-0.5 text-xs font-bold shrink-0">
                    <CheckCircle2 size={14} />
                    {language === "fil" ? "Tama" : "Correct"}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#FCEAEA] text-[#B83B3B] px-2.5 py-0.5 text-xs font-bold shrink-0">
                    <XCircle size={14} />
                    {language === "fil" ? "Mali" : "Incorrect"}
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                <div
                  className={`rounded-xl p-3 border ${
                    isCorrect
                      ? "bg-[#E7F5EE]/70 border-[#1E7A56]/30"
                      : "bg-[#FCEAEA]/70 border-[#B83B3B]/30"
                  }`}
                >
                  <p className="text-[11px] font-bold uppercase tracking-wider opacity-75">
                    {t.quiz.yourAnswer}
                  </p>
                  <p className="font-semibold mt-0.5">{chosenText}</p>
                </div>

                <div className="rounded-xl p-3 bg-[#016180]/6 border border-[#016180]/20">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#016180]">
                    {t.quiz.correctAnswer}
                  </p>
                  <p className="font-semibold text-[#4C2C17] mt-0.5">
                    {correctText}
                  </p>
                </div>
              </div>

              <p className="text-xs text-[#4C2C17]/80 bg-[#F8EDE5]/70 rounded-xl px-3.5 py-2.5">
                <strong className="text-[#8C5C47]">{t.quiz.explanation}: </strong>
                {pick(q.explanation)}
              </p>
            </div>
          );
        })}
      </section>
    </div>
  );
}

export default QuizResultsView;
