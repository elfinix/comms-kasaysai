import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "../../../../context/LanguageContext";
import type { LessonContent } from "../../../../services/types";
import CivilizationScenery, {
  getLessonBannerGradient,
} from "./CivilizationScenery";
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
  const sceneryKey = activeLesson ? activeLesson.slug : "complete";

  return (
    <section
      data-anime
      className={dashboardStyles.widgetCard}
      style={{ background: getLessonBannerGradient(sceneryKey) }}
    >
      <CivilizationScenery slug={sceneryKey} />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -left-16 w-64 h-64 rounded-full opacity-18 blur-3xl"
        style={{
          background: "radial-gradient(circle, #E3B261 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2.5 min-w-0 max-w-2xl flex-1">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F8EDE5]/15 backdrop-blur-xs border border-[#F8EDE5]/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider whitespace-nowrap">
            {activeLesson
              ? `${
                  activeLesson.order === 0
                    ? "00 Intro"
                    : `0${activeLesson.order} / 04`
                } · ${pick(activeLesson.era)}`
              : "100% Complete"}
          </span>

          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#FBF4EE]">
            {activeLesson ? pick(activeLesson.title) : t.student.allConquered}
          </h2>

          <p className="text-xs sm:text-sm text-[#F8EDE5]/88 truncate">
            {activeLesson
              ? pick(activeLesson.subtitle)
              : language === "fil"
                ? "Natapos mo na ang lahat ng limang kabanata ng KASAYSAI."
                : "You have completed all five chapters of KASAYSAI."}
          </p>

          <div className="pt-1.5 max-w-md">
            <div className="flex justify-between text-[11px] font-mono mb-1.5 text-[#F8EDE5]/85">
              <span>
                {language === "fil"
                  ? "Progreso ng Paglalakbay"
                  : "Journey Progress"}
              </span>
              <span className="text-[#E3B261] font-semibold">
                {completionPct}%
              </span>
            </div>
            <div className="h-2.5 rounded-full bg-black/28 overflow-hidden border border-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#E3B261] to-[#F8EDE5] transition-all duration-700"
                style={{ width: `${completionPct}%` }}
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
          <ArrowRight
            size={17}
            className="transition-transform duration-200 group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </section>
  );
}

export default CurrentLessonWidget;
