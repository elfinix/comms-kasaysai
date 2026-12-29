import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { createPortal } from "react-dom";
import { Navigate, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  HelpCircle,
  KeyRound,
  Lock,
  Send,
  Sun,
} from "lucide-react";
import { useAuth } from "../../../../../context/AuthContext";
import { useData } from "../../../../../context/DataContext";
import { useLanguage } from "../../../../../context/LanguageContext";
import { useQuizGuard } from "../../../../../hooks/useQuizGuard";
import { isLessonUnlocked } from "../../../../../services/achievementEngine";
import { QUIZ_BANKS } from "../../../../../services/quizData";
import QuizExitModal from "../../../../../components/quiz/QuizExitModal";
import PyramidVaultPuzzle from "./PyramidVaultPuzzle";

interface KeyDragState {
  x: number;
  y: number;
  hoveredIdx: number | null;
}

interface KeyFlightState {
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  active: boolean;
}

const PYRAMID_TIERS = [
  { widthClass: "w-[94%]", label: "I" },
  { widthClass: "w-[84%]", label: "II" },
  { widthClass: "w-[74%]", label: "III" },
  { widthClass: "w-[64%]", label: "IV" },
  { widthClass: "w-[54%]", label: "V" },
];

/** Crisp inline SVG Egyptian glyphs for the 4 corner cartouches */
function CartoucheGlyph({ index, className = "w-5 h-5" }: { index: number; className?: string }) {
  if (index === 0) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
        <ellipse cx="12" cy="7" rx="3.5" ry="4.5" />
        <line x1="12" y1="11.5" x2="12" y2="22" />
        <line x1="7" y1="14.5" x2="17" y2="14.5" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M2 12 C5 9 7 9 8 12 M22 12 C19 9 17 9 16 12" />
        <path d="M4 15 C6 13.5 7.5 13.5 8.5 14.5 M20 15 C18 13.5 16.5 13.5 15.5 14.5" />
      </svg>
    );
  }
  if (index === 2) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
        <polygon points="12,5 3,20 21,20" />
        <line x1="12" y1="5" x2="15" y2="20" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
      <path d="M2 12 C5.5 7 18.5 7 22 12 C18.5 16.5 5.5 16.5 2 12 Z" />
      <circle cx="12" cy="12" r="2.5" fill="currentColor" />
      <path d="M12 16 V21 M15 15.5 L18 20" />
    </svg>
  );
}

/** Crisp inline SVG ancient Egyptian hieroglyphic inscription strips (no missing OS glyph boxes) */
function HieroglyphInscription({ variant }: { variant: number }) {
  const patterns: number[][] = [
    [0, 4, 1, 5, 2, 0, 4],
    [1, 5, 3, 0, 4, 2, 1],
    [2, 0, 5, 1, 3, 4, 2],
    [3, 4, 2, 5, 0, 1, 3],
  ];
  const row = patterns[variant % patterns.length];

  return (
    <span className="inline-flex items-center gap-2.5 text-[#E3B261]/85" aria-hidden="true">
      {row.map((g, i) => {
        if (g === 0) {
          // Ankh
          return (
            <svg key={i} viewBox="0 0 20 24" className="w-4 h-5" fill="none" stroke="currentColor" strokeWidth="1.8">
              <ellipse cx="10" cy="6.5" rx="3" ry="4" />
              <line x1="10" y1="10.5" x2="10" y2="21" />
              <line x1="5.5" y1="13.5" x2="14.5" y2="13.5" />
            </svg>
          );
        }
        if (g === 1) {
          // Sun disk + rays
          return (
            <svg key={i} viewBox="0 0 22 24" className="w-4 h-5" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="11" cy="12" r="4" />
              <circle cx="11" cy="12" r="1.2" fill="currentColor" />
              <path d="M2 12 H5 M17 12 H20 M11 3 V6 M11 18 V21" />
            </svg>
          );
        }
        if (g === 2) {
          // Pyramid
          return (
            <svg key={i} viewBox="0 0 22 24" className="w-4 h-5" fill="none" stroke="currentColor" strokeWidth="1.8">
              <polygon points="11,4 3,20 19,20" />
              <line x1="11" y1="4" x2="14" y2="20" />
            </svg>
          );
        }
        if (g === 3) {
          // Eye of Horus
          return (
            <svg key={i} viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M2 11 C6 6.5 18 6.5 22 11 C18 15.5 6 15.5 2 11 Z" />
              <circle cx="12" cy="11" r="2.2" fill="currentColor" />
              <path d="M12 15 V20 M15 14.5 L18 19" />
            </svg>
          );
        }
        if (g === 4) {
          // Nile water ripples (ancient 'n' glyph)
          return (
            <svg key={i} viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M2 9 L5 6 L8 9 L11 6 L14 9 L17 6 L20 9" />
              <path d="M2 16 L5 13 L8 16 L11 13 L14 16 L17 13 L20 16" />
            </svg>
          );
        }
        // Reed leaf / feather
        return (
          <svg key={i} viewBox="0 0 18 24" className="w-3.5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M7 21 V5 C7 3.5 13 4 13 9 C13 13 10 14.5 7 15" />
          </svg>
        );
      })}
    </span>
  );
}

