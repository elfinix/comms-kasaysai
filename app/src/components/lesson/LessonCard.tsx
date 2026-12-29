import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Calendar,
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

const FIZZ_BUBBLES = [
  { left: "14%", size: 7, fd: "1.9s", delay: "0s" },
  { left: "32%", size: 5, fd: "1.6s", delay: "0.25s" },
  { left: "54%", size: 8, fd: "2.1s", delay: "0.1s" },
  { left: "73%", size: 6, fd: "1.7s", delay: "0.4s" },
  { left: "87%", size: 5, fd: "1.8s", delay: "0.18s" },
] as const;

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

  const isCompleted = completed && !presentationMode;
  const hasScorePeel = isCompleted && typeof quizPercentage === "number";

  // Status badge — percentage intentionally removed from Completed badge (revealed on peel!)
  const statusBadge = presentationMode ? (
    <span className="inline-flex items-center gap-1 rounded-full bg-[#016180]/10 text-[#016180] group-hover:bg-white/20 group-hover:text-[#FBF4EE] px-2.5 py-0.5 text-[11px] font-bold transition-colors duration-300">
      <Sparkles size={11} />
      {language === "fil" ? "Presentasyon" : "Presentation"}
    </span>
  ) : isCompleted ? (
    <span className="inline-flex items-center gap-1 rounded-full bg-white/20 text-[#FBF4EE] px-2.5 py-0.5 text-[11px] font-bold">
      <CheckCircle2 size={12} />
      {t.common.completed}
    </span>
  ) : unlocked ? (
    <span className="inline-flex items-center gap-1 rounded-full bg-[#4A8CB0]/15 text-[#016180] group-hover:bg-white/20 group-hover:text-[#FBF4EE] px-2.5 py-0.5 text-[11px] font-bold transition-colors duration-300">
      {t.common.unlocked}
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 rounded-full bg-[#4C2C17]/10 text-[#4C2C17]/65 px-2.5 py-0.5 text-[11px] font-bold">
      <Lock size={11} />
      {t.common.locked}
    </span>
  );

  // Solid light text on completed cards; fizz inversion on open unlocked cards
  const titleColor = isCompleted
    ? "text-[#FBF4EE]"
    : "text-[#4C2C17] group-hover:text-[#FBF4EE]";
  const bodyColor = isCompleted
    ? "text-[#F8EDE5]/85"
    : "text-[#4C2C17]/75 group-hover:text-[#F8EDE5]/85";
  const kickerColor = isCompleted
    ? "text-[#F8EDE5]/85"
    : "text-[#8C5C47] group-hover:text-[#F8EDE5]/85";
  const eraColor = isCompleted
    ? "text-[#E3B261]"
    : "text-[#016180] group-hover:text-[#E3B261]";
  const metaColor = isCompleted
    ? "text-[#F8EDE5]/85"
    : "text-[#4C2C17]/65 group-hover:text-[#F8EDE5]/85";
  const footerTextColor = isCompleted
    ? "text-[#FBF4EE]"
    : "text-[#4C2C17]/75 group-hover:text-[#FBF4EE]";
  const footerIconColor = isCompleted
    ? "text-[#FBF4EE]"
    : "text-[#016180] group-hover:text-[#FBF4EE]";

  if (layout === "rows") {
    const rowBody = (
      <div
        className={`relative overflow-hidden rounded-2xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isCompleted
            ? "group border-transparent hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#4C2C17]/20"
            : unlocked
              ? "group bg-white border-[#4C2C17]/12 hover:-translate-y-0.5 hover:border-transparent hover:shadow-lg hover:shadow-[#4C2C17]/18"
              : "bg-white border-[#4C2C17]/12 opacity-65 cursor-not-allowed"
        }`}
        style={isCompleted ? { backgroundColor: lesson.accentColor } : undefined}
      >
        {/* Liquid soda-fizz only for unlocked (not yet completed) rows */}
        {unlocked && !isCompleted && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[120%] z-0 translate-y-[95%] group-hover:translate-y-0 transition-transform duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
          >
            <div className="w-full overflow-hidden h-4 -mb-[1px]">
              <svg
                viewBox="0 0 1280 28"
                preserveAspectRatio="none"
                className="ks-wave-flow block w-[200%] h-4 will-change-transform"
                style={{ "--wd": "7s" } as CSSProperties}
              >
                <path
                  d="M0 14 Q160 1 320 14 T640 14 Q800 1 960 14 T1280 14 L1280 28 L0 28 Z"
                  fill={lesson.accentColor}
                />
              </svg>
            </div>
            <div
              className="relative w-full h-full overflow-hidden"
              style={{ backgroundColor: lesson.accentColor }}
            >
              {FIZZ_BUBBLES.map((b, i) => (
                <span
                  key={i}
                  className="ks-fizz-bubble absolute bottom-4 rounded-full bg-white/30 opacity-0"
                  style={
                    {
                      left: b.left,
                      width: `${b.size}px`,
                      height: `${b.size}px`,
                      "--fd": b.fd,
                      "--fdelay": b.delay,
                    } as CSSProperties
                  }
                />
              ))}
            </div>
          </div>
        )}

        {/* Row peel reveal badge on right side for completed quiz rows */}
        {hasScorePeel && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-20 flex items-center pr-5 pl-10 bg-gradient-to-l from-[#F8EDE5] via-[#F8EDE5] to-[#F8EDE5]/0 translate-x-full group-hover:translate-x-0 transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]"
          >
            <div className="flex flex-col items-end leading-none">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C5C47]">
                {language === "fil" ? "Marka" : "Score"}
              </span>
              <span className="font-display text-2xl font-bold text-[#4C2C17] tabular-nums">
                {quizPercentage}%
              </span>
            </div>
          </div>
        )}

        <div className="relative z-10 flex items-start sm:items-center gap-3.5 min-w-0">
          <div
            className={`w-11 h-11 rounded-xl font-display font-bold flex items-center justify-center shrink-0 transition-all duration-300 ${
              isCompleted
                ? "bg-white/20 text-[#FBF4EE]"
                : "text-[#F8EDE5] group-hover:bg-white/20"
            }`}
            style={
              isCompleted
                ? undefined
                : { backgroundColor: unlocked ? lesson.accentColor : "#9B8B82" }
            }
          >
            {lesson.order === 0 ? "00" : `0${lesson.order}`}
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3
                className={`font-display text-base sm:text-lg font-bold truncate transition-colors duration-300 ${titleColor}`}
              >
                {pick(lesson.title)}
              </h3>
              {statusBadge}
            </div>
            <p
              className={`text-xs truncate mt-0.5 transition-colors duration-300 ${bodyColor}`}
            >
              {pick(lesson.subtitle)}
            </p>
          </div>
        </div>

        <div className="relative z-10 flex flex-wrap items-center gap-2.5 sm:gap-3 shrink-0 self-end sm:self-center">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-mono font-semibold whitespace-nowrap transition-colors duration-300 ${
              isCompleted
                ? "bg-white/15 text-[#E3B261]"
                : unlocked
                  ? "bg-[#016180]/8 text-[#016180] group-hover:bg-white/15 group-hover:text-[#E3B261]"
                  : "bg-[#4C2C17]/6 text-[#4C2C17]/60"
            }`}
          >
            <Calendar size={12} className="shrink-0" />
            <span>{pick(lesson.era)}</span>
          </span>
          <span
            className={`inline-flex items-center gap-1 text-xs font-mono whitespace-nowrap transition-colors duration-300 ${metaColor}`}
          >
            <Clock size={13} />
            {lesson.estimatedMinutes}m
          </span>
          {unlocked ? (
            <span
              className={`inline-flex items-center gap-1 rounded-xl px-3.5 py-2 text-xs font-bold transition-colors duration-300 ${
                isCompleted
                  ? "bg-[#F8EDE5] text-[#2A160B]"
                  : "bg-[#016180] group-hover:bg-[#F8EDE5] text-[#F8EDE5] group-hover:text-[#2A160B]"
              }`}
            >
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

  // Card layout:
  // - Completed: solid civilization color + corner page-peel revealing quiz score on hover
  // - Unlocked (incomplete): clean white + rising liquid soda-fizz wave on hover
  // - Locked: muted static card
  const cardBody = (
    <div
      className={`relative rounded-2xl border overflow-hidden flex flex-col justify-between h-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isCompleted
          ? "group border-transparent hover:-translate-y-1.5 hover:shadow-xl hover:shadow-[#4C2C17]/22"
          : unlocked
            ? "group bg-white border-[#4C2C17]/12 hover:-translate-y-1.5 hover:border-transparent hover:shadow-xl hover:shadow-[#4C2C17]/20"
            : "bg-white border-[#4C2C17]/12 opacity-70 cursor-not-allowed"
      }`}
      style={isCompleted ? { backgroundColor: lesson.accentColor } : undefined}
    >
      {/* Top accent rule for unlocked/locked white cards */}
      {!isCompleted && (
        <div
          className="relative z-20 h-[4px] w-full"
          style={{ backgroundColor: unlocked ? lesson.accentColor : "#B3A39B" }}
        />
      )}

      {/* Corner Page-Peel Score Reveal for completed quiz lessons */}
      {hasScorePeel && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 z-30 w-36 h-36 overflow-hidden"
        >
          {/* Underlying revealed cream page displaying the score */}
          <div
            className="absolute -top-7 -right-7 w-36 h-36 rounded-full bg-[#F8EDE5] shadow-inner flex flex-col items-center justify-center pt-3.5 pr-5.5 scale-0 opacity-0 origin-top-right group-hover:scale-100 group-hover:opacity-100 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              boxShadow: "-8px 10px 24px -6px rgba(42, 22, 11, 0.32)",
            }}
          >
            <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#8C5C47]">
              {language === "fil" ? "Marka" : "Score"}
            </span>
            <span className="font-display text-3xl font-bold text-[#4C2C17] tabular-nums leading-none mt-0.5">
              {quizPercentage}%
            </span>
          </div>
          {/* Tiny subtle curl hint at rest so users discover the peel naturally */}
          <div
            className="absolute top-0 right-0 w-7 h-7 bg-gradient-to-bl from-[#F8EDE5]/65 via-[#F8EDE5]/20 to-transparent opacity-70 group-hover:opacity-0 transition-opacity duration-300"
            style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%)" }}
          />
        </div>
      )}

      {/* Rising Soda-Fizz Liquid Wave Fill for currently unlocked (incomplete) cards */}
      {unlocked && !isCompleted && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[112%] z-0 translate-y-[95%] group-hover:translate-y-0 transition-transform duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
        >
          <div className="w-full overflow-hidden h-5 -mb-[1px]">
            <svg
              viewBox="0 0 1280 28"
              preserveAspectRatio="none"
              className="ks-wave-flow block w-[200%] h-5 will-change-transform"
              style={{ "--wd": "6.5s" } as CSSProperties}
            >
              <path
                d="M0 14 Q160 1 320 14 T640 14 Q800 1 960 14 T1280 14 L1280 28 L0 28 Z"
                fill={lesson.accentColor}
              />
            </svg>
          </div>
          <div
            className="relative w-full h-full overflow-hidden"
            style={{ backgroundColor: lesson.accentColor }}
          >
            {FIZZ_BUBBLES.map((b, i) => (
              <span
                key={i}
                className="ks-fizz-bubble absolute bottom-6 rounded-full bg-white/30 opacity-0"
                style={
                  {
                    left: b.left,
                    width: `${b.size}px`,
                    height: `${b.size}px`,
                    "--fd": b.fd,
                    "--fdelay": b.delay,
                  } as CSSProperties
                }
              />
            ))}
          </div>
        </div>
      )}

      <div className="relative z-10 p-5 space-y-3 flex-1">
        <div className="flex items-center justify-between gap-2">
          <span
            className={`text-[11px] font-mono font-bold uppercase transition-colors duration-300 ${kickerColor}`}
          >
            {lesson.order === 0
              ? "Setting the Context"
              : `0${lesson.order} · Chapter`}
          </span>
          {statusBadge}
        </div>

        <div>
          <h3
            className={`font-display text-xl font-bold transition-colors duration-300 ${titleColor}`}
          >
            {pick(lesson.title)}
          </h3>
          <p
            className={`text-xs mt-1 leading-relaxed transition-colors duration-300 ${bodyColor}`}
          >
            {pick(lesson.subtitle)}
          </p>
        </div>

        <div
          className={`flex items-center justify-between text-[11px] font-mono pt-1 transition-colors duration-300 ${eraColor}`}
        >
          <span>{pick(lesson.era)}</span>
          <span
            className={`inline-flex items-center gap-1 transition-colors duration-300 ${metaColor}`}
          >
            <Clock size={12} />
            {lesson.estimatedMinutes} min
          </span>
        </div>
      </div>

      <div
        className={`relative z-10 px-5 pt-3.5 border-t flex items-center justify-between transition-colors duration-300 ${
          isCompleted
            ? "py-3.5 bg-transparent border-white/20"
            : unlocked
              ? "pb-6 bg-[#F8EDE5]/45 group-hover:bg-transparent border-[#4C2C17]/10 group-hover:border-white/20"
              : "py-3.5 bg-[#F8EDE5]/70 border-[#4C2C17]/10"
        }`}
      >
        <span
          className={`text-xs font-semibold transition-colors duration-300 ${footerTextColor}`}
        >
          {unlocked
            ? presentationMode
              ? language === "fil"
                ? "Buksan sa Presentasyon"
                : "Open for Presentation"
              : isCompleted
                ? language === "fil"
                  ? "Balikan ang Aralin"
                  : "Review Chapter"
                : language === "fil"
                  ? "Simulan ang Aralin"
                  : "Explore Chapter"
            : t.student.lockedHint}
        </span>
        {unlocked ? (
          <ArrowRight
            size={16}
            className={`group-hover:translate-x-0.5 shrink-0 transition-all duration-300 ${footerIconColor}`}
          />
        ) : (
          <Lock size={15} className="text-[#4C2C17]/50 shrink-0" />
        )}
      </div>
    </div>
  );

  return unlocked ? <Link to={href}>{cardBody}</Link> : cardBody;
}

export default LessonCard;
