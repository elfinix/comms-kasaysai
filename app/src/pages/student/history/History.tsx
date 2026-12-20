import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpenCheck,
  Bot,
  CheckCircle2,
  Clock,
  Trophy,
} from "lucide-react";
import { useAuth } from "../../../context/AuthContext";
import { useData } from "../../../context/DataContext";
import { useLanguage } from "../../../context/LanguageContext";
import { LESSON_ORDER, QUIZ_LESSONS } from "../../../services/achievementEngine";
import { LESSONS_BY_SLUG } from "../../../services/lessonsData";
import type { QuizLessonSlug } from "../../../services/types";
import StatCard from "../../../components/common/StatCard";
import { historyStyles } from "./History.styles";

function History() {
  const { studentUser } = useAuth();
  const { getStudentProgress } = useData();
  const { t, pick, language } = useLanguage();

  if (!studentUser) return null;

  const progress = getStudentProgress(studentUser.lrn);
  const completedLessons = LESSON_ORDER.filter((slug) =>
    progress.completedLessons.includes(slug)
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

  return (
    <div className="space-y-6 ks-fade-in">
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-[#8C5C47]">
          {language === "fil" ? "Tala ng Pagkatuto" : "Learning Activity Log"}
        </span>
        <h1 className="font-display text-3xl font-bold text-[#4C2C17] mt-1">
          {t.student.historyTitle}
        </h1>
      </div>

      <section className={historyStyles.kpiGrid}>
        <StatCard
          label={t.student.lessonsCompleted}
          value={`${completedLessons.length} / ${LESSON_ORDER.length}`}
          icon={<BookOpenCheck size={22} />}
          accent="teal"
        />
        <StatCard
          label={t.student.quizAverage}
          value={attempts.length > 0 ? `${avgScore}%` : "—"}
          sublabel={
            attempts.length > 0
              ? `${language === "fil" ? "Pinakamataas" : "Best"}: ${bestScore}%`
              : undefined
          }
          icon={<Trophy size={22} />}
          accent="terracotta"
        />
        <StatCard
          label={language === "fil" ? "Oras sa Pagsusulit" : "Total Quiz Time"}
          value={`${Math.floor(totalQuizSeconds / 60)}m ${totalQuizSeconds % 60}s`}
          icon={<Clock size={22} />}
          accent="steel"
        />
        <StatCard
          label={t.student.reflectionsDone}
          value={Object.keys(progress.reflections).length}
          icon={<Bot size={22} />}
          accent="espresso"
        />
      </section>

      <section className={historyStyles.listCard}>
        <h2 className="font-display text-xl font-bold text-[#4C2C17]">
          {language === "fil" ? "Mga Natapos na Aralin" : "Completed Lessons"}
        </h2>

        {completedLessons.length === 0 ? (
          <div className={historyStyles.emptyBox}>
            <p className="text-sm font-semibold text-[#4C2C17]">
              {language === "fil"
                ? "Wala ka pang natatapos na aralin. Simulan ang A Civil Introduction ngayon!"
                : "You have not completed any lessons yet. Begin with A Civil Introduction!"}
            </p>
            <Link
              to="/student/learning/introduction"
              className="inline-flex items-center gap-2 rounded-xl bg-[#016180] text-[#F8EDE5] px-4 py-2 text-xs font-bold hover:bg-[#4A8CB0] transition"
            >
              <span>{t.student.startJourney}</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {completedLessons.map((slug) => {
              const lesson = LESSONS_BY_SLUG[slug];
              const attempt =
                slug === "introduction"
                  ? undefined
                  : progress.quizAttempts[slug as QuizLessonSlug];
              const reflection = progress.reflections[slug];

              return (
                <div key={slug} className={historyStyles.lessonRow}>
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#E7F5EE] text-[#1E7A56] flex items-center justify-center shrink-0">
                      <CheckCircle2 size={20} />
                    </div>
                    <div>
                      <h3 className="font-display text-base sm:text-lg font-bold text-[#4C2C17]">
                        {pick(lesson.title)}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#4C2C17]/70 mt-1">
                        {attempt ? (
                          <span className="font-mono font-bold text-[#016180]">
                            Quiz: {attempt.score}/{attempt.totalQuestions} (
                            {attempt.percentage}%)
                          </span>
                        ) : (
                          <span className="font-semibold text-[#8C5C47]">
                            {language === "fil" ? "Walang Pagsusulit" : "No Quiz"}
                          </span>
                        )}
                        <span>·</span>
                        <span>
                          KAI:{" "}
                          {reflection
                            ? language === "fil"
                              ? "Naipasa"
                              : "Submitted"
                            : "—"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                    <Link
                      to={`/student/learning/${slug}`}
                      className="rounded-xl border border-[#4C2C17]/20 bg-white px-3.5 py-2 text-xs font-bold text-[#4C2C17] hover:border-[#016180] transition"
                    >
                      {language === "fil" ? "Balikan" : "Review"}
                    </Link>
                    {attempt && (
                      <Link
                        to={`/student/learning/${slug}/quiz/results`}
                        className="inline-flex items-center gap-1 rounded-xl bg-[#016180] text-[#F8EDE5] px-3.5 py-2 text-xs font-bold hover:bg-[#4A8CB0] transition"
                      >
                        <span>{t.student.viewResults}</span>
                        <ArrowRight size={14} />
                      </Link>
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
