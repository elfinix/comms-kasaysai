import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Compass,
  FileText,
  MapPin,
  Trophy,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useData } from "../../context/DataContext";
import { useLanguage } from "../../context/LanguageContext";
import { ACHIEVEMENTS } from "../../services/achievementEngine";
import { LESSONS_BY_SLUG } from "../../services/lessonsData";
import type { LessonContent, QuizLessonSlug } from "../../services/types";
import CivilizationScenery from "../../pages/student/dashboard/components/CivilizationScenery";
import ChapterLessonContent from "./ChapterLessonContent";
import ChinaLessonContent from "./ChinaLessonContent";
import EgyptLessonContent from "./EgyptLessonContent";
import IndusLessonContent from "./IndusLessonContent";
import IntroLessonContent from "./IntroLessonContent";
import KaiReflectionBox from "./KaiReflectionBox";
import UnlockCelebrationModal from "./UnlockCelebrationModal";

interface LessonTemplateProps {
  lesson: LessonContent;
  mode: "student" | "instructor";
}

function getHeroGradient(slug: LessonContent["slug"]): string {
  switch (slug) {
    case "introduction":
      return "linear-gradient(125deg, #0E5870 0%, #016180 55%, #01455C 100%)";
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

function LessonTemplate({ lesson, mode }: LessonTemplateProps) {
  const { studentUser } = useAuth();
  const { getStudentProgress, markLessonOpened, completeIntroduction } = useData();
  const { pick, t, language } = useLanguage();
  const navigate = useNavigate();
  const [introJustCompleted, setIntroJustCompleted] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);

  useEffect(() => {
    if (mode === "student" && studentUser) {
      markLessonOpened(studentUser.lrn, lesson.slug);
    }
  }, [mode, studentUser, lesson.slug, markLessonOpened]);

  const progress =
    mode === "student" && studentUser
      ? getStudentProgress(studentUser.lrn)
      : null;

  const isCompleted = progress?.completedLessons.includes(lesson.slug) ?? false;
  const quizAttempt =
    lesson.hasQuiz && progress
      ? progress.quizAttempts[lesson.slug as QuizLessonSlug]
      : undefined;

  const backHref =
    mode === "instructor" ? "/instructor/lessons" : "/student/learning";

  const handleCompleteIntro = async () => {
    if (!studentUser) return;
    await completeIntroduction(studentUser.lrn);
    setIntroJustCompleted(true);
    setShowCelebration(true);
  };

  const introAchievement = ACHIEVEMENTS.find((a) => a.id === "complete-intro");
  const nextUnlockedLesson =
    lesson.slug === "introduction" ? LESSONS_BY_SLUG.mesopotamia : undefined;

  return (
    <div className="space-y-7 ks-fade-in">
      {/* Top Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to={backHref}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#016180] hover:underline"
        >
          <ArrowLeft size={15} />
          <span>
            {mode === "instructor" ? t.instructor.lessonsTitle : t.student.learningTitle}
          </span>
        </Link>

        {mode === "instructor" && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#4C2C17] text-[#F8EDE5] px-3 py-1 text-xs font-bold">
            <BookOpen size={13} />
            {language === "fil" ? "Presentation Mode (Read-Only)" : "Presentation Mode (Read-Only)"}
          </span>
        )}
      </div>

      {/* Hero Banner */}
      <header
        className="rounded-3xl p-5 sm:p-8 text-[#F8EDE5] shadow-xl relative overflow-hidden"
        style={{ background: getHeroGradient(lesson.slug) }}
      >
        <CivilizationScenery slug={lesson.slug} />

        {/* Top row: chapter pill left, completed badge always top-right */}
        <div className="relative z-10 flex items-center justify-between gap-2 text-xs font-semibold mb-3.5">
          <span className="rounded-full bg-white/15 backdrop-blur-xs px-3 py-1 font-mono">
            {lesson.order === 0
              ? "Setting the Context"
              : `0${lesson.order} · Chapter`}
          </span>

          {isCompleted && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1E7A56] px-3 py-1 font-bold text-[#FBF4EE] shadow-xs shrink-0">
              <CheckCircle2 size={13} />
              {t.common.completed}
            </span>
          )}
        </div>

        <h1 className="relative z-10 font-display text-2xl sm:text-4xl font-bold leading-tight text-[#FBF4EE]">
          {pick(lesson.title)}
        </h1>
        <p className="relative z-10 mt-1.5 text-sm sm:text-base text-[#F8EDE5]/90 max-w-3xl">
          {pick(lesson.subtitle)}
        </p>

        {/* Bottom metadata strip: clean wrap on mobile & desktop */}
        <div className="relative z-10 mt-4 flex flex-wrap items-center gap-2 text-xs font-semibold">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-black/25 backdrop-blur-xs border border-white/15 px-3 py-1 font-mono text-[#E3B261]">
            <Calendar size={12} className="shrink-0" />
            <span>{pick(lesson.era)}</span>
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-white/15 backdrop-blur-xs px-3 py-1 text-[#F8EDE5]">
            <MapPin size={12} className="shrink-0" />
            <span>{pick(lesson.region)}</span>
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-white/15 backdrop-blur-xs px-3 py-1 text-[#F8EDE5]">
            <Clock size={12} className="shrink-0" />
            <span>{lesson.estimatedMinutes} min</span>
          </span>
        </div>
      </header>

      {/* Dedicated immersive layout per lesson */}
      {lesson.slug === "introduction" ? (
        <IntroLessonContent lesson={lesson} />
      ) : lesson.slug === "indus-valley" ? (
        <IndusLessonContent lesson={lesson} />
      ) : lesson.slug === "ancient-china" ? (
        <ChinaLessonContent lesson={lesson} />
      ) : lesson.slug === "ancient-egypt" ? (
        <EgyptLessonContent lesson={lesson} />
      ) : (
        <ChapterLessonContent lesson={lesson} />
      )}

      {/* 4. References (APA 7th edition — shown on every lesson) */}
      <section className="ks-card rounded-2xl p-5 sm:p-6 space-y-3">
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#4C2C17]/75">
          <FileText size={16} />
          <span>{language === "fil" ? "Mga Sanggunian" : "References"}</span>
        </div>
        <div className="space-y-2.5 text-xs sm:text-sm text-[#4C2C17]/85 leading-relaxed">
          <p className="pl-7 -indent-7">
            Department of Education. (2024–2025).{" "}
            <em>
              Modelong banghay-aralin sa Araling Panlipunan 8, Kuwarter 1,
              Aralin 2 (Linggo 2): Pilot implementation of the MATATAG K to 10
              Curriculum
            </em>
            . Philippine Normal University, Research Institute for Teacher
            Quality, and SiMERR National Research Centre.
          </p>
          <p className="pl-7 -indent-7">
            Department of Education. (n.d.).{" "}
            <em>
              Araling Panlipunan 8: Unang Markahan, Modyul 4. Heograpiya sa
              pagbuo at pag-unlad ng mga sinaunang kabihasnan sa daigdig
            </em>
            .
          </p>
          <p className="pl-7 -indent-7">
            Gozon, M. A. (2026).{" "}
            <em>AP8 Term 1 Week 2: Trimester Daily Lesson Log</em> [Local lesson
            plan, Lolomboy National High School].
          </p>
        </div>
      </section>

      {/* 5 & 6. Student-only KAI Reflection & Quiz / Completion Banner */}
      {mode === "student" && (
        <>
          <KaiReflectionBox lesson={lesson} />

          {lesson.hasQuiz ? (
            <section className="rounded-3xl bg-[#4C2C17] text-[#F8EDE5] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5 shadow-xl">
              <div className="space-y-1.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#F8EDE5]/80">
                  <Trophy size={14} className="text-[#E3B261]" />
                  {quizAttempt ? t.common.completed : "Chapter Assessment"}
                </span>
                <h3 className="font-display text-2xl font-bold">
                  {quizAttempt ? t.student.quizCompletedBanner : t.student.readyForQuiz}
                </h3>
                <p className="text-xs sm:text-sm text-[#F8EDE5]/80 max-w-xl">
                  {quizAttempt
                    ? language === "fil"
                      ? `Nakakuha ka ng ${quizAttempt.score}/${quizAttempt.totalQuestions} (${quizAttempt.percentage}%). Walang retake — tingnan ang buong detalye ng iyong mga sagot.`
                      : `You scored ${quizAttempt.score}/${quizAttempt.totalQuestions} (${quizAttempt.percentage}%). Retakes are disabled — click to inspect your full results breakdown.`
                    : t.student.readyForQuizDesc}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  navigate(
                    quizAttempt
                      ? `/student/learning/${lesson.slug}/quiz/results`
                      : `/student/learning/${lesson.slug}/quiz`
                  )
                }
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#8C5C47] hover:bg-[#016180] text-[#F8EDE5] font-bold px-6 py-3.5 text-sm shadow-lg transition shrink-0"
              >
                <span>{quizAttempt ? t.student.viewResults : t.student.takeQuiz}</span>
                <ArrowRight size={17} />
              </button>
            </section>
          ) : (
            <section className="rounded-3xl bg-[#016180] text-[#F8EDE5] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5 shadow-xl">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#F8EDE5]/80">
                  <Compass size={14} />
                  <span>
                    {isCompleted
                      ? t.student.introCompletedBadge
                      : language === "fil"
                        ? "Handa na para sa Unang Kabihasnan"
                        : "Ready for Chapter 1"}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold">
                  {isCompleted
                    ? language === "fil"
                      ? "Bukas na ang Marvels in Mesopotamia!"
                      : "Marvels in Mesopotamia is Now Unlocked!"
                    : language === "fil"
                      ? "Tapusin ang Panimula"
                      : "Complete the Introduction"}
                </h3>
                {introJustCompleted && (
                  <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F8EDE5] bg-[#1E7A56] px-3 py-1 rounded-full">
                    <Award size={14} />
                    {language === "fil"
                      ? "Achievement Nabuksan: Unang Hakbang!"
                      : "Achievement Unlocked: First Footstep!"}
                  </p>
                )}
              </div>

              {isCompleted ? (
                <button
                  type="button"
                  onClick={() => navigate("/student/learning/mesopotamia")}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F8EDE5] text-[#016180] hover:bg-white font-bold px-6 py-3.5 text-sm shadow-lg transition shrink-0"
                >
                  <span>
                    {language === "fil"
                      ? "Pumunta sa Mesopotamia"
                      : "Proceed to Mesopotamia"}
                  </span>
                  <ArrowRight size={17} />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleCompleteIntro}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#8C5C47] hover:bg-[#4C2C17] text-[#F8EDE5] font-bold px-6 py-3.5 text-sm shadow-lg transition shrink-0"
                >
                  <CheckCircle2 size={18} />
                  <span>{t.student.completeIntroBtn}</span>
                </button>
              )}
            </section>
          )}
        </>
      )}

      {/* Celebratory Unlock Overlay (Achievement + Next Lesson Card) */}
      <UnlockCelebrationModal
        open={showCelebration}
        onClose={() => setShowCelebration(false)}
        completedTitle={pick(lesson.title)}
        achievement={introAchievement}
        unlockedLesson={nextUnlockedLesson}
        onViewAwards={() => {
          setShowCelebration(false);
          navigate("/student/awards");
        }}
        onProceed={() => {
          setShowCelebration(false);
          if (nextUnlockedLesson) {
            navigate(`/student/learning/${nextUnlockedLesson.slug}`);
          }
        }}
      />
    </div>
  );
}

export default LessonTemplate;
