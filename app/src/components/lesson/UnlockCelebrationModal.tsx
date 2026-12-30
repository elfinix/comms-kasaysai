import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import {
  ArrowRight,
  Award,
  Calendar,
  Clock,
  Compass,
  MapPin,
  Trophy,
  Unlock,
  X,
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import type { AchievementDefinition, LessonContent } from "../../services/types";

interface UnlockCelebrationModalProps {
  open: boolean;
  onClose: () => void;
  completedTitle: string;
  achievement?: AchievementDefinition;
  achievements?: AchievementDefinition[];
  unlockedLesson?: LessonContent;
  scoreSummary?: {
    score: number;
    total: number;
    percentage: number;
  };
  onProceed?: () => void;
  onViewAwards?: () => void;
  dismissLabel?: string;
}

const CONFETTI_PIECES = [
  { left: "8%", top: "14%", size: 7, color: "#E3B261", delay: "0s", dur: "2.4s" },
  { left: "18%", top: "68%", size: 5, color: "#4A8CB0", delay: "0.25s", dur: "2.8s" },
  { left: "28%", top: "24%", size: 6, color: "#F8EDE5", delay: "0.4s", dur: "2.2s" },
  { left: "44%", top: "12%", size: 8, color: "#E3B261", delay: "0.15s", dur: "2.6s" },
  { left: "62%", top: "20%", size: 5, color: "#F8EDE5", delay: "0.35s", dur: "2.5s" },
  { left: "74%", top: "64%", size: 7, color: "#4A8CB0", delay: "0.1s", dur: "2.7s" },
  { left: "84%", top: "18%", size: 6, color: "#E3B261", delay: "0.3s", dur: "2.3s" },
  { left: "92%", top: "52%", size: 5, color: "#F8EDE5", delay: "0.5s", dur: "2.9s" },
];

const CONFETTI_COLORS = [
  "#E3B261",
  "#FDE047",
  "#F8EDE5",
  "#4A8CB0",
  "#016180",
  "#D98A5F",
  "#FFFFFF",
];

function UnlockCelebrationModal({
  open,
  onClose,
  completedTitle,
  achievement,
  achievements,
  unlockedLesson,
  scoreSummary,
  onProceed,
  onViewAwards,
  dismissLabel,
}: UnlockCelebrationModalProps) {
  const { pick, language } = useLanguage();
  const confettiCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const awardList =
    achievements && achievements.length > 0
      ? achievements
      : achievement
        ? [achievement]
        : [];

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  // Physics-based celebratory confetti burst on modal open
  useEffect(() => {
    if (!open) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = confettiCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    interface ConfettiParticle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      w: number;
      h: number;
      color: string;
      rotation: number;
      vr: number;
      tilt: number;
      vtilt: number;
      shape: "rect" | "circle";
      opacity: number;
      life: number;
      maxLife: number;
    }

    const particles: ConfettiParticle[] = [];
    const spawnBurst = (originX: number, originY: number, count: number, spreadUp: boolean) => {
      for (let i = 0; i < count; i++) {
        const angle = spreadUp
          ? -Math.PI / 2 + (Math.random() - 0.5) * 1.45
          : Math.random() * Math.PI * 2;
        const speed = spreadUp ? 6 + Math.random() * 10 : 4 + Math.random() * 8;
        particles.push({
          x: originX + (Math.random() - 0.5) * 40,
          y: originY + (Math.random() - 0.5) * 20,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - (spreadUp ? 2.5 : 3.5),
          w: 6 + Math.random() * 6,
          h: 4 + Math.random() * 5,
          color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
          rotation: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.22,
          tilt: Math.random() * Math.PI,
          vtilt: 0.08 + Math.random() * 0.14,
          shape: Math.random() > 0.25 ? "rect" : "circle",
          opacity: 1,
          life: 0,
          maxLife: 130 + Math.random() * 75,
        });
      }
    };

    const w = window.innerWidth;
    const h = window.innerHeight;
    // Initial dual-side + center celebration burst
    spawnBurst(w * 0.5, h * 0.42, 65, false);
    spawnBurst(w * 0.22, h * 0.65, 32, true);
    spawnBurst(w * 0.78, h * 0.65, 32, true);

    let rafId = 0;
    const tick = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      let alive = 0;
      for (const p of particles) {
        if (p.life >= p.maxLife) continue;
        alive++;
        p.life++;
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.988;
        p.vy += 0.22; // gentle gravity
        p.rotation += p.vr;
        p.tilt += p.vtilt;

        const fadeStart = p.maxLife * 0.68;
        p.opacity =
          p.life > fadeStart
            ? Math.max(0, 1 - (p.life - fadeStart) / (p.maxLife - fadeStart))
            : 1;

        ctx.save();
        ctx.globalAlpha = p.opacity;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.scale(1, Math.cos(p.tilt));
        ctx.fillStyle = p.color;

        if (p.shape === "circle") {
          ctx.beginPath();
          ctx.arc(0, 0, p.w * 0.45, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        }
        ctx.restore();
      }

      if (alive > 0) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [open]);

  if (!open) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-[#2A160B]/75 backdrop-blur-sm ks-fade-in overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label={
        language === "fil" ? "Bagong Pagtatagumpay" : "Milestone Unlocked"
      }
      onClick={onClose}
    >
      {/* Spinning Golden Sunburst Rays behind the modal */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-1/2 top-1/2 w-[900px] h-[900px] sm:w-[1150px] sm:h-[1150px] ks-sunburst-spin z-0"
        style={{
          background:
            "repeating-conic-gradient(from 0deg, rgba(227, 178, 97, 0.24) 0deg 9deg, transparent 9deg 22.5deg)",
          WebkitMaskImage:
            "radial-gradient(circle, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.55) 42%, transparent 68%)",
          maskImage:
            "radial-gradient(circle, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.55) 42%, transparent 68%)",
        }}
      />

      {/* Ambient radial gold halo behind the modal */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full opacity-35 blur-3xl z-0"
        style={{
          background: "radial-gradient(circle, #E3B261 0%, transparent 68%)",
        }}
      />

      {/* Full-viewport Confetti Canvas */}
      <canvas
        ref={confettiCanvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 w-full h-full z-20"
      />

      <div
        className="relative z-10 w-full max-w-xl rounded-3xl bg-[#FDF9F6] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col ks-card-reveal"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Celebratory Espresso Header */}
        <div
          className="relative shrink-0 overflow-hidden px-6 py-5 text-center text-[#F8EDE5]"
          style={{
            background:
              "linear-gradient(135deg, #2A160B 0%, #3F2313 52%, #5B3521 100%)",
          }}
        >
          {/* Ambient golden glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 w-64 h-44 rounded-full opacity-30 blur-3xl"
            style={{
              background: "radial-gradient(circle, #E3B261 0%, transparent 70%)",
            }}
          />

          {/* Floating celebration confetti dots */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            {CONFETTI_PIECES.map((c, idx) => (
              <span
                key={idx}
                className="ks-celebrate-spark absolute rounded-full opacity-75"
                style={
                  {
                    left: c.left,
                    top: c.top,
                    width: `${c.size}px`,
                    height: `${c.size}px`,
                    backgroundColor: c.color,
                    animationDelay: c.delay,
                    animationDuration: c.dur,
                  } as React.CSSProperties
                }
              />
            ))}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close celebration"
            className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full text-[#F8EDE5]/75 hover:text-white bg-white/10 hover:bg-white/20 inline-flex items-center justify-center transition"
          >
            <X size={16} />
          </button>

          <div className="relative z-10 flex flex-col items-center">
            <div className="w-14 h-14 rounded-2xl bg-[#E3B261]/20 border border-[#E3B261]/45 flex items-center justify-center text-[#E3B261] shadow-lg mb-3 ks-float">
              <Trophy size={28} />
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E3B261]/20 border border-[#E3B261]/35 px-3 py-0.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#E3B261]">
              {language === "fil" ? "Bagong Pagtatagumpay" : "Milestone Unlocked"}
            </span>

            <h2 className="mt-2 font-display text-2xl sm:text-[1.65rem] font-bold text-[#FBF4EE] leading-tight">
              {language === "fil"
                ? `Natapos ang ${completedTitle}!`
                : `${completedTitle} Complete!`}
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-[#F8EDE5]/80 max-w-md">
              {language === "fil"
                ? "Nakamit mo ang bagong Achievement at ang susunod na kabanata."
                : "You earned a new award and unlocked the next chapter."}
            </p>

            {scoreSummary && (
              <div
                className={`mt-3 inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 border shadow-xs ${
                  scoreSummary.percentage === 100
                    ? "bg-[#FEF08A]/18 border-[#FDE047]/55 text-[#FEF08A]"
                    : "bg-black/25 border-[#E3B261]/40 text-[#F6D78F]"
                }`}
              >
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] opacity-85">
                  {language === "fil" ? "Marka" : "Score"}
                </span>
                <span className="font-display text-base sm:text-lg font-bold leading-none">
                  {scoreSummary.score} / {scoreSummary.total}
                </span>
                <span className="font-mono text-xs font-bold opacity-90">
                  ({scoreSummary.percentage}%)
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Body: Achievement Plaque + Unlocked Lesson Card */}
        <div className="p-4 sm:p-5 space-y-3.5 overflow-y-auto">
          {/* 1. New Achievement Plaque(s) */}
          {awardList.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#016180]">
                <Award size={14} />
                <span>
                  {awardList.length > 1
                    ? language === "fil"
                      ? `${awardList.length} Bagong Achievements Nabuksan`
                      : `${awardList.length} New Achievements Unlocked`
                    : language === "fil"
                      ? "Bagong Achievement Nabuksan"
                      : "New Achievement Unlocked"}
                </span>
              </div>

              {awardList.map((award) => {
                const isMastery = award.category === "mastery";
                const isGrand = award.id === "perfect-all-quizzes";
                const plaqueBg = isGrand
                  ? "linear-gradient(135deg, #2A160B 0%, #4C2C17 65%, #3B2112 100%)"
                  : isMastery
                    ? "linear-gradient(135deg, #F6D78F 0%, #E3B261 60%, #D49B42 100%)"
                    : "linear-gradient(135deg, #016180 0%, #0E4F69 65%, #16485E 100%)";

                return (
                  <div
                    key={award.id}
                    className="group relative flex items-stretch overflow-hidden rounded-2xl shadow-md"
                    style={{ background: plaqueBg }}
                  >
                    {/* Glass sheen sweep */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent ks-sheen-sweep z-10"
                    />

                    {/* Stationary Achievement Content (truncates cleanly as right panel slides in) */}
                    <div
                      className={`relative z-10 flex-1 min-w-0 p-4 ${
                        isMastery ? "text-[#2A160B]" : "text-[#FBF4EE]"
                      }`}
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div
                          className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                            isMastery
                              ? "bg-[#2A160B]/12 border border-[#2A160B]/20 text-[#2A160B]"
                              : "bg-white/15 border border-white/25 text-[#E3B261]"
                          }`}
                        >
                          {isMastery || isGrand ? <Trophy size={22} /> : <Compass size={24} />}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <h3 className="font-display text-base sm:text-lg font-bold leading-snug truncate">
                              {pick(award.title)}
                            </h3>
                            <span
                              className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                                isMastery
                                  ? "bg-[#2A160B] text-[#F6D78F]"
                                  : "bg-[#E3B261] text-[#2A160B]"
                              }`}
                            >
                              {language === "fil" ? "Achievement" : "Award"}
                            </span>
                          </div>
                          <p
                            className={`text-xs mt-0.5 truncate ${
                              isMastery ? "text-[#2A160B]/80" : "text-[#F8EDE5]/85"
                            }`}
                          >
                            {pick(award.description)}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Slide-in View Achievements Panel (clean straight seam, no corner gap) */}
                    {onViewAwards && (
                      <div className="relative z-20 shrink-0 w-0 group-hover:w-[144px] group-focus-within:w-[144px] overflow-hidden transition-[width] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)]">
                        <button
                          type="button"
                          onClick={onViewAwards}
                          className={`w-[144px] h-full px-3 flex flex-col items-center justify-center gap-1 font-bold text-xs transition-colors cursor-pointer whitespace-nowrap ${
                            isMastery
                              ? "bg-[#2A160B] hover:bg-[#3F2313] text-[#F6D78F]"
                              : "bg-gradient-to-br from-[#F0C878] to-[#D49B42] hover:from-[#F6D78F] hover:to-[#E3B261] text-[#2A160B]"
                          }`}
                        >
                          <Trophy size={16} className="shrink-0" />
                          <span className="inline-flex items-center gap-1 leading-tight">
                            {language === "fil" ? "Achievements" : "View Awards"}
                            <ArrowRight size={13} className="shrink-0" />
                          </span>
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* 2. Unlocked Lesson Card */}
          {unlockedLesson && (
            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#8C5C47]">
                <Unlock size={14} />
                <span>
                  {language === "fil"
                    ? "Bagong Aralin Nabuksan"
                    : "New Lesson Unlocked"}
                </span>
              </div>

              <div className="relative overflow-hidden rounded-2xl bg-white border border-[#4C2C17]/12 shadow-sm">
                {/* Chapter Accent Bar */}
                <div
                  className="h-1.5 w-full"
                  style={{ backgroundColor: unlockedLesson.accentColor }}
                />

                <div className="p-4 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#8C5C47]">
                      0{unlockedLesson.order} ·{" "}
                      {language === "fil" ? "Kabanata" : "Chapter"}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#1E7A56]/12 text-[#1E7A56] px-2.5 py-0.5 text-[11px] font-bold">
                      <Unlock size={11} />
                      {language === "fil" ? "Bukas Na" : "Unlocked"}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-lg font-bold text-[#4C2C17] leading-snug">
                      {pick(unlockedLesson.title)}
                    </h3>
                    <p className="text-xs text-[#4C2C17]/70 mt-0.5">
                      {pick(unlockedLesson.subtitle)}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] font-medium text-[#4C2C17]/75">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#F8EDE5] px-2.5 py-0.5 font-mono text-[#8C5C47]">
                      <Calendar size={11} />
                      {pick(unlockedLesson.era)}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#F8EDE5] px-2.5 py-0.5">
                      <MapPin size={11} className="text-[#8C5C47]" />
                      {pick(unlockedLesson.region)}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#F8EDE5] px-2.5 py-0.5">
                      <Clock size={11} className="text-[#8C5C47]" />
                      {unlockedLesson.estimatedMinutes} min
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="pt-1 flex flex-col-reverse sm:flex-row items-center justify-end gap-2.5">
            {unlockedLesson && onProceed ? (
              <>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto inline-flex items-center justify-center rounded-full border border-[#4C2C17]/20 bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#4C2C17] hover:bg-[#F8EDE5] transition cursor-pointer"
                >
                  {dismissLabel ?? (language === "fil" ? "Manatili Muna" : "Stay Here")}
                </button>
                <button
                  type="button"
                  onClick={onProceed}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#016180] hover:bg-[#014C65] text-[#F8EDE5] px-6 py-2.5 text-xs sm:text-sm font-bold shadow-md transition cursor-pointer"
                >
                  <span>
                    {language === "fil"
                      ? `Simulan ang Kabanata ${["I", "II", "III", "IV"][unlockedLesson.order - 1] ?? unlockedLesson.order}`
                      : `Explore ${pick(unlockedLesson.title)}`}
                  </span>
                  <ArrowRight size={16} />
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={onClose}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#016180] hover:bg-[#014C65] text-[#F8EDE5] px-6 py-3 text-sm font-bold shadow-md transition cursor-pointer"
              >
                <span>
                  {dismissLabel ?? (language === "fil" ? "Salamat!" : "Thanks!")}
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

export default UnlockCelebrationModal;
