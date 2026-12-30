import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpenCheck,
  Bot,
  Calendar,
  ChevronDown,
  Clock,
  Feather,
  Trophy,
} from "lucide-react";
import { useAuth } from "../../../context/AuthContext";
import { useData } from "../../../context/DataContext";
import { useLanguage } from "../../../context/LanguageContext";
import { usePreferences } from "../../../context/PreferencesContext";
import { LESSON_ORDER, QUIZ_LESSONS } from "../../../services/achievementEngine";
import { LESSONS_BY_SLUG } from "../../../services/lessonsData";
import type { LessonSlug, QuizLessonSlug } from "../../../services/types";
import MarkdownText from "../../../components/common/MarkdownText";
import StatCard from "../../../components/common/StatCard";
import { historyStyles } from "./History.styles";

function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}m ${s}s`;
}

function History() {
  const { studentUser } = useAuth();
  const { getStudentProgress } = useData();
  const { t, pick, language } = useLanguage();
  const { effectiveMobileView } = usePreferences();
  const [expandedSlug, setExpandedSlug] = useState<LessonSlug | null>(null);

  if (!studentUser) return null;

  const progress = getStudentProgress(studentUser.lrn);
  const completedLessons = LESSON_ORDER.filter((slug) =>
    progress.completedLessons.includes(slug)
  );
  const completionPct = Math.round(
    (completedLessons.length / LESSON_ORDER.length) * 100
  );
  const attempts = QUIZ_LESSONS.map((slug) => progress.quizAttempts[slug]).filter(
    (a): a is NonNullable<typeof a> => Boolean(a)
  );
  const avgScore =
    attempts.length > 0
      ? Math.round(
          attempts.reduce((sum, a) => sum + a.percentage, 0) / attempts.length
        )
      : 0;
  const bestScore =
    attempts.length > 0 ? Math.max(...attempts.map((a) => a.percentage)) : 0;
  const totalQuizSeconds = attempts.reduce((s, a) => s + a.durationSeconds, 0);
  const reflectionCount = Object.keys(progress.reflections).length;

  return (
    <div className="space-y-6 ks-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#8C5C47]">
            {language === "fil" ? "Tala ng Pagkatuto" : "Learning Activity Log"}
          </span>
          <h1 className="font-display text-3xl font-bold text-[#4C2C17] mt-1">
            {t.student.historyTitle}
          </h1>
        </div>

        <div className="inline-flex items-center gap-2.5 self-start sm:self-auto rounded-full bg-white border border-[#4C2C17]/12 px-4 py-2 text-xs font-semibold text-[#4C2C17]">
          <span className="w-2 h-2 rounded-full bg-[#016180]" />
          <span>
            {completionPct}%{" "}
            {language === "fil" ? "ng kurikulum" : "curriculum complete"}
          </span>
        </div>
      </div>

      <section className={historyStyles.kpiGrid}>
        <StatCard
          label={t.student.lessonsCompleted}
          value={`${completedLessons.length} / ${LESSON_ORDER.length}`}
          sublabel={
            language === "fil"
              ? `${LESSON_ORDER.length - completedLessons.length} ang natitira`
              : `${LESSON_ORDER.length - completedLessons.length} remaining`
          }
          icon={<BookOpenCheck size={20} />}
          accent="teal"
        />
        <StatCard
          label={t.student.quizAverage}
          value={attempts.length > 0 ? `${avgScore}%` : "—"}
          sublabel={
            attempts.length > 0
              ? `${language === "fil" ? "Pinakamataas" : "Best"}: ${bestScore}%`
              : language === "fil"
                ? "Wala pang pagsusulit"
                : "No quizzes taken yet"
          }
          icon={<Trophy size={20} />}
          accent="terracotta"
        />
        <StatCard
          label={language === "fil" ? "Oras sa Pagsusulit" : "Total Quiz Time"}
          value={formatDuration(totalQuizSeconds)}
          sublabel={
            attempts.length > 0
              ? `${attempts.length} / ${QUIZ_LESSONS.length} ${
                  language === "fil" ? "pagsusulit" : "quizzes logged"
                }`
              : language === "fil"
                ? "Walang naitalang oras"
                : "No time logged yet"
          }
          icon={<Clock size={20} />}
          accent="steel"
        />
        <StatCard
          label={t.student.reflectionsDone}
          value={reflectionCount}
          sublabel={
            language === "fil"
              ? `${reflectionCount} / ${LESSON_ORDER.length} kabanata`
              : `${reflectionCount} / ${LESSON_ORDER.length} chapters reflected`
          }
          icon={<Bot size={20} />}
          accent="espresso"
        />
      </section>

      <section className={historyStyles.listCard}>
        <div className="flex flex-wrap items-center justify-between gap-2 pb-1 border-b border-[#4C2C17]/10">
          <h2 className="font-display text-xl font-bold text-[#4C2C17]">
            {language === "fil" ? "Mga Natapos na Aralin" : "Completed Lessons"}
          </h2>
          <span className="text-xs font-mono font-semibold text-[#8C5C47]">
            {completedLessons.length} / {LESSON_ORDER.length}
          </span>
        </div>

        {completedLessons.length === 0 ? (
          <div className={historyStyles.emptyBox}>
            <BookOpenCheck size={30} className="mx-auto text-[#8C5C47]" />
            <p className="text-sm font-semibold text-[#4C2C17] max-w-md mx-auto">
              {language === "fil"
                ? "Wala ka pang natatapos na aralin. Simulan ang 'A Civil Introduction' na modyul ngayon!"
                : "You have not completed any lessons yet. Begin learning to start your timeline!"}
            </p>
            <Link
              to="/student/learning/introduction"
              className="inline-flex items-center gap-2 rounded-full bg-[#016180] text-[#F8EDE5] px-5 py-2.5 text-xs font-bold hover:bg-[#0E7A9C] transition"
            >
              <span>{t.student.startJourney}</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        ) : (
          <div className="relative space-y-4">
            {completedLessons.length > 1 && (
              <div
                aria-hidden="true"
                className="hidden sm:block absolute left-[22px] top-6 bottom-6 w-[2px] bg-[#4C2C17]/12 rounded-full"
              />
            )}

            {completedLessons.map((slug) => {
              const lesson = LESSONS_BY_SLUG[slug];
              const attempt =
                slug === "introduction"
                  ? undefined
                  : progress.quizAttempts[slug as QuizLessonSlug];
              const reflection = progress.reflections[slug];
              const isExpanded = expandedSlug === slug;
              const dateLabel = attempt?.completedAt ?? reflection?.submittedAt;

              return (
                <div key={slug} className="relative flex gap-4 items-stretch">
                  {/* Numbered civilization node on desktop */}
                  <div
                    className="hidden sm:flex relative z-10 w-11 h-11 mt-4 rounded-xl font-display text-sm font-bold text-[#FBF4EE] items-center justify-center shrink-0 ring-4 ring-white shadow-xs"
                    style={{ backgroundColor: lesson.accentColor }}
                  >
                    {lesson.order === 0 ? "00" : `0${lesson.order}`}
                  </div>

                  <div className={`${historyStyles.lessonRow} flex-1 min-w-0`}>
                    {/* Main card content */}
                    <div className="flex-1 min-w-0 p-4 sm:p-5">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="min-w-0 space-y-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className="sm:hidden inline-flex items-center justify-center w-7 h-7 rounded-lg font-display text-xs font-bold text-[#FBF4EE]"
                              style={{ backgroundColor: lesson.accentColor }}
                            >
                              {lesson.order === 0 ? "00" : `0${lesson.order}`}
                            </span>
                            <h3 className="font-display text-lg font-bold text-[#4C2C17] leading-tight">
                              {pick(lesson.title)}
                            </h3>
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#4C2C17]/[0.06] px-2.5 py-0.5 text-[11px] font-mono font-semibold text-[#8C5C47]">
                              <Calendar size={11} />
                              {pick(lesson.era)}
                            </span>
                          </div>

                          <div className="flex flex-wrap items-center gap-2 text-xs">
                            {attempt ? (
                              <>
                                {/* Constructive warm ochre score chip; reversed solid gold for perfect 100% */}
                                <span
                                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono font-bold ${
                                    attempt.percentage === 100
                                      ? "border-[#CA8A04] bg-gradient-to-r from-[#FEF08A] via-[#FDE047] to-[#FACC15] text-[#2A160B] shadow-xs"
                                      : "border-[#E3B261]/55 bg-[#FDF2E3] text-[#9E6B24]"
                                  }`}
                                >
                                  <Trophy size={11} />
                                  {attempt.score}/{attempt.totalQuestions} (
                                  {attempt.percentage}%)
                                </span>
                                <span className="inline-flex items-center gap-1 rounded-full bg-white border border-[#4C2C17]/12 px-2.5 py-0.5 font-mono text-[#4C2C17]/70">
                                  <Clock size={11} />
                                  {formatDuration(attempt.durationSeconds)}
                                </span>
                              </>
                            ) : (
                              <span className="inline-flex items-center gap-1 rounded-full bg-[#4C2C17]/[0.06] px-2.5 py-0.5 font-semibold text-[#4C2C17]/65">
                                {language === "fil"
                                  ? "Walang Pagsusulit"
                                  : "No Quiz"}
                              </span>
                            )}

                            {reflection ? (
                              <span className="inline-flex items-center gap-1 rounded-full bg-[#016180]/10 text-[#016180] px-2.5 py-0.5 font-semibold">
                                <Bot size={12} />
                                {language === "fil"
                                  ? "May Repleksyon"
                                  : "KAI Reflected"}
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 rounded-full bg-[#4C2C17]/[0.05] text-[#4C2C17]/50 px-2.5 py-0.5 font-medium">
                                <Bot size={12} />
                                {language === "fil"
                                  ? "Walang repleksyon"
                                  : "No reflection"}
                              </span>
                            )}

                            {dateLabel && (
                              <span className="text-[11px] text-[#4C2C17]/50 font-mono">
                                {new Date(dateLabel).toLocaleDateString(
                                  language === "fil" ? "fil-PH" : "en-US",
                                  {
                                    month: "short",
                                    day: "numeric",
                                    year: "numeric",
                                  }
                                )}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0 self-start sm:self-center">
                          {reflection && (
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedSlug(isExpanded ? null : slug)
                              }
                              className="inline-flex items-center gap-1 rounded-full border border-[#8C5C47]/30 bg-white px-3.5 py-2 text-xs font-semibold text-[#8C5C47] hover:border-[#8C5C47] transition-colors"
                            >
                              <span>
                                {language === "fil" ? "Repleksyon" : "Journal"}
                              </span>
                              <ChevronDown
                                size={14}
                                className={`transition-transform duration-200 ${
                                  isExpanded ? "rotate-180" : ""
                                }`}
                              />
                            </button>
                          )}
                          <Link
                            to={`/student/learning/${slug}`}
                            className="rounded-full border border-[#4C2C17]/20 bg-white px-4 py-2 text-xs font-bold text-[#4C2C17] hover:border-[#016180] hover:text-[#016180] transition-colors"
                          >
                            {language === "fil" ? "Balikan" : "Review"}
                          </Link>
                          {attempt && effectiveMobileView && (
                            <Link
                              to={`/student/learning/${slug}/quiz/results`}
                              className="inline-flex items-center gap-1 rounded-full bg-[#016180] hover:bg-[#0E7A9C] text-[#FBF4EE] px-4 py-2 text-xs font-bold transition-colors"
                            >
                              <span>
                                {language === "fil" ? "Resulta" : "Quiz Results"}
                              </span>
                              <ArrowRight size={13} />
                            </Link>
                          )}
                        </div>
                      </div>

                      {/* Collapsible journal drawer with zero extra resting gap */}
                      {reflection && (
                        <div
                          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                            isExpanded
                              ? "grid-rows-[1fr] opacity-100"
                              : "grid-rows-[0fr] opacity-0"
                          }`}
                        >
                          <div className="overflow-hidden">
                            <div className="mt-4 pt-3.5 border-t border-[#4C2C17]/10 grid grid-cols-1 md:grid-cols-2 gap-3">
                              <div className="relative overflow-hidden rounded-xl bg-white border border-[#4C2C17]/10 p-3.5 space-y-1">
                                <Feather
                                  aria-hidden="true"
                                  size={104}
                                  strokeWidth={1.15}
                                  className="pointer-events-none absolute -right-4 -bottom-4 -rotate-12 text-[#8C5C47]/[0.06]"
                                />
                                <p className="relative z-10 text-[10px] font-bold uppercase tracking-wider text-[#8C5C47]">
                                  {language === "fil"
                                    ? "Iyong Repleksyon"
                                    : "Your Reflection"}
                                </p>
                                <p className="relative z-10 text-xs sm:text-[13px] text-[#4C2C17] leading-relaxed">
                                  {reflection.responseText}
                                </p>
                              </div>
                              <div className="relative overflow-hidden rounded-xl bg-[#016180]/[0.05] border border-[#016180]/18 border-l-[3px] border-l-[#016180] p-3.5 space-y-1">
                                <Bot
                                  aria-hidden="true"
                                  size={108}
                                  strokeWidth={1.15}
                                  className="pointer-events-none absolute -right-4 -bottom-4 rotate-6 text-[#016180]/[0.07]"
                                />
                                <p className="relative z-10 text-[10px] font-bold uppercase tracking-wider text-[#016180] inline-flex items-center gap-1">
                                  <Bot size={12} />
                                  {language === "fil"
                                    ? "Puna ni KAI"
                                    : "KAI's Feedback"}
                                </p>
                                <div className="relative z-10">
                                  <MarkdownText
                                    content={reflection.kaiFeedback}
                                    className="!text-xs sm:!text-[13px] !space-y-1.5"
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Right-edge accent strip expanding smoothly to reveal Quiz Results (desktop only) */}
                    {attempt && !effectiveMobileView ? (
                      <Link
                        to={`/student/learning/${slug}/quiz/results`}
                        title={
                          language === "fil"
                            ? "Tingnan ang Resulta ng Pagsusulit"
                            : "View Quiz Results"
                        }
                        className="relative shrink-0 w-[8px] group-hover:w-[138px] focus-visible:w-[138px] bg-[#016180] hover:bg-[#0E7A9C] text-[#FBF4EE] flex items-center justify-center overflow-hidden transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      >
                        <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-bold opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 group-focus-within:opacity-100 group-focus-within:translate-x-0 transition-all duration-300 delay-75 px-3">
                          <span>
                            {language === "fil" ? "Resulta" : "Quiz Results"}
                          </span>
                          <ArrowRight size={14} className="shrink-0" />
                        </span>
                      </Link>
                    ) : (
                      <div
                        aria-hidden="true"
                        className="shrink-0 w-[6px] sm:w-[8px]"
                        style={{
                          backgroundColor: attempt ? "#016180" : lesson.accentColor,
                        }}
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

export default History;
