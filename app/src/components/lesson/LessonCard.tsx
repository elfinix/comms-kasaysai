import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Lock,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import type { LayoutMode, LessonContent } from "../../services/types";

interface LessonCardProps {
  lesson: LessonContent;
  href: string;
  layout: LayoutMode;
  unlocked: boolean;
  completed: boolean;
  quizPercentage?: number;
  presentationMode?: boolean;
}

function LessonCard({
  lesson,
  href,
  layout,
  unlocked,
  completed,
  quizPercentage,
  presentationMode = false,
}: LessonCardProps) {
  const { pick, t, language } = useLanguage();

  const statusBadge = presentationMode ? (
    <span className="inline-flex items-center gap-1 rounded-full bg-[#016180]/10 text-[#016180] px-2.5 py-0.5 text-[11px] font-bold">
      <Sparkles size={11} />
      {language === "fil" ? "Presentasyon" : "Presentation"}
    </span>
  ) : completed ? (
    <span className="inline-flex items-center gap-1 rounded-full bg-[#E7F5EE] text-[#1E7A56] px-2.5 py-0.5 text-[11px] font-bold">
      <CheckCircle2 size={12} />
      {t.common.completed}
      {typeof quizPercentage === "number" ? ` · ${quizPercentage}%` : ""}
    </span>
  ) : unlocked ? (
    <span className="inline-flex items-center gap-1 rounded-full bg-[#4A8CB0]/15 text-[#016180] px-2.5 py-0.5 text-[11px] font-bold">
      {t.common.unlocked}
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 rounded-full bg-[#4C2C17]/10 text-[#4C2C17]/65 px-2.5 py-0.5 text-[11px] font-bold">
      <Lock size={11} />
      {t.common.locked}
    </span>
  );

  if (layout === "rows") {
    const rowBody = (
      <div
        className={`ks-card rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition ${
          unlocked
            ? "hover:border-[#016180] hover:shadow-md"
            : "opacity-65 cursor-not-allowed"
        }`}
      >
        <div className="flex items-start sm:items-center gap-3.5 min-w-0">
          <div
            className="w-11 h-11 rounded-xl text-[#F8EDE5] font-display font-bold flex items-center justify-center shrink-0"
            style={{ backgroundColor: unlocked ? lesson.accentColor : "#9B8B82" }}
          >
            {lesson.order === 0 ? "00" : `0${lesson.order}`}
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display text-base sm:text-lg font-bold text-[#4C2C17] truncate">
                {pick(lesson.title)}
              </h3>
              {statusBadge}
            </div>
            <p className="text-xs text-[#4C2C17]/70 truncate mt-0.5">
              {pick(lesson.subtitle)} · {pick(lesson.era)}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0 self-end sm:self-center">
          <span className="inline-flex items-center gap-1 text-xs text-[#4C2C17]/60 font-mono">
            <Clock size={13} />
            {lesson.estimatedMinutes}m
          </span>
          {unlocked ? (
            <span className="inline-flex items-center gap-1 rounded-xl bg-[#016180] text-[#F8EDE5] px-3.5 py-2 text-xs font-bold">
              <span>{t.common.view}</span>
              <ArrowRight size={14} />
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-xl bg-[#4C2C17]/10 text-[#4C2C17]/60 px-3 py-2 text-xs font-semibold">
              <Lock size={13} />
              <span>{t.common.locked}</span>
            </span>
          )}
        </div>
      </div>
    );

    return unlocked ? <Link to={href}>{rowBody}</Link> : rowBody;
  }

  // Card layout
  const cardBody = (
    <div
      className={`ks-card rounded-2xl overflow-hidden flex flex-col justify-between h-full transition ${
        unlocked
          ? "hover:-translate-y-1 hover:border-[#016180] hover:shadow-lg"
          : "opacity-70 cursor-not-allowed"
      }`}
    >
      <div>
        <div
          className="h-2.5 w-full"
          style={{ backgroundColor: unlocked ? lesson.accentColor : "#B3A39B" }}
        />
        <div className="p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-mono font-bold uppercase text-[#8C5C47]">
              {lesson.order === 0 ? "00 · Intro" : `0${lesson.order} · Chapter`}
            </span>
            {statusBadge}
          </div>

          <div>
            <h3 className="font-display text-xl font-bold text-[#4C2C17]">
              {pick(lesson.title)}
            </h3>
            <p className="text-xs text-[#4C2C17]/75 mt-1 leading-relaxed">
              {pick(lesson.subtitle)}
            </p>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono text-[#016180] pt-1">
            <span>{pick(lesson.era)}</span>
            <span className="inline-flex items-center gap-1 text-[#4C2C17]/65">
              <Clock size={12} />
              {lesson.estimatedMinutes} min
            </span>
          </div>
        </div>
      </div>

      <div className="px-5 py-3.5 bg-[#F8EDE5]/70 border-t border-[#4C2C17]/10 flex items-center justify-between">
        <span className="text-xs font-semibold text-[#4C2C17]/70">
          {unlocked
            ? presentationMode
              ? language === "fil"
                ? "Buksan sa Presentasyon"
                : "Open for Presentation"
              : completed
                ? language === "fil"
                  ? "Balikan ang Aralin"
                  : "Review Chapter"
                : language === "fil"
                  ? "Simulan ang Aralin"
                  : "Explore Chapter"
            : t.student.lockedHint}
        </span>
        {unlocked ? (
          <ArrowRight size={16} className="text-[#016180] shrink-0" />
        ) : (
          <Lock size={15} className="text-[#4C2C17]/50 shrink-0" />
        )}
      </div>
    </div>
  );

  return unlocked ? <Link to={href}>{cardBody}</Link> : cardBody;
}

export default LessonCard;
