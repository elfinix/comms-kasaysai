import { LayoutGrid, List } from "lucide-react";
import { useLanguage } from "../../../context/LanguageContext";
import { usePreferences } from "../../../context/PreferencesContext";
import { LESSONS_LIST } from "../../../services/lessonsData";
import LessonCard from "../../../components/lesson/LessonCard";
import { instructorLessonsStyles } from "./Lessons.styles";

function Lessons() {
  const { t } = useLanguage();
  const { defaultLayout, setDefaultLayout } = usePreferences();

  return (
    <div className="space-y-6 ks-fade-in">
      <div className={instructorLessonsStyles.headerRow}>
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#8C5C47]">
            Read-Only Presentation Mode
          </span>
          <h1 className="font-display text-3xl font-bold text-[#4C2C17] mt-1">
            {t.instructor.lessonsTitle}
          </h1>
          <p className="text-sm text-[#4C2C17]/75 mt-1">
            {t.instructor.lessonsSubtitle}
          </p>
        </div>

        <div className={instructorLessonsStyles.toggleGroup}>
          <button
            type="button"
            onClick={() => setDefaultLayout("card")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
              defaultLayout === "card"
                ? "bg-[#016180] text-[#F8EDE5]"
                : "text-[#4C2C17]/70"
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
                : "text-[#4C2C17]/70"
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
            ? instructorLessonsStyles.gridCard
            : instructorLessonsStyles.gridRows
        }
      >
        {LESSONS_LIST.map((lesson) => (
          <LessonCard
            key={`${lesson.slug}-${defaultLayout}`}
            lesson={lesson}
            href={`/instructor/lessons/${lesson.slug}`}
            layout={defaultLayout}
            unlocked
            completed={false}
            presentationMode
          />
        ))}
      </div>
    </div>
  );
}

export default Lessons;
