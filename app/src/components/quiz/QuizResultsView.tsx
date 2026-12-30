import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Compass,
  Lightbulb,
  Trophy,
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
import CivilizationScenery from "../../pages/student/dashboard/components/CivilizationScenery";
import UnlockCelebrationModal from "../lesson/UnlockCelebrationModal";

interface QuizResultsViewProps {
  lessonSlug: QuizLessonSlug;
}

function getResultsHeroGradient(slug: QuizLessonSlug): string {
  switch (slug) {
    case "mesopotamia":
      return "linear-gradient(125deg, #4C2C17 0%, #7B4B36 58%, #8C5C47 100%)";
    case "indus-valley":
      return "linear-gradient(125deg, #1E4660 0%, #2D6485 55%, #4A8CB0 100%)";
    case "ancient-china":
      return "linear-gradient(125deg, #3D1E1B 0%, #6D3A2A 55%, #4C2C17 100%)";
    case "ancient-egypt":
    default:
      return "linear-gradient(125deg, #4C2C17 0%, #8C5E28 55%, #B8843C 100%)";
  }
}

function QuizResultsView({ lessonSlug }: QuizResultsViewProps) {
  const { studentUser } = useAuth();
  const { getStudentProgress } = useData();
  const { pick, t, language } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();

  const routerState = location.state as { newlyUnlocked?: AchievementId[] } | null;
  const [showCelebration, setShowCelebration] = useState(
    Boolean(routerState?.newlyUnlocked && routerState.newlyUnlocked.length > 0)
  );

  if (!studentUser) return null;

  const progress = getStudentProgress(studentUser.lrn);
  const attempt = progress.quizAttempts[lessonSlug];
  if (!attempt) {
    return <Navigate to={`/student/learning/${lessonSlug}`} replace />;
  }

  const lesson = LESSONS_BY_SLUG[lessonSlug];
  const bank = QUIZ_BANKS[lessonSlug];
  const nextSlug = getNextLessonSlug(lessonSlug);
  const nextLesson = nextSlug ? LESSONS_BY_SLUG[nextSlug] : undefined;

  const lessonDefaultAwardId: AchievementId =
    lessonSlug === "mesopotamia"
      ? "complete-mesopotamia"
      : lessonSlug === "ancient-egypt"
        ? "complete-egypt"
        : lessonSlug === "indus-valley"
          ? "complete-indus"
          : "complete-china";

  const lessonPerfectAwardId: AchievementId =
    lessonSlug === "mesopotamia"
      ? "perfect-mesopotamia"
      : lessonSlug === "ancient-egypt"
        ? "perfect-egypt"
        : lessonSlug === "indus-valley"
          ? "perfect-indus"
          : "perfect-china";

  const fallbackAwardIds: AchievementId[] =
    attempt.percentage === 100
      ? [lessonDefaultAwardId, lessonPerfectAwardId]
      : [lessonDefaultAwardId];

  const highlightedAwardIds =
    routerState?.newlyUnlocked && routerState.newlyUnlocked.length > 0
      ? routerState.newlyUnlocked
      : fallbackAwardIds;
  const highlightedAwards = ACHIEVEMENTS.filter((a) =>
    highlightedAwardIds.includes(a.id)
  );

  const correctCount = attempt.answers.filter((a) => a.isCorrect).length;
  const reviewCount = attempt.totalQuestions - correctCount;
  const isPerfect = attempt.percentage === 100;

  // SVG circular gauge geometry
  const ringRadius = 54;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset =
    ringCircumference - (attempt.percentage / 100) * ringCircumference;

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
      {/* Top Breadcrumb */}
      <div className="flex items-center justify-between gap-3">
        <Link
          to={`/student/learning/${lessonSlug}`}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#016180] hover:underline"
        >
          <ArrowLeft size={15} />
          <span>
            {language === "fil"
              ? `Bumalik sa ${pick(lesson.title)}`
              : `Back to ${pick(lesson.title)}`}
          </span>
        </Link>
        <span className="text-xs font-mono font-semibold text-[#8C5C47]">
          {pick(bank.mechanicBadge)}
        </span>
      </div>

      {/* 1. Immersive Civilization Hero Banner + SVG Score Gauge */}
      <section
        className="relative overflow-hidden rounded-3xl text-[#F8EDE5] p-6 sm:p-8 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6"
        style={{ background: getResultsHeroGradient(lessonSlug) }}
      >
        <CivilizationScenery slug={lessonSlug} />

        <div className="relative z-10 space-y-2.5 max-w-xl">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur-xs px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em]">
            <Trophy size={13} className="text-[#E3B261]" />
            <span>
              {t.quiz.resultsTitle} · {pick(lesson.title)}
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#FBF4EE] leading-tight">
            {attempt.score} / {attempt.totalQuestions}{" "}
            <span className="text-[#E3B261] text-2xl sm:text-3xl">
              ({attempt.percentage}%)
            </span>
          </h1>

          <p className="text-sm sm:text-[15px] text-[#F8EDE5]/90 leading-relaxed">
            {getScoreMessage(attempt.percentage)}
          </p>

          <div className="flex flex-wrap items-center gap-2 pt-1.5 text-xs font-semibold">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-black/25 backdrop-blur-xs border border-white/15 px-3 py-1 font-mono text-[#E3B261]">
              <Clock size={12} />
              <span>
                {Math.floor(attempt.durationSeconds / 60)}m{" "}
                {attempt.durationSeconds % 60}s
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1E7A56]/85 px-3 py-1 text-[#FBF4EE]">
              <CheckCircle2 size={12} />
              <span>
                {correctCount} {language === "fil" ? "Tama" : "Correct"}
              </span>
            </span>
            {reviewCount > 0 && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E3B261]/25 border border-[#E3B261]/45 px-3 py-1 text-[#F6D78F]">
                <AlertCircle size={12} />
                <span>
                  {reviewCount} {language === "fil" ? "Balikan" : "To Review"}
                </span>
              </span>
            )}
          </div>
        </div>

        {/* Animated Circular Mastery Ring */}
        <div className="relative z-10 w-36 h-36 shrink-0 self-center md:self-auto flex items-center justify-center">
          <svg
            viewBox="0 0 128 128"
            className="w-full h-full -rotate-90 drop-shadow-md"
            aria-hidden="true"
          >
            <circle
              cx="64"
              cy="64"
              r={ringRadius}
              fill="rgba(42, 22, 11, 0.35)"
              stroke="rgba(248, 237, 229, 0.18)"
              strokeWidth="10"
            />
            <circle
              cx="64"
              cy="64"
              r={ringRadius}
              fill="none"
              stroke={isPerfect ? "#FDE047" : "#E3B261"}
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={ringCircumference}
              strokeDashoffset={ringOffset}
              style={{
                transition: "stroke-dashoffset 800ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span
              className={`font-display text-3xl font-bold leading-none ${
                isPerfect ? "text-[#FEF08A]" : "text-[#FBF4EE]"
              }`}
            >
              {attempt.percentage}%
            </span>
            <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#E3B261] mt-1">
              {isPerfect
                ? language === "fil"
                  ? "Perpekto!"
                  : "Perfect!"
                : attempt.percentage >= 75
                  ? language === "fil"
                    ? "Mahusay"
                    : "Proficient"
                  : language === "fil"
                    ? "Natapos"
                    : "Completed"}
            </span>
          </div>
        </div>
      </section>

      {/* 2. Earned Awards Strip (clean, separated from lesson navigation) */}
      <section className="rounded-3xl bg-[#FDF9F6] border border-[#8C5C47]/20 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2.5 min-w-0">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#8C5C47]">
            <Award size={14} />
            <span>{t.quiz.achievementUnlocked}</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {highlightedAwards.map((award) => {
              const isMastery = award.category === "mastery";
              return (
                <span
                  key={award.id}
                  className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold shadow-2xs ${
                    isMastery
                      ? "bg-gradient-to-r from-[#F6D78F] to-[#E3B261] text-[#2A160B]"
                      : "bg-[#016180] text-[#FBF4EE]"
                  }`}
                >
                  {isMastery ? (
                    <Trophy size={13} className="text-[#4C2C17]" />
                  ) : (
                    <Compass size={13} className="text-[#E3B261]" />
                  )}
                  <span>{pick(award.title)}</span>
                </span>
              );
            })}
          </div>
        </div>

        <Link
          to="/student/awards"
          className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#8C5C47]/35 bg-white hover:bg-[#8C5C47] hover:border-[#8C5C47] text-[#8C5C47] hover:text-[#F8EDE5] px-4 py-2 text-xs font-bold transition shrink-0"
        >
          <span>{t.quiz.viewAchievements}</span>
          <ArrowRight size={14} />
        </Link>
      </section>

      {/* 3. Detailed Answer Review */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-2xl font-bold text-[#4C2C17]">
            {language === "fil" ? "Pagsusuri ng mga Sagot" : "Answer Breakdown"}
          </h2>
          <span className="text-xs font-mono text-[#4C2C17]/60">
            {attempt.totalQuestions}{" "}
            {language === "fil" ? "tanong" : "questions"}
          </span>
        </div>

        <div className="space-y-3.5">
          {bank.questions.map((q, idx) => {
            const rec = attempt.answers[idx];
            const chosenText =
              rec && rec.selectedIndex >= 0 && q.choices[rec.selectedIndex]
                ? pick(q.choices[rec.selectedIndex])
                : "—";
            const correctText = pick(q.choices[q.correctIndex]);
            const isCorrect = rec?.isCorrect ?? false;

            return (
              <article
                key={q.id}
                className="ks-card rounded-2xl overflow-hidden border border-[#4C2C17]/10"
              >
                <div
                  className={`h-1 w-full ${
                    isCorrect ? "bg-[#1E7A56]" : "bg-[#D49B42]"
                  }`}
                />
                <div className="p-5 space-y-3.5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`w-7 h-7 rounded-lg font-mono text-xs font-bold inline-flex items-center justify-center shrink-0 ${
                          isCorrect
                            ? "bg-[#1E7A56]/12 text-[#1E7A56]"
                            : "bg-[#FDF2E3] text-[#9E6B24]"
                        }`}
                      >
                        Q{idx + 1}
                      </span>
                      <p className="font-display font-bold text-base sm:text-[1.05rem] text-[#4C2C17] leading-snug">
                        {pick(q.prompt)}
                      </p>
                    </div>

                    {isCorrect ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#E7F5EE] text-[#1E7A56] px-2.5 py-0.5 text-xs font-bold shrink-0">
                        <CheckCircle2 size={13} />
                        {language === "fil" ? "Tama" : "Correct"}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#FDF2E3] text-[#9E6B24] px-2.5 py-0.5 text-xs font-bold shrink-0">
                        <AlertCircle size={13} />
                        {language === "fil" ? "Balikan" : "Review"}
                      </span>
                    )}
                  </div>

                  {isCorrect ? (
                    <div className="rounded-xl px-4 py-3 bg-[#E7F5EE]/75 border border-[#1E7A56]/25 flex items-center justify-between gap-2">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-[#1E7A56]">
                          {t.quiz.yourAnswer}
                        </p>
                        <p className="text-sm font-bold text-[#2A160B] mt-0.5">
                          {chosenText}
                        </p>
                      </div>
                      <CheckCircle2 size={18} className="text-[#1E7A56] shrink-0" />
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                      <div className="rounded-xl p-3.5 bg-[#FDF2E3]/80 border border-[#D49B42]/35">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-[#9E6B24]">
                          {t.quiz.yourAnswer}
                        </p>
                        <p className="font-semibold text-[#4C2C17] mt-0.5">
                          {chosenText}
                        </p>
                      </div>

                      <div className="rounded-xl p-3.5 bg-[#016180]/8 border border-[#016180]/25">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-[#016180]">
                          {t.quiz.correctAnswer}
                        </p>
                        <p className="font-bold text-[#2A160B] mt-0.5">
                          {correctText}
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="rounded-xl bg-[#FDF9F6] border border-[#4C2C17]/8 px-4 py-3 flex items-start gap-2.5">
                    <Lightbulb
                      size={16}
                      className="text-[#8C5C47] shrink-0 mt-0.5"
                    />
                    <p className="text-xs sm:text-sm text-[#3B2112]/85 leading-relaxed">
                      <strong className="text-[#8C5C47]">
                        {t.quiz.explanation}:{" "}
                      </strong>
                      {pick(q.explanation)}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 4. Dedicated "What's Next?" Journey Footer */}
      <section
        className="relative overflow-hidden rounded-3xl p-6 sm:p-7 text-[#F8EDE5] shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-5"
        style={{
          background:
            "linear-gradient(125deg, #2A160B 0%, #3F2313 55%, #4C2C17 100%)",
        }}
      >
        <div className="space-y-1.5 min-w-0">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#E3B261]">
            <BookOpen size={13} />
            <span>
              {nextLesson
                ? language === "fil"
                  ? "Susunod na Kabanata"
                  : "Up Next in Your Journey"
                : language === "fil"
                  ? "Kumpleto ang Paglalakbay"
                  : "Journey Complete"}
            </span>
          </span>
          <h3 className="font-display text-2xl font-bold text-[#FBF4EE]">
            {nextLesson
              ? pick(nextLesson.title)
              : language === "fil"
                ? "Tingnan ang Lahat ng Achievements"
                : "View All Earned Awards"}
          </h3>
          {nextLesson && (
            <p className="text-xs sm:text-sm text-[#F8EDE5]/75">
              {pick(nextLesson.subtitle)}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Link
            to="/student/learning"
            className="inline-flex items-center justify-center rounded-full border border-[#F8EDE5]/25 bg-white/8 hover:bg-white/15 px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#F8EDE5] transition"
          >
            {language === "fil" ? "Lahat ng Aralin" : "All Lessons"}
          </Link>

          <Link
            to={nextLesson ? `/student/learning/${nextLesson.slug}` : "/student/awards"}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#016180] hover:bg-[#4A8CB0] text-[#FBF4EE] px-6 py-2.5 text-xs sm:text-sm font-bold shadow-lg transition"
          >
            <span>
              {nextLesson
                ? language === "fil"
                  ? "Magpatuloy"
                  : "Continue Chapter"
                : t.student.viewAllAwards}
            </span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Celebratory Unlock Overlay — dismisses with "Thanks!" to reveal results */}
      <UnlockCelebrationModal
        open={showCelebration}
        onClose={() => setShowCelebration(false)}
        completedTitle={pick(lesson.title)}
        achievements={highlightedAwards}
        unlockedLesson={nextLesson}
        scoreSummary={{
          score: attempt.score,
          total: attempt.totalQuestions,
          percentage: attempt.percentage,
        }}
        dismissLabel={language === "fil" ? "Salamat!" : "Thanks!"}
        onViewAwards={() => {
          setShowCelebration(false);
          navigate("/student/awards");
        }}
      />
    </div>
  );
}

export default QuizResultsView;
