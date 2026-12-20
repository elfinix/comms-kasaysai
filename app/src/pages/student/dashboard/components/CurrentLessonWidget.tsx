import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "../../../../context/LanguageContext";
import type { LessonContent } from "../../../../services/types";
import { dashboardStyles } from "../Dashboard.styles";

interface CurrentLessonWidgetProps {
  activeLesson: LessonContent | null;
  completionPct: number;
}

function CurrentLessonWidget({
  activeLesson,
  completionPct,
}: CurrentLessonWidgetProps) {
  const { t, pick, language } = useLanguage();

  return (
    <section
      data-anime
      className={dashboardStyles.widgetCard}
      style={{
        background: activeLesson
          ? `linear-gradient(125deg, ${activeLesson.accentColor} 0%, #016180 65%, #4C2C17 100%)`
          : "linear-gradient(125deg, #1E7A56 0%, #016180 65%, #8C5C47 100%)",
      }}
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2.5 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
            {activeLesson
              ? `${t.student.currentLesson} · ${
                  activeLesson.order === 0
                    ? "00 Intro"
                    : `0${activeLesson.order} / 04`
                }`
              : "100% Complete"}
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold">
            {activeLesson ? pick(activeLesson.title) : t.student.allConquered}
          </h2>
          <p className="text-xs sm:text-sm text-[#F8EDE5]/90">
            {activeLesson
              ? `${pick(activeLesson.subtitle)} (${pick(activeLesson.era)})`
              : language === "fil"
                ? "Kahanga-hanga! Natapos mo na ang lahat ng limang kabanata ng KASAYSAI. Balikan ang iyong mga parangal at kasaysayan."
                : "Outstanding work! You have completed all five chapters of KASAYSAI. Explore your earned achievements and history."}
          </p>

          <div className="pt-1 max-w-md">
            <div className="flex justify-between text-[11px] font-mono mb-1">
              <span>
                {language === "fil" ? "Progreso ng Paglalakbay" : "Journey Progress"}
              </span>
              <span>{completionPct}%</span>
            </div>
            <div className="h-2.5 rounded-full bg-black/25 overflow-hidden">
              <div
                className="h-full rounded-full bg-[#F8EDE5] transition-all duration-500"
                style={{ width: `${Math.max(completionPct, 4)}%` }}
              />
            </div>
          </div>
        </div>

        <Link
          to={
            activeLesson
              ? `/student/learning/${activeLesson.slug}`
              : "/student/awards"
          }
          className={dashboardStyles.widgetCta}
        >
          <span>
            {activeLesson
              ? activeLesson.slug === "introduction"
                ? t.student.startJourney
                : t.student.continueLesson
              : t.student.viewAllAwards}
          </span>
          <ArrowRight size={17} />
        </Link>
      </div>
    </section>
  );
}

export default CurrentLessonWidget;
