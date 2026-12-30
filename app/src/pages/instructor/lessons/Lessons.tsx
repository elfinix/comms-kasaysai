import { useState } from "react";
import { ArrowRight, KeyRound, LayoutGrid, List } from "lucide-react";
import { useLanguage } from "../../../context/LanguageContext";
import { usePreferences } from "../../../context/PreferencesContext";
import { LESSONS_LIST } from "../../../services/lessonsData";
import LessonCard from "../../../components/lesson/LessonCard";
import { instructorLessonsStyles } from "./Lessons.styles";
import QuizAnswerKeyModal from "./QuizAnswerKeyModal";

function Lessons() {
  const { t, language } = useLanguage();
  const { defaultLayout, setDefaultLayout } = usePreferences();
  const [answerKeyOpen, setAnswerKeyOpen] = useState(false);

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

        {/* Special Instructor-Only Quiz Answer Key Card */}
        {defaultLayout === "card" ? (
          <button
            key="answer-key-card"
            type="button"
            onClick={() => setAnswerKeyOpen(true)}
            className="group relative overflow-hidden rounded-2xl text-left flex flex-col justify-between border border-[#E3B261]/35 shadow-sm hover:-translate-y-1 hover:shadow-xl hover:shadow-[#2A160B]/20 transition-[transform,box-shadow] duration-300 cursor-pointer min-h-[210px]"
            style={{
              background:
                "linear-gradient(145deg, #2A160B 0%, #4C2C17 58%, #6D481B 100%)",
            }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-10 -right-10 w-36 h-36 rounded-full opacity-20 blur-2xl transition-opacity duration-300 group-hover:opacity-35"
              style={{
                background: "radial-gradient(circle, #E3B261 0%, transparent 70%)",
              }}
            />

            <div className="relative z-10 p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#E3B261]">
                  {language === "fil" ? "Para sa Guro" : "Instructor Only"}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#E3B261]/20 border border-[#E3B261]/40 px-2.5 py-0.5 text-[11px] font-bold text-[#FEF08A]">
                  <KeyRound size={11} />
                  Answer Key
                </span>
              </div>

              <div>
                <h3 className="font-display text-xl font-bold text-[#FBF4EE] leading-snug">
                  {language === "fil"
                    ? "Mga Tamang Sagot sa Pagsusulit"
                    : "Quiz Answer Key"}
                </h3>
                <p className="text-xs text-[#F8EDE5]/78 mt-1 leading-relaxed">
                  {language === "fil"
                    ? "Tingnan ang lahat ng tamang sagot at paliwanag para sa 4 na pagsusulit."
                    : "Quick reference of correct answers and explanations for all 4 chapter quizzes."}
                </p>
              </div>

              <div className="flex items-center justify-between text-[11px] font-mono pt-1">
                <span className="text-[#E3B261] font-semibold">
                  {language === "fil" ? "4 na Pagsusulit" : "4 Chapter Quizzes"}
                </span>
                <span className="text-[#F8EDE5]/70">
                  {language === "fil" ? "20 tanong" : "20 items"}
                </span>
              </div>
            </div>

            <div className="relative z-10 px-5 py-3.5 bg-black/20 border-t border-[#E3B261]/20 flex items-center justify-between text-xs font-bold text-[#FEF08A] group-hover:bg-[#E3B261] group-hover:text-[#2A160B] transition-colors duration-300">
              <span>
                {language === "fil" ? "Buksan ang Answer Key" : "View Answer Key"}
              </span>
              <ArrowRight
                size={15}
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </div>
          </button>
        ) : (
          <button
            key="answer-key-rows"
            type="button"
            onClick={() => setAnswerKeyOpen(true)}
            className="group relative overflow-hidden rounded-2xl p-4 sm:px-5 text-left flex items-center justify-between gap-4 border border-[#E3B261]/35 shadow-sm hover:-translate-y-0.5 hover:shadow-lg transition-[transform,box-shadow] duration-300 cursor-pointer"
            style={{
              background:
                "linear-gradient(125deg, #2A160B 0%, #4C2C17 65%, #6D481B 100%)",
            }}
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <span className="w-10 h-10 rounded-xl bg-[#E3B261]/20 border border-[#E3B261]/40 text-[#FEF08A] inline-flex items-center justify-center shrink-0">
                <KeyRound size={18} />
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-base sm:text-lg font-bold text-[#FBF4EE]">
                    {language === "fil"
                      ? "Mga Tamang Sagot sa Pagsusulit"
                      : "Quiz Answer Key"}
                  </h3>
                  <span className="rounded-full bg-[#E3B261]/20 px-2 py-0.5 text-[10px] font-mono font-bold text-[#FEF08A]">
                    {language === "fil" ? "4 Pagsusulit · 20 aytem" : "4 Quizzes · 20 items"}
                  </span>
                </div>
                <p className="text-xs text-[#F8EDE5]/78 truncate">
                  {language === "fil"
                    ? "Kumpletong Answer Key at paliwanag para sa bawat kabanata."
                    : "Complete instructor reference of correct answers and explanations."}
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#E3B261] text-[#2A160B] px-3.5 py-2 text-xs font-bold shrink-0 group-hover:bg-[#FEF08A] transition-colors">
              <span className="hidden sm:inline">
                {language === "fil" ? "Buksan" : "View"}
              </span>
              <ArrowRight size={14} />
            </span>
          </button>
        )}
      </div>

      <QuizAnswerKeyModal
        open={answerKeyOpen}
        onClose={() => setAnswerKeyOpen(false)}
      />
    </div>
  );
}

export default Lessons;