function AncientEgyptQuiz() {
  const { studentUser } = useAuth();
  const { getStudentProgress, submitQuizAttempt } = useData();
  const { pick, t, language } = useLanguage();
  const navigate = useNavigate();

  const bank = QUIZ_BANKS["ancient-egypt"];
  const total = bank.questions.length;

  const [currentIdx, setCurrentIdx] = useState(0);
  const [unlockedTiers, setUnlockedTiers] = useState<number[]>([]);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [showHint, setShowHint] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [keyDrag, setKeyDrag] = useState<KeyDragState | null>(null);
  const [keyFlight, setKeyFlight] = useState<KeyFlightState | null>(null);
  const [igniteKey, setIgniteKey] = useState(0);

  const keyOriginRef = useRef<HTMLDivElement | null>(null);
  const cartoucheRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const flightTimerRef = useRef<number | null>(null);

  const progress = studentUser ? getStudentProgress(studentUser.lrn) : null;
  const alreadyCompleted = Boolean(progress?.quizAttempts["ancient-egypt"]);
  const unlocked = progress
    ? isLessonUnlocked("ancient-egypt", progress.completedLessons)
    : false;

  const blocker = useQuizGuard(!submitted && !alreadyCompleted && unlocked);

  useEffect(() => {
    if (submitted || alreadyCompleted) return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [submitted, alreadyCompleted]);

  useEffect(() => {
    setIgniteKey(0);
    setKeyFlight(null);
    if (flightTimerRef.current) {
      window.clearTimeout(flightTimerRef.current);
      flightTimerRef.current = null;
    }
  }, [currentIdx]);

  useEffect(() => {
    return () => {
      if (flightTimerRef.current) window.clearTimeout(flightTimerRef.current);
    };
  }, []);

  if (!studentUser) return null;
  if (!unlocked) return <Navigate to="/student/learning" replace />;
  if (alreadyCompleted && !submitted) {
    return (
      <Navigate to="/student/learning/ancient-egypt/quiz/results" replace />
    );
  }

  const question = bank.questions[currentIdx];
  const answeredCount = Object.keys(selectedAnswers).length;
  const allAnswered = answeredCount === total;
  const currentSelection = selectedAnswers[question.id];
  const isCurrentTierUnlocked =
    unlockedTiers.includes(currentIdx) || currentSelection !== undefined;

  // Sequential tier gating: Tier i is reachable only if i === 0 OR Tier i-1 is answered
  const isTierReachable = (idx: number) => {
    if (idx === 0) return true;
    const prevQ = bank.questions[idx - 1];
    return Boolean(prevQ && selectedAnswers[prevQ.id] !== undefined);
  };

  const handleUnlockTier = (tierIdx: number) => {
    setUnlockedTiers((prev) => (prev.includes(tierIdx) ? prev : [...prev, tierIdx]));
  };

  const commitCartouche = (choiceIdx: number) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [question.id]: choiceIdx,
    }));
    setIgniteKey((k) => k + 1);
  };

  // Click/tap a corner cartouche → fly the Golden Solar Key from center to that corner!
  const handleClickCartouche = (choiceIdx: number) => {
    if (keyFlight || keyDrag) return;
    const keyEl = keyOriginRef.current;
    const targetEl = cartoucheRefs.current[choiceIdx];
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!keyEl || !targetEl || reducedMotion) {
      commitCartouche(choiceIdx);
      return;
    }

    const fromR = keyEl.getBoundingClientRect();
    const toR = targetEl.getBoundingClientRect();
    const fromX = fromR.left + fromR.width / 2;
    const fromY = fromR.top + fromR.height / 2;
    const toX = toR.left + toR.width / 2;
    const toY = toR.top + toR.height / 2;

    if (flightTimerRef.current) window.clearTimeout(flightTimerRef.current);

    setKeyFlight({ fromX, fromY, toX, toY, active: false });
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setKeyFlight((prev) => (prev ? { ...prev, active: true } : null));
      });
    });

    flightTimerRef.current = window.setTimeout(() => {
      setKeyFlight(null);
      flightTimerRef.current = null;
      commitCartouche(choiceIdx);
    }, 240);
  };

  const findHoveredCartouche = (x: number, y: number): number | null => {
    for (let i = 0; i < question.choices.length; i++) {
      const el = cartoucheRefs.current[i];
      if (!el) continue;
      const r = el.getBoundingClientRect();
      if (x >= r.left - 8 && x <= r.right + 8 && y >= r.top - 8 && y <= r.bottom + 8) {
        return i;
      }
    }
    return null;
  };

  // Solid Pointer Drag of the Golden Solar Key from Center Hub to any of the 4 Corner Cartouches
  const handleKeyPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || keyFlight) return;
    e.preventDefault();

    setKeyDrag({
      x: e.clientX,
      y: e.clientY,
      hoveredIdx: findHoveredCartouche(e.clientX, e.clientY),
    });

    const onMove = (ev: PointerEvent) => {
      setKeyDrag({
        x: ev.clientX,
        y: ev.clientY,
        hoveredIdx: findHoveredCartouche(ev.clientX, ev.clientY),
      });
    };

    const cleanup = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onCancel);
      document.body.style.userSelect = "";
    };

    const onUp = (ev: PointerEvent) => {
      cleanup();
      const targetIdx = findHoveredCartouche(ev.clientX, ev.clientY);
      setKeyDrag(null);
      if (targetIdx !== null) {
        commitCartouche(targetIdx);
      }
    };

    const onCancel = () => {
      cleanup();
      setKeyDrag(null);
    };

    document.body.style.userSelect = "none";
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onCancel);
  };

  const handleSubmit = async () => {
    if (!allAnswered || submitted) return;
    setSubmitted(true);

    const answerRecords = bank.questions.map((q) => {
      const chosen = selectedAnswers[q.id] ?? -1;
      return {
        questionId: q.id,
        selectedIndex: chosen,
        correctIndex: q.correctIndex,
        isCorrect: chosen === q.correctIndex,
      };
    });

    const score = answerRecords.filter((a) => a.isCorrect).length;
    const percentage = Math.round((score / total) * 100);

    const res = await submitQuizAttempt(studentUser.lrn, {
      id: `att-${studentUser.lrn}-ancient-egypt-${Date.now()}`,
      studentLrn: studentUser.lrn,
      lessonSlug: "ancient-egypt",
      answers: answerRecords,
      score,
      totalQuestions: total,
      percentage,
      durationSeconds: Math.max(1, elapsedSeconds),
      completedAt: new Date().toISOString(),
    });

    navigate("/student/learning/ancient-egypt/quiz/results", {
      replace: true,
      state: { newlyUnlocked: res.data?.newlyUnlocked ?? [] },
    });
  };

  const formatTimer = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const rem = sec % 60;
    return `${String(mins).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
  };

  const renderCornerCartouche = (cIdx: number) => {
    const choice = question.choices[cIdx];
    if (!choice) return null;
    const letter = String.fromCharCode(65 + cIdx);
    const isUnlocked = currentSelection === cIdx;
    const isHoveredByKey = keyDrag?.hoveredIdx === cIdx;

    return (
      <button
        key={cIdx}
        ref={(el) => {
          cartoucheRefs.current[cIdx] = el;
        }}
        type="button"
        onClick={() => handleClickCartouche(cIdx)}
        className={`group relative overflow-hidden w-full text-left rounded-2xl p-4 sm:p-5 border-2 transition-all duration-200 cursor-pointer flex items-center gap-3.5 bg-[#332011] ${
          isUnlocked
            ? "border-[#FEF08A] bg-gradient-to-br from-[#D49B42] via-[#E3B261] to-[#B8823A] text-[#2A160B] shadow-xl shadow-[#FDE047]/25 scale-[1.01]"
            : isHoveredByKey
              ? "border-[#FDE047] bg-gradient-to-br from-[#5B3A18] to-[#7D5222] text-[#FEF08A] scale-[1.03] shadow-lg"
              : "border-[#B8823A]/45 bg-gradient-to-br from-[#342012] to-[#452B17] text-[#FBF4EE] hover:border-[#E3B261] hover:from-[#432917] hover:to-[#59381E] hover:-translate-y-0.5"
        }`}
      >
        {isUnlocked && (
          <div
            key={`ignite-${currentIdx}-${cIdx}-${igniteKey}`}
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent ks-sheen-sweep"
          />
        )}

        <span
          className={`relative z-10 w-9 h-9 rounded-xl font-mono text-xs font-bold inline-flex items-center justify-center shrink-0 border ${
            isUnlocked
              ? "bg-[#2A160B] border-[#2A160B] text-[#FEF08A]"
              : "bg-[#22140A] border-[#E3B261]/45 text-[#E3B261]"
          }`}
        >
          {letter}
        </span>

        {/* Hieroglyphic Inscription at rest -> Deciphers smoothly on hover, focus, key-hover, or once selected */}
        <span className="relative z-10 flex-1 min-w-0 grid items-center">
          {/* Ancient Hieroglyph Layer (visible when unhovered & unselected) */}
          <span
            className={`col-start-1 row-start-1 flex items-center gap-2 transition-all duration-300 ${
              isUnlocked || isHoveredByKey
                ? "opacity-0 scale-95 pointer-events-none"
                : "opacity-100 group-hover:opacity-0 group-focus-visible:opacity-0 group-hover:scale-95"
            }`}
          >
            <HieroglyphInscription variant={cIdx} />
          </span>

          {/* Deciphered Answer Text Layer (revealed on hover, focus, drag-hover, or when selected) */}
          <span
            className={`col-start-1 row-start-1 text-sm sm:text-[15px] font-bold leading-snug transition-all duration-300 ${
              isUnlocked || isHoveredByKey
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0"
            }`}
          >
            {pick(choice)}
          </span>
        </span>

        <span
          className={`relative z-10 shrink-0 inline-flex items-center justify-center w-8 h-8 rounded-full ${
            isUnlocked
              ? "bg-[#2A160B]/15 text-[#2A160B]"
              : "text-[#E3B261]/65 group-hover:text-[#FEF08A]"
          }`}
        >
          {isUnlocked ? (
            <CheckCircle2 size={18} />
          ) : (
            <CartoucheGlyph index={cIdx} className="w-5 h-5" />
          )}
        </span>
      </button>
    );
  };

  const canAdvanceNext = currentIdx < total - 1 && currentSelection !== undefined;

  return (
    <div className="space-y-5 ks-fade-in">
      {/* Exclusive Obsidian-Sandstone & Molten Gold Pyramid Vault (consistent full-stage height) */}
      <div
        className="relative overflow-hidden rounded-3xl border-2 border-[#E3B261]/35 shadow-2xl text-[#FBF4EE] lg:min-h-[calc(100vh-5.5rem)] flex flex-col"
        style={{
          background:
            "radial-gradient(circle at 50% 15%, rgba(227, 178, 97, 0.22) 0%, rgba(34, 20, 10, 0.98) 65%)",
          backgroundColor: "#22140A",
        }}
      >
        {/* Top Vault HUD */}
        <div className="relative z-20 px-5 sm:px-7 pt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E3B261]/20 border border-[#E3B261]/45 px-3 py-1 text-xs font-mono font-bold text-[#FEF08A]">
              <Sun size={13} className="text-[#FDE047]" />
              <span>{pick(bank.mechanicBadge)}</span>
            </span>
            <h1 className="font-display text-lg sm:text-2xl font-bold text-[#FBF4EE]">
              {pick(bank.themeTitle)}
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-black/40 border border-[#E3B261]/25 px-3 py-1 text-xs font-mono font-bold text-[#E3B261]">
              <Clock size={12} />
              <span>{formatTimer(elapsedSeconds)}</span>
            </span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-mono font-bold ${
                allAnswered
                  ? "bg-[#FEF08A] text-[#2A160B]"
                  : "bg-[#E3B261]/20 text-[#F6D78F]"
              }`}
            >
              <KeyRound size={12} />
              <span>
                {answeredCount}/{total}
              </span>
            </span>
          </div>
        </div>

        {/* Main Vault Body: Fixed Pyramid Sidebar + Radial 4-Corner Chamber */}
        <div className="relative z-20 flex-1 p-5 sm:p-7 flex flex-col lg:flex-row gap-5 items-stretch">
          {/* Left: Pyramid Monument Sidebar */}
          <aside className="relative shrink-0 w-full lg:w-[252px] rounded-2xl bg-black/30 border border-[#E3B261]/25 p-4 sm:p-5 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="text-center space-y-1">
                <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#E3B261]">
                  {language === "fil" ? "Piramide ng Karunungan" : "Pyramid of Knowledge"}
                </span>
                <p className="text-[11px] text-[#F8EDE5]/70">
                  {language === "fil"
                    ? "Umakyat nang sunod-sunod mula Antas I."
                    : "Ascend step-by-step from Tier I."}
                </p>
              </div>

              {/* Stepped Pyramid (Staggered Entrance) */}
              <div className="flex flex-col-reverse items-center gap-2.5 py-2.5 px-1">
                {PYRAMID_TIERS.map((tier, idx) => {
                  const q = bank.questions[idx];
                  const isLit = selectedAnswers[q.id] !== undefined;
                  const isCurrent = idx === currentIdx;
                  const reachable = isTierReachable(idx);
                  const isApex = idx === 4;

                  return (
                    <button
                      key={q.id}
                      type="button"
                      disabled={!reachable}
                      onClick={() => {
                        if (!reachable) return;
                        setCurrentIdx(idx);
                        setShowHint(false);
                      }}
                      title={
                        !reachable
                          ? language === "fil"
                            ? "Sagutin muna ang naunang antas"
                            : "Answer the previous tier first"
                          : `Tier ${tier.label}`
                      }
                      style={{ animationDelay: `${idx * 75}ms` }}
                      className={`ks-card-reveal whitespace-nowrap ${tier.widthClass} h-11 px-3 rounded-xl border-2 font-mono text-xs font-bold flex items-center justify-center gap-1.5 transition-all duration-300 ${
                        !reachable
                          ? "bg-[#24160B]/60 border-[#B8823A]/20 text-[#E3B261]/35 cursor-not-allowed"
                          : isCurrent
                            ? "bg-gradient-to-r from-[#FEF08A] via-[#FDE047] to-[#E3B261] border-white text-[#2A160B] shadow-lg shadow-[#FDE047]/30 scale-[1.03] cursor-pointer"
                            : isLit
                              ? "bg-gradient-to-r from-[#B8823A] to-[#D49B42] border-[#F6D78F]/75 text-[#2A160B] shadow-md cursor-pointer"
                              : "bg-[#3A2515]/85 border-[#E3B261]/55 text-[#FEF08A] hover:border-[#FEF08A] cursor-pointer"
                      } ${isApex ? "rounded-t-2xl" : ""}`}
                    >
                      {isLit ? (
                        <CheckCircle2 size={13} className="shrink-0" />
                      ) : !reachable ? (
                        <Lock size={12} className="shrink-0" />
                      ) : !unlockedTiers.includes(idx) ? (
                        <KeyRound size={12} className="shrink-0" />
                      ) : null}
                      <span>
                        {language === "fil" ? `Antas ${tier.label}` : `Tier ${tier.label}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-3 border-t border-[#E3B261]/15 text-center">
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#E3B261]/75">
                {answeredCount}/{total}{" "}
                {language === "fil" ? "Antas Nabuksan" : "Tiers Lit"}
              </span>
            </div>
          </aside>

          {/* Right: Pre-Question Tomb Puzzle OR Radial 4-Corner Chamber Arena */}
          <div className="flex-1 min-w-0 flex flex-col justify-between gap-5">
            {!isCurrentTierUnlocked ? (
              <div className="flex-1 min-h-[420px] flex flex-col justify-center">
                <PyramidVaultPuzzle
                  key={`egypt-puzzle-${currentIdx}`}
                  tierLabel={PYRAMID_TIERS[currentIdx].label}
                  onUnlocked={() => handleUnlockTier(currentIdx)}
                />
              </div>
            ) : (
              /* Radial 4-Corner Chamber Layout:
                 Row 1 (Desktop): [Choice A (Top-Left)]         [Choice B (Top-Right)]
                 Row 2 (Center):             [Question Altar + Golden Solar Key]
                 Row 3 (Desktop): [Choice C (Bottom-Left)]      [Choice D (Bottom-Right)] */
              <div className="flex-1 flex flex-col justify-between gap-4 ks-fade-in">
                {/* Top Corners: A (Top-Left) & B (Top-Right) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-5">
                  {renderCornerCartouche(0)}
                  {renderCornerCartouche(1)}
                </div>

                {/* Center Question Altar + Draggable Golden Solar Key */}
                <div className="relative mx-auto w-full max-w-2xl rounded-3xl bg-[#FBF4E9] text-[#2A160B] p-5 sm:p-6 border-2 border-[#E3B261]/65 shadow-2xl space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#8C5E28]/14 px-3 py-1 text-xs font-mono font-bold text-[#8C5E28]">
                      {language === "fil"
                        ? `Antas ${PYRAMID_TIERS[currentIdx].label} · Tanong ${currentIdx + 1} / ${total}`
                        : `Tier ${PYRAMID_TIERS[currentIdx].label} · Question ${currentIdx + 1} / ${total}`}
                    </span>

                    {question.hint && (
                      <button
                        type="button"
                        onClick={() => setShowHint((p) => !p)}
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#8C5E28] hover:text-[#2A160B] cursor-pointer"
                      >
                        <HelpCircle size={13} />
                        <span>{language === "fil" ? "Pahiwatig" : "Oracle Hint"}</span>
                      </button>
                    )}
                  </div>

                  <h2 className="font-display text-lg sm:text-2xl font-bold text-[#2A160B] leading-snug text-center">
                    {pick(question.prompt)}
                  </h2>

                  {showHint && question.hint && (
                    <div className="rounded-xl bg-[#FDF2E3] border border-[#B8823A]/40 px-4 py-2 text-xs sm:text-sm font-medium text-[#4C2C17] text-center">
                      {pick(question.hint)}
                    </div>
                  )}

                  {/* Center Golden Solar Key Pedestal */}
                  <div className="pt-1 flex flex-col items-center gap-1.5">
                    <div
                      ref={keyOriginRef}
                      role="button"
                      tabIndex={0}
                      aria-label={language === "fil" ? "Susi ng Araw" : "Golden Solar Key"}
                      onPointerDown={handleKeyPointerDown}
                      className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 border-2 font-bold text-xs sm:text-sm shadow-lg select-none touch-none transition-all ${
                        keyDrag || keyFlight
                          ? "opacity-30 scale-95 border-dashed border-[#B8823A] bg-[#F5E6D3] text-[#8C5E28]"
                          : "border-[#FEF08A] bg-gradient-to-b from-[#FEF08A] via-[#E3B261] to-[#B8823A] text-[#2A160B] hover:scale-105 cursor-grab active:cursor-grabbing"
                      }`}
                    >
                      <KeyRound size={15} />
                      <span>{language === "fil" ? "Susi ng Araw" : "Solar Key"}</span>
                    </div>
                    <span className="text-[11px] font-medium text-[#6D481B]/75">
                      {language === "fil"
                        ? "Itutok sa mga sulok upang basahin ang hieroglyphics, saka i-drag ang susi o pindutin"
                        : "Hover the corners to decipher the hieroglyphs, then drag the key or click"}
                    </span>
                  </div>
                </div>

                {/* Bottom Corners: C (Bottom-Left) & D (Bottom-Right) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-5">
                  {renderCornerCartouche(2)}
                  {renderCornerCartouche(3)}
                </div>
              </div>
            )}

            {/* Vault Chamber Footer Controls */}
            <div className="pt-3 border-t border-[#E3B261]/20 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => {
                  setCurrentIdx((i) => Math.max(0, i - 1));
                  setShowHint(false);
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E3B261]/35 bg-white/8 hover:bg-white/15 px-4 py-2 text-xs sm:text-sm font-bold text-[#FBF4EE] disabled:opacity-35 disabled:cursor-not-allowed transition cursor-pointer"
              >
                <ArrowLeft size={15} />
                <span>{t.quiz.prevQuestion}</span>
              </button>

              <span className="text-xs font-mono text-[#E3B261]/85">
                {answeredCount}/{total}{" "}
                {language === "fil" ? "antas nabuksan" : "tiers lit"}
              </span>

              {currentIdx < total - 1 ? (
                <button
                  type="button"
                  disabled={!canAdvanceNext}
                  onClick={() => {
                    if (!canAdvanceNext) return;
                    setCurrentIdx((i) => Math.min(total - 1, i + 1));
                    setShowHint(false);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#E3B261] hover:bg-[#F6D78F] text-[#2A160B] px-5 py-2 text-xs sm:text-sm font-bold shadow-md disabled:opacity-35 disabled:cursor-not-allowed transition cursor-pointer"
                >
                  <span>
                    {language === "fil"
                      ? `Umakyat sa Antas ${PYRAMID_TIERS[currentIdx + 1].label}`
                      : `Ascend to Tier ${PYRAMID_TIERS[currentIdx + 1].label}`}
                  </span>
                  <ArrowRight size={15} />
                </button>
              ) : (
                <button
                  type="button"
                  disabled={!allAnswered}
                  onClick={handleSubmit}
                  className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#FEF08A] via-[#FDE047] to-[#E3B261] hover:brightness-105 text-[#2A160B] px-6 py-2.5 text-xs sm:text-sm font-bold shadow-lg disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
                >
                  <Send size={14} />
                  <span>{t.quiz.submitQuiz}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Solid Held Golden Solar Key during Drag */}
      {keyDrag &&
        createPortal(
          <div
            aria-hidden="true"
            className="pointer-events-none fixed z-[90] inline-flex items-center gap-2 rounded-full px-4 py-2 border-2 border-[#FEF08A] bg-gradient-to-b from-[#FEF08A] via-[#E3B261] to-[#B8823A] text-[#2A160B] font-bold text-xs shadow-2xl"
            style={{
              left: keyDrag.x,
              top: keyDrag.y,
              transform: "translate(-50%, -50%) scale(1.1)",
            }}
          >
            <KeyRound size={15} />
            <span>{language === "fil" ? "Susi ng Araw" : "Solar Key"}</span>
          </div>,
          document.body
        )}

      {/* Smooth Portal Flying Solar Key when Clicking a Corner Cartouche */}
      {keyFlight &&
        createPortal(
          <div
            aria-hidden="true"
            className="pointer-events-none fixed z-[90] inline-flex items-center gap-2 rounded-full px-4 py-2 border-2 border-[#FEF08A] bg-gradient-to-b from-[#FEF08A] via-[#E3B261] to-[#B8823A] text-[#2A160B] font-bold text-xs shadow-2xl"
            style={{
              left: keyFlight.active ? keyFlight.toX : keyFlight.fromX,
              top: keyFlight.active ? keyFlight.toY : keyFlight.fromY,
              transform: "translate(-50%, -50%) scale(1.06)",
              transition:
                "left 240ms cubic-bezier(0.22, 1, 0.36, 1), top 240ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <KeyRound size={15} />
            <span>{language === "fil" ? "Susi ng Araw" : "Solar Key"}</span>
          </div>,
          document.body
        )}

      <QuizExitModal
        open={blocker.state === "blocked"}
        onStay={() => blocker.reset?.()}
        onLeave={() => blocker.proceed?.()}
      />
    </div>
  );
}

export default AncientEgyptQuiz;
