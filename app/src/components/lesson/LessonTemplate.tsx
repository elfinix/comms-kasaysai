import { useState } from "react";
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
  Lightbulb,
  MapPin,
  Target,
  Trophy,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useData } from "../../context/DataContext";
import { useLanguage } from "../../context/LanguageContext";
import type { LessonContent, QuizLessonSlug } from "../../services/types";
import KaiReflectionBox from "./KaiReflectionBox";
import PanoramaViewer from "./PanoramaViewer";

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
  const { getStudentProgress, completeIntroduction } = useData();
  const { pick, t, language } = useLanguage();
  const navigate = useNavigate();
  const [introJustCompleted, setIntroJustCompleted] = useState(false);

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
  };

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
        className="rounded-3xl p-6 sm:p-8 text-[#F8EDE5] shadow-xl relative overflow-hidden"
        style={{ background: getHeroGradient(lesson.slug) }}
      >
        <div className="flex flex-wrap items-start justify-between gap-3 text-xs font-semibold mb-3.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-white/15 px-3 py-1 font-mono">
              {lesson.order === 0 ? "00 · Intro" : `0${lesson.order} · Chapter`}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1">
              <Clock size={12} />
              {lesson.estimatedMinutes} min
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1">
              <MapPin size={12} />
              {pick(lesson.region)}
            </span>
          </div>

          {isCompleted && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1E7A56] px-3.5 py-1 font-bold text-[#FBF4EE] shadow-xs shrink-0">
              <CheckCircle2 size={13} />
              {t.common.completed}
            </span>
          )}
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-bold leading-tight text-[#FBF4EE]">
          {pick(lesson.title)}
        </h1>
        <p className="mt-2 text-sm sm:text-base text-[#F8EDE5]/90 max-w-3xl">
          {pick(lesson.subtitle)}
        </p>
        <div className="mt-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-black/20 border border-white/15 px-3 py-1 text-xs font-mono font-semibold text-[#E3B261]">
            <Calendar size={12} className="shrink-0" />
            <span>{pick(lesson.era)}</span>
          </span>
        </div>
      </header>

      {/* 1. Introduction */}
      <section className="ks-card rounded-2xl p-5 sm:p-6 space-y-2.5">
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#016180]">
          <Compass size={16} />
          <span>
            {lesson.slug === "introduction"
              ? language === "fil"
                ? "Paunang Salita"
                : "Preface"
              : t.student.introduction}
          </span>
        </div>
        <p className="text-sm sm:text-base text-[#4C2C17]/90 leading-relaxed">
          {pick(lesson.introduction)}
        </p>
      </section>

      {/* 2. Objectives (omitted for Introduction lesson) */}
      {lesson.objectives && lesson.objectives.length > 0 && (
        <section className="ks-card-warm rounded-2xl p-5 sm:p-6 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8C5C47]">
            <Target size={16} />
            <span>{t.student.objectives}</span>
          </div>
          <ul className="space-y-2">
            {lesson.objectives.map((obj, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm text-[#4C2C17]"
              >
                <span className="w-5 h-5 rounded-full bg-[#8C5C47] text-[#F8EDE5] text-[11px] font-bold inline-flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span className="leading-relaxed">{pick(obj)}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* 3. Main Contents + 360 Panoramas */}
      <section className="space-y-5">
        <h2 className="font-display text-2xl font-bold text-[#4C2C17]">
          {t.student.mainContent}
        </h2>

        {lesson.sections.map((sec) => (
          <article key={sec.id} className="ks-card rounded-2xl p-5 sm:p-6 space-y-3">
            <h3 className="font-display text-xl font-bold text-[#016180]">
              {pick(sec.heading)}
            </h3>
            <div className="space-y-3 text-sm sm:text-base text-[#4C2C17]/90 leading-relaxed">
              {sec.paragraphs.map((para, pIdx) => (
                <p key={pIdx}>{pick(para)}</p>
              ))}
            </div>
            {sec.keyTakeaway && (
              <div className="rounded-xl bg-[#016180]/8 border-l-4 border-[#016180] p-3.5 flex items-start gap-2.5">
                <Lightbulb size={18} className="text-[#8C5C47] shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm font-semibold text-[#4C2C17]">
                  {pick(sec.keyTakeaway)}
                </p>
              </div>
            )}
          </article>
        ))}

        {/* 360° Panoramic Scenes */}
        <div className="space-y-4">
          <h3 className="font-display text-xl font-bold text-[#4C2C17]">
            {t.student.panoramas}
          </h3>
          {lesson.panoramas.map((pano) => (
            <PanoramaViewer key={pano.id} panorama={pano} />
          ))}
        </div>
      </section>

      {/* 4. References (omitted for Introduction) */}
      {lesson.references && lesson.references.length > 0 && (
        <section className="ks-card rounded-2xl p-5 sm:p-6 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#4C2C17]/75">
            <FileText size={16} />
            <span>{t.student.references}</span>
          </div>
          <ul className="space-y-1.5 text-xs sm:text-sm text-[#4C2C17]/80 list-disc list-inside">
            {lesson.references.map((ref, idx) => (
              <li key={idx}>{ref}</li>
            ))}
          </ul>
        </section>
      )}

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
                      : "Complete A Civil Introduction"}
                </h3>
                {introJustCompleted && (
                  <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F8EDE5] bg-[#1E7A56] px-3 py-1 rounded-full">
                    <Award size={14} />
                    {language === "fil"
                      ? "Parangal Nabuksan: Unang Hakbang!"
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
    </div>
  );
}

export default LessonTemplate;
