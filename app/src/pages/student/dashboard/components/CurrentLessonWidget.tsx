import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Trophy } from "lucide-react";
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

const COMPLETED_CHAPTER_LABELS = {
  en: ["Intro", "Mesopotamia", "Indus Valley", "Ancient China", "Ancient Egypt"],
  fil: ["Panimula", "Mesopotamia", "Lambak Indus", "Tsina", "Ehipto"],
} as const;

function CurrentLessonWidget({
  activeLesson,
  completionPct,
}: CurrentLessonWidgetProps) {
  const { t, pick, language } = useLanguage();
  const isComplete = !activeLesson;
  const sceneryKey = activeLesson ? activeLesson.slug : "complete";

  return (
    <section
      data-anime
      className={`${dashboardStyles.widgetCard} ${
        isComplete ? "border border-[#E3B261]/35 shadow-lg shadow-[#2A160B]/15" : ""
      }`}
      style={{
        background: isComplete
          ? "linear-gradient(135deg, #2A160B 0%, #3F2313 52%, #5B3521 100%)"
          : getLessonBannerGradient(sceneryKey),
      }}
    >
      <CivilizationScenery slug={sceneryKey} />

      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-20 -left-16 w-72 h-72 rounded-full blur-3xl ${
          isComplete ? "opacity-28" : "opacity-18"
        }`}
        style={{
          background: "radial-gradient(circle, #E3B261 0%, transparent 70%)",
        }}
      />

      {isComplete && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-12 w-72 h-72 rounded-full opacity-22 blur-3xl"
          style={{
            background: "radial-gradient(circle, #E3B261 0%, transparent 70%)",
          }}
        />
      )}

      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2.5 min-w-0 max-w-2xl flex-1">
          {isComplete ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E3B261]/22 backdrop-blur-xs border border-[#E3B261]/45 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#F6D78F] whitespace-nowrap">
              <Trophy size={13} className="shrink-0" />
              <span>
                {language === "fil"
                  ? "100% Kumpleto"
                  : "100% Complete"}
              </span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F8EDE5]/15 backdrop-blur-xs border border-[#F8EDE5]/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider whitespace-nowrap">
              {activeLesson.order === 0
                ? pick(activeLesson.era)
                : `0${activeLesson.order} / 04 · ${pick(activeLesson.era)}`}
            </span>
          )}

          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#FBF4EE]">
            {activeLesson ? pick(activeLesson.title) : t.student.allConquered}
          </h2>

          <p className="text-xs sm:text-sm text-[#F8EDE5]/88 leading-relaxed">
            {activeLesson
              ? pick(activeLesson.subtitle)
              : language === "fil"
                ? "Napagtagumpayan mo ang lahat ng limang kabanata at makasaysayang paglalakbay sa KASAYSAI."
                : "You have completed all five chapters and explored every river-valley civilization in KASAYSAI."}
          </p>

          {isComplete ? (
            <div className="pt-2 flex flex-wrap items-center gap-2">
              {COMPLETED_CHAPTER_LABELS[language].map((label) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/12 backdrop-blur-xs border border-[#E3B261]/30 px-2.5 py-1 text-[11px] font-semibold text-[#FBF4EE]"
                >
                  <CheckCircle2 size={12} className="text-[#E3B261] shrink-0" />
                  <span>{label}</span>
                </span>
              ))}
            </div>
          ) : (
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
          )}
        </div>

        <Link
          to={
            activeLesson
              ? `/student/learning/${activeLesson.slug}`
              : "/student/awards"
          }
          className={
            isComplete
              ? "group inline-flex h-[50px] items-center justify-center gap-2.5 rounded-full bg-[#E3B261] text-[#2A160B] px-6 text-sm font-bold shadow-lg shadow-black/25 hover:bg-[#F3DEC5] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 whitespace-nowrap shrink-0 self-start md:self-center"
              : dashboardStyles.widgetCta
          }
        >
          {isComplete && <Trophy size={16} className="shrink-0" />}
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
