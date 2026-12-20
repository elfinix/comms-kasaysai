import { useRef } from "react";
import { LayoutGrid, List } from "lucide-react";
import { useAuth } from "../../../context/AuthContext";
import { useData } from "../../../context/DataContext";
import { useLanguage } from "../../../context/LanguageContext";
import { usePreferences } from "../../../context/PreferencesContext";
import { useAnimeEntrance } from "../../../hooks/useAnimeEntrance";
import { isLessonUnlocked } from "../../../services/achievementEngine";
import { LESSONS_LIST } from "../../../services/lessonsData";
import type { QuizLessonSlug } from "../../../services/types";
import LessonCard from "../../../components/lesson/LessonCard";
import { learningStyles } from "./Learning.styles";

function Learning() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { studentUser } = useAuth();
  const { getStudentProgress } = useData();
  const { t, language } = useLanguage();
  const { defaultLayout, setDefaultLayout } = usePreferences();

  useAnimeEntrance(containerRef, "[data-anime]", [language, defaultLayout]);

  if (!studentUser) return null;

  const progress = getStudentProgress(studentUser.lrn);

  return (
    <div ref={containerRef} className="space-y-6">
      <div className={learningStyles.headerRow}>
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#8C5C47]">
            Grade 8 Araling Panlipunan
          </span>
          <h1 className="font-display text-3xl font-bold text-[#4C2C17] mt-1">
            {t.student.learningTitle}
          </h1>
          <p className="text-sm text-[#4C2C17]/75 mt-1">
            {t.student.learningSubtitle}
          </p>
        </div>

        <div className={learningStyles.toggleGroup}>
          <button
            type="button"
            onClick={() => setDefaultLayout("card")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
              defaultLayout === "card"
                ? "bg-[#016180] text-[#F8EDE5]"
                : "text-[#4C2C17]/70 hover:text-[#016180]"
            }`}
          >
            <LayoutGrid size={14} />
            <span>Card</span>
          </button>
          <button
            type="button"
            onClick={() => setDefaultLayout("rows")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
              defaultLayout === "rows"
                ? "bg-[#016180] text-[#F8EDE5]"
                : "text-[#4C2C17]/70 hover:text-[#016180]"
            }`}
          >
            <List size={14} />
            <span>Rows</span>
          </button>
        </div>
      </div>

      <div
        className={
          defaultLayout === "card"
            ? learningStyles.gridCard
            : learningStyles.gridRows
        }
      >
        {LESSONS_LIST.map((lesson) => {
          const unlocked = isLessonUnlocked(lesson.slug, progress.completedLessons);
          const completed = progress.completedLessons.includes(lesson.slug);
          const quizPct = lesson.hasQuiz
            ? progress.quizAttempts[lesson.slug as QuizLessonSlug]?.percentage
            : undefined;

          return (
            <div key={`${lesson.slug}-${defaultLayout}`} data-anime>
              <LessonCard
                lesson={lesson}
                href={`/student/learning/${lesson.slug}`}
                layout={defaultLayout}
                unlocked={unlocked}
                completed={completed}
                quizPercentage={quizPct}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Learning;
