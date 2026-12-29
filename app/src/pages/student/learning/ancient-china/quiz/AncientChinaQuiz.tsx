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
  Send,
  Shield,
  Stamp,
} from "lucide-react";
import { useAuth } from "../../../../../context/AuthContext";
import { useData } from "../../../../../context/DataContext";
import { useLanguage } from "../../../../../context/LanguageContext";
import { useQuizGuard } from "../../../../../hooks/useQuizGuard";
import { isLessonUnlocked } from "../../../../../services/achievementEngine";
import { QUIZ_BANKS } from "../../../../../services/quizData";
import QuizExitModal from "../../../../../components/quiz/QuizExitModal";

interface SealDragState {
  x: number;
  y: number;
  hoveredIdx: number | null;
}

const DIKE_ROMAN = ["I", "II", "III", "IV", "V"];

function AncientChinaQuiz() {
  const { studentUser } = useAuth();
  const { getStudentProgress, submitQuizAttempt } = useData();
  const { pick, t, language } = useLanguage();
  const navigate = useNavigate();

  const bank = QUIZ_BANKS["ancient-china"];
  const total = bank.questions.length;

  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [showHint, setShowHint] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [sealDrag, setSealDrag] = useState<SealDragState | null>(null);
  const [stampPulseKey, setStampPulseKey] = useState(0);

  const slipRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const progress = studentUser ? getStudentProgress(studentUser.lrn) : null;
  const alreadyCompleted = Boolean(progress?.quizAttempts["ancient-china"]);
  const unlocked = progress
    ? isLessonUnlocked("ancient-china", progress.completedLessons)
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
    setStampPulseKey(0);
  }, [currentIdx]);

  if (!studentUser) return null;
  if (!unlocked) return <Navigate to="/student/learning" replace />;
  if (alreadyCompleted && !submitted) {
    return (
      <Navigate to="/student/learning/ancient-china/quiz/results" replace />
    );
  }

  const question = bank.questions[currentIdx];
  const answeredCount = Object.keys(selectedAnswers).length;
  const allAnswered = answeredCount === total;
  const currentSelection = selectedAnswers[question.id];

  const stampSlip = (choiceIdx: number) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [question.id]: choiceIdx,
    }));
    setStampPulseKey((k) => k + 1);
  };

  const findHoveredSlip = (x: number, y: number): number | null => {
    for (let i = 0; i < question.choices.length; i++) {
      const el = slipRefs.current[i];
      if (!el) continue;
      const r = el.getBoundingClientRect();
      if (x >= r.left - 8 && x <= r.right + 8 && y >= r.top - 8 && y <= r.bottom + 8) {
        return i;
      }
    }
    return null;
  };

  // Solid pointer drag of the Vermilion Imperial Seal onto any Bamboo Slip
  const handleSealPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.preventDefault();

    setSealDrag({
      x: e.clientX,
      y: e.clientY,
      hoveredIdx: findHoveredSlip(e.clientX, e.clientY),
    });

    const onMove = (ev: PointerEvent) => {
      setSealDrag({
        x: ev.clientX,
        y: ev.clientY,
        hoveredIdx: findHoveredSlip(ev.clientX, ev.clientY),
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
      const targetIdx = findHoveredSlip(ev.clientX, ev.clientY);
      setSealDrag(null);
      if (targetIdx !== null) {
        stampSlip(targetIdx);
      }
    };

    const onCancel = () => {
      cleanup();
      setSealDrag(null);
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
      id: `att-${studentUser.lrn}-ancient-china-${Date.now()}`,
      studentLrn: studentUser.lrn,
      lessonSlug: "ancient-china",
      answers: answerRecords,
      score,
      totalQuestions: total,
      percentage,
      durationSeconds: Math.max(1, elapsedSeconds),
      completedAt: new Date().toISOString(),
    });

    navigate("/student/learning/ancient-china/quiz/results", {
      replace: true,
      state: { newlyUnlocked: res.data?.newlyUnlocked ?? [] },
    });
  };

  const formatTimer = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const rem = sec % 60;
    return `${String(mins).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
  };

  // Water level drops calmly as more dikes are built!
  const floodHeightPct = Math.max(22, 68 - answeredCount * 9);

  return (
    <div className="space-y-5 ks-fade-in">
      {/* Exclusive Imperial Huang He River & 5-Dike Defense Stage */}
      <div
        className="relative overflow-hidden rounded-3xl border-2 border-[#E3B261]/30 shadow-2xl text-[#FBF4EE]"
        style={{
          background:
            "linear-gradient(150deg, #2A1311 0%, #4A211A 52%, #331613 100%)",
        }}
      >
        {/* Top Imperial HUD */}
        <div className="relative z-20 px-5 sm:px-7 pt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#B91C1C]/40 border border-[#E3B261]/45 px-3 py-1 text-xs font-mono font-bold text-[#F6D78F]">
              <Shield size={13} className="text-[#E3B261]" />
              <span>{pick(bank.mechanicBadge)}</span>
            </span>
            <h1 className="font-display text-lg sm:text-2xl font-bold text-[#FBF4EE]">
              {pick(bank.themeTitle)}
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-black/35 border border-white/15 px-3 py-1 text-xs font-mono font-bold text-[#E3B261]">
              <Clock size={12} />
              <span>{formatTimer(elapsedSeconds)}</span>
            </span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-mono font-bold ${
                allAnswered
                  ? "bg-[#1E7A56] text-white"
                  : "bg-[#E3B261]/20 text-[#F6D78F]"
              }`}
            >
              <Shield size={12} />
              <span>
                {answeredCount}/{total}
              </span>
            </span>
          </div>
        </div>

        {/* Live Animated Huang He River & 5 Rising Stone Dikes */}
        <div className="relative mx-5 sm:mx-7 mt-4 rounded-2xl overflow-hidden border border-[#E3B261]/25 bg-[#1D0D0B] h-28 sm:h-32 flex items-end px-3 sm:px-5 pb-3 gap-2 sm:gap-3">
          {/* Flowing Yellow River (loess-tinted golden water) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 transition-all duration-700 ease-out"
            style={{
              height: `${floodHeightPct}%`,
              background: allAnswered
                ? "linear-gradient(180deg, rgba(227, 178, 97, 0.35) 0%, rgba(184, 130, 58, 0.65) 100%)"
                : "linear-gradient(180deg, rgba(212, 155, 66, 0.55) 0%, rgba(140, 92, 42, 0.85) 100%)",
            }}
          >
            <svg
              viewBox="0 0 1280 20"
              preserveAspectRatio="none"
              className="ks-wave-flow block w-[200%] h-3 -mt-2"
              style={{ "--wd": allAnswered ? "10s" : "4.5s" } as React.CSSProperties}
            >
              <path
                d="M0 10 Q160 1 320 10 T640 10 Q800 1 960 10 T1280 10 L1280 20 L0 20 Z"
                fill="#E3B261"
                fillOpacity="0.65"
              />
            </svg>
          </div>

          {/* 5 Interactive Stone Dike Gates */}
          {bank.questions.map((q, idx) => {
            const isRaised = selectedAnswers[q.id] !== undefined;
            const isCurrent = idx === currentIdx;
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => {
                  setCurrentIdx(idx);
                  setShowHint(false);
                }}
                className="relative z-10 flex-1 h-full flex flex-col justify-end items-center group cursor-pointer"
              >
                <div
                  className={`w-full rounded-t-xl border-2 border-b-0 transition-all duration-500 flex flex-col items-center justify-center px-1.5 ${
                    isRaised
                      ? isCurrent
                        ? "h-[86%] bg-gradient-to-b from-[#E3B261] to-[#B8823A] border-[#FEF08A] text-[#2A160B] shadow-lg"
                        : "h-[78%] bg-gradient-to-b from-[#7B4B36] to-[#4C2C17] border-[#E3B261]/70 text-[#FBF4EE]"
                      : isCurrent
                        ? "h-[52%] bg-[#F8EDE5] border-white text-[#3D1E1B] shadow-md"
                        : "h-[36%] bg-[#3D1E1B]/85 border-[#E3B261]/30 text-[#F6D78F]/80 hover:h-[44%]"
                  }`}
                >
                  <span className="font-display text-xs sm:text-sm font-bold leading-none">
                    {DIKE_ROMAN[idx]}
                  </span>
                  <span className="text-[9px] font-mono uppercase tracking-wider mt-0.5 flex items-center gap-0.5">
                    {isRaised && <CheckCircle2 size={10} />}
                    <span>{language === "fil" ? "Dike" : "Dike"}</span>
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Imperial Bamboo Scroll Workspace */}
        <div className="relative z-20 p-5 sm:p-7 space-y-5">
          {/* Question & Cinnabar Inkpad Row */}
          <div className="rounded-2xl bg-[#FBF4E9] text-[#2A160B] p-5 sm:p-6 border border-[#E3B261]/45 shadow-lg space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#6D3A2A]/12 px-3 py-1 text-xs font-mono font-bold text-[#6D3A2A]">
                {language === "fil"
                  ? `Dike ${DIKE_ROMAN[currentIdx]} · Tanong ${currentIdx + 1} / ${total}`
                  : `Dike ${DIKE_ROMAN[currentIdx]} · Question ${currentIdx + 1} / ${total}`}
              </span>

              {question.hint && (
                <button
                  type="button"
                  onClick={() => setShowHint((p) => !p)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#6D3A2A] hover:text-[#2A160B] cursor-pointer"
                >
                  <HelpCircle size={13} />
                  <span>{language === "fil" ? "Pahiwatig" : "Scroll Hint"}</span>
                </button>
              )}
            </div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#2A160B] leading-snug flex-1">
                {pick(question.prompt)}
              </h2>

              {/* Draggable Vermilion Imperial Jade Seal */}
              <div
                role="button"
                tabIndex={0}
                aria-label={language === "fil" ? "Selyo ng Emperador" : "Imperial Seal"}
                onPointerDown={handleSealPointerDown}
                className={`shrink-0 inline-flex items-center gap-2.5 rounded-2xl px-4 py-2.5 border-2 shadow-md select-none touch-none transition-all ${
                  sealDrag
                    ? "opacity-35 scale-95 border-dashed border-[#B91C1C] bg-[#B91C1C]/10 text-[#991B1B]"
                    : "border-[#991B1B] bg-gradient-to-b from-[#DC2626] to-[#991B1B] text-[#FEF2F2] hover:scale-105 cursor-grab active:cursor-grabbing"
                }`}
              >
                <span className="w-7 h-7 rounded-lg bg-[#FEF2F2]/18 border border-[#FEF2F2]/35 font-display text-sm font-bold inline-flex items-center justify-center">
                  印
                </span>
                <div className="text-left leading-tight">
                  <span className="block text-xs font-bold">
                    {language === "fil" ? "Selyo ng Emperador" : "Imperial Seal"}
                  </span>
                  <span className="block text-[10px] opacity-80">
                    {language === "fil" ? "I-drag sa kawayan" : "Drag onto a slip"}
                  </span>
                </div>
                <Stamp size={14} className="opacity-85" />
              </div>
            </div>

            {showHint && question.hint && (
              <div className="rounded-xl bg-[#FDF2E3] border border-[#B8823A]/35 px-4 py-2.5 text-xs sm:text-sm font-medium text-[#4C2C17]">
                {pick(question.hint)}
              </div>
            )}
          </div>

          {/* 4 Vertical Bamboo Scroll Slips (Exclusive Ancient China Layout) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {question.choices.map((choice, cIdx) => {
              const letter = String.fromCharCode(65 + cIdx);
              const isStamped = currentSelection === cIdx;
              const isHoveredBySeal = sealDrag?.hoveredIdx === cIdx;

              return (
                <button
                  key={cIdx}
                  ref={(el) => {
                    slipRefs.current[cIdx] = el;
                  }}
                  type="button"
                  onClick={() => stampSlip(cIdx)}
                  className={`group relative overflow-hidden rounded-2xl p-4 sm:p-5 border-2 transition-all duration-200 cursor-pointer flex flex-col justify-between gap-4 min-h-[148px] text-left bg-[#F5E6CD] ${
                    isStamped
                      ? "border-[#E3B261] bg-gradient-to-b from-[#F8E7C9] to-[#EBD0A4] text-[#2A160B] shadow-xl shadow-black/35 -translate-y-1"
                      : isHoveredBySeal
                        ? "border-[#EF4444] bg-gradient-to-b from-[#FFF8EC] to-[#F8E4C2] text-[#2A160B] scale-[1.03] shadow-lg"
                        : "border-[#B8823A]/45 bg-gradient-to-b from-[#F5E6CD] to-[#E6CEA6] text-[#2A160B] hover:-translate-y-1 hover:border-[#E3B261] hover:shadow-lg"
                  }`}
                >
                  {/* Decorative Horizontal Silk Binding Cords */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 top-3 h-[2px] transition-colors ${
                      isStamped ? "bg-[#B91C1C]/45" : "bg-[#6D3A2A]/20"
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 bottom-3 h-[2px] transition-colors ${
                      isStamped ? "bg-[#B91C1C]/45" : "bg-[#6D3A2A]/20"
                    }`}
                  />

                  {/* Top Slip Letter & Seal Mark */}
                  <div className="relative z-10 flex items-center justify-between gap-2 pt-1">
                    <span className="w-8 h-8 rounded-lg bg-[#3D1E1B] text-[#E3B261] font-display text-sm font-bold inline-flex items-center justify-center shadow-xs">
                      {letter}
                    </span>

                    {isStamped ? (
                      <div
                        key={`seal-${currentIdx}-${cIdx}-${stampPulseKey}`}
                        className="ks-clay-stamp w-10 h-10 rounded-lg border-2 border-[#B91C1C] bg-[#B91C1C]/12 text-[#B91C1C] font-display text-lg font-bold flex items-center justify-center rotate-[-8deg] shadow-xs"
                      >
                        印
                      </div>
                    ) : isHoveredBySeal ? (
                      <span className="rounded-full bg-[#B91C1C] text-white px-2 py-0.5 text-[10px] font-bold">
                        {language === "fil" ? "Itatak" : "Stamp"}
                      </span>
                    ) : (
                      <span className="w-7 h-7 rounded-lg border border-dashed border-[#6D3A2A]/30 text-[#6D3A2A]/30 font-display text-xs flex items-center justify-center">
                        印
                      </span>
                    )}
                  </div>

                  {/* Slip Answer Text */}
                  <p className="relative z-10 text-sm sm:text-[15px] font-bold leading-snug text-[#2A160B] pb-1">
                    {pick(choice)}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Imperial Footer Navigation */}
          <div className="pt-3 border-t border-[#E3B261]/20 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => {
                setCurrentIdx((i) => Math.max(0, i - 1));
                setShowHint(false);
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E3B261]/35 bg-white/8 hover:bg-white/15 px-4 py-2 text-xs sm:text-sm font-bold text-[#FBF4EE] disabled:opacity-35 transition cursor-pointer"
            >
              <ArrowLeft size={15} />
              <span>{t.quiz.prevQuestion}</span>
            </button>

            <span className="text-xs font-mono text-[#F6D78F]/85">
              {answeredCount}/{total}{" "}
              {language === "fil" ? "dike naitayo" : "dikes raised"}
            </span>

            {currentIdx < total - 1 ? (
              <button
                type="button"
                onClick={() => {
                  setCurrentIdx((i) => Math.min(total - 1, i + 1));
                  setShowHint(false);
                }}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#E3B261] hover:bg-[#F0C878] text-[#2A160B] px-5 py-2 text-xs sm:text-sm font-bold shadow-md transition cursor-pointer"
              >
                <span>{t.quiz.nextQuestion}</span>
                <ArrowRight size={15} />
              </button>
            ) : (
              <button
                type="button"
                disabled={!allAnswered}
                onClick={handleSubmit}
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#E3B261] to-[#F6D78F] hover:from-[#F6D78F] hover:to-[#E3B261] text-[#2A160B] px-6 py-2.5 text-xs sm:text-sm font-bold shadow-lg disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
              >
                <Send size={14} />
                <span>{t.quiz.submitQuiz}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Solid Held Vermilion Imperial Seal during Drag */}
      {sealDrag &&
        createPortal(
          <div
            aria-hidden="true"
            className="pointer-events-none fixed z-[90] w-14 h-14 rounded-2xl border-2 border-[#FEF2F2] bg-gradient-to-b from-[#DC2626] to-[#991B1B] text-[#FEF2F2] font-display text-2xl font-bold flex items-center justify-center shadow-2xl"
            style={{
              left: sealDrag.x,
              top: sealDrag.y,
              transform: "translate(-50%, -50%) rotate(-8deg) scale(1.1)",
            }}
          >
            印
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

export default AncientChinaQuiz;
