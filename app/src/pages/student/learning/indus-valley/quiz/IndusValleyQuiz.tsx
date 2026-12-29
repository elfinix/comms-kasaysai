import { useEffect, useRef, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import {
  CheckCircle2,
  Clock,
  Compass,
  Droplets,
  HelpCircle,
  Lock,
  RotateCcw,
  RotateCw,
  Send,
  X,
} from "lucide-react";
import { useAuth } from "../../../../../context/AuthContext";
import { useData } from "../../../../../context/DataContext";
import { useLanguage } from "../../../../../context/LanguageContext";
import { useQuizGuard } from "../../../../../hooks/useQuizGuard";
import { isLessonUnlocked } from "../../../../../services/achievementEngine";
import { QUIZ_BANKS } from "../../../../../services/quizData";
import QuizExitModal from "../../../../../components/quiz/QuizExitModal";
import DrainageMiniChallenge from "./DrainageMiniChallenge";
import MohenjoDaroGrid3D, { type SectorStatus } from "./MohenjoDaroGrid3D";

const SECTOR_NAMES = [
  { en: "Indus River Gate", fil: "Tarangkahan ng Ilog Indus" },
  { en: "Twin Cities Quarter", fil: "Distrito ng Harappa at Mohenjo-Daro" },
  { en: "Granary Terrace", fil: "Bodega at Sakahan" },
  { en: "Planned Street Grid", fil: "Planadong Kalsada" },
  { en: "Great Bath Citadel", fil: "Great Bath at Citadel" },
];

function IndusValleyQuiz() {
  const { studentUser } = useAuth();
  const { getStudentProgress, submitQuizAttempt } = useData();
  const { pick, t, language } = useLanguage();
  const navigate = useNavigate();

  const bank = QUIZ_BANKS["indus-valley"];
  const total = bank.questions.length;

  const [activeSector, setActiveSector] = useState<number | null>(null);
  const [unlockedSectors, setUnlockedSectors] = useState<number[]>([]);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [showHint, setShowHint] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const rotateDeltaRef = useRef(0);

  const progress = studentUser ? getStudentProgress(studentUser.lrn) : null;
  const alreadyCompleted = Boolean(progress?.quizAttempts["indus-valley"]);
  const unlocked = progress
    ? isLessonUnlocked("indus-valley", progress.completedLessons)
    : false;

  const blocker = useQuizGuard(!submitted && !alreadyCompleted && unlocked);

  useEffect(() => {
    if (submitted || alreadyCompleted) return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [submitted, alreadyCompleted]);

  if (!studentUser) return null;
  if (!unlocked) return <Navigate to="/student/learning" replace />;
  if (alreadyCompleted && !submitted) {
    return (
      <Navigate to="/student/learning/indus-valley/quiz/results" replace />
    );
  }

  const statuses: SectorStatus[] = bank.questions.map((q, idx) => {
    if (selectedAnswers[q.id] !== undefined) return "answered";
    if (unlockedSectors.includes(idx)) return "unlocked";
    return "locked";
  });

  const answeredCount = Object.keys(selectedAnswers).length;
  const allAnswered = answeredCount === total;

  const openSector = (idx: number) => {
    setActiveSector(idx);
    setShowHint(false);
  };

  const handleSectorChallengeSolved = (idx: number) => {
    setUnlockedSectors((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
  };

  const handleAnswerChoice = (questionId: string, choiceIdx: number) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: choiceIdx,
    }));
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
      id: `att-${studentUser.lrn}-indus-valley-${Date.now()}`,
      studentLrn: studentUser.lrn,
      lessonSlug: "indus-valley",
      answers: answerRecords,
      score,
      totalQuestions: total,
      percentage,
      durationSeconds: Math.max(1, elapsedSeconds),
      completedAt: new Date().toISOString(),
    });

    navigate("/student/learning/indus-valley/quiz/results", {
      replace: true,
      state: { newlyUnlocked: res.data?.newlyUnlocked ?? [] },
    });
  };

  const formatTimer = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const rem = sec % 60;
    return `${String(mins).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
  };

  const activeQuestion = activeSector !== null ? bank.questions[activeSector] : null;
  const activeSectorUnlocked =
    activeSector !== null &&
    (unlockedSectors.includes(activeSector) ||
      (activeQuestion && selectedAnswers[activeQuestion.id] !== undefined));

  return (
    <div className="space-y-4 ks-fade-in">
      {/* Full-Stage 3D Mohenjo-Daro Diorama Console (fills viewport cleanly) */}
      <div
        className="relative overflow-hidden rounded-3xl border border-[#7CC7DF]/25 shadow-2xl text-[#F0F8FC] min-h-[calc(100vh-5.5rem)] flex flex-col"
        style={{
          backgroundColor: "#0F2535",
          backgroundImage:
            "radial-gradient(circle at 50% 35%, rgba(74, 140, 176, 0.28) 0%, rgba(15, 37, 53, 0.96) 72%), linear-gradient(rgba(124, 199, 223, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(124, 199, 223, 0.05) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 28px 28px, 28px 28px",
        }}
      >
        {/* Top Floating HUD Bar */}
        <div className="relative z-20 px-4 sm:px-6 pt-4 sm:pt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#7CC7DF]/18 border border-[#7CC7DF]/35 px-3 py-1 text-xs font-mono font-bold text-[#CBEBF7]">
              <Compass size={13} className="text-[#E3B261]" />
              <span>{pick(bank.mechanicBadge)}</span>
            </span>
            <h1 className="font-display text-lg sm:text-xl font-bold text-white">
              {language === "fil"
                ? "3D Grid ng Mohenjo-Daro"
                : "Mohenjo-Daro 3D Grid"}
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
                  : "bg-white/10 text-[#CBEBF7]"
              }`}
            >
              <Droplets size={12} />
              <span>
                {answeredCount}/{total}
              </span>
            </span>
          </div>
        </div>

        {/* Subtitle Instruction */}
        <p className="relative z-20 px-4 sm:px-6 mt-1.5 text-xs text-[#CBEBF7]/80">
          {language === "fil"
            ? "I-drag upang paikutin ang 3D lungsod. Pindutin ang bawat sektor, ihanay ang kanal, at sagutin ang 5 tanong."
            : "Drag to rotate the 3D city. Click each glowing district, align its drainage conduit, and answer all 5 sectors."}
        </p>

        {/* Interactive 3D Rotating City Grid Canvas (fills entire stage height) */}
        <div className="relative z-10 flex-1 min-h-[400px]">
          <MohenjoDaroGrid3D
            statuses={statuses}
            selectedSector={activeSector}
            onSelectSector={openSector}
            rotateDeltaRef={rotateDeltaRef}
          />

          {/* Quick Orbit Controls (Bottom-Left of 3D Stage) */}
          <div className="absolute bottom-3 left-4 z-20 flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                rotateDeltaRef.current -= Math.PI / 4;
              }}
              aria-label="Rotate left"
              className="w-9 h-9 rounded-full bg-black/45 hover:bg-[#016180] border border-white/15 text-[#F0F8FC] inline-flex items-center justify-center backdrop-blur-xs transition cursor-pointer"
            >
              <RotateCcw size={15} />
            </button>
            <button
              type="button"
              onClick={() => {
                rotateDeltaRef.current += Math.PI / 4;
              }}
              aria-label="Rotate right"
              className="w-9 h-9 rounded-full bg-black/45 hover:bg-[#016180] border border-white/15 text-[#F0F8FC] inline-flex items-center justify-center backdrop-blur-xs transition cursor-pointer"
            >
              <RotateCw size={15} />
            </button>
          </div>

          {/* Floating Submit CTA once all 5 sectors are answered */}
          {allAnswered && activeSector === null && (
            <div className="absolute bottom-3 right-4 z-20 ks-fade-in">
              <button
                type="button"
                onClick={handleSubmit}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E3B261] to-[#F0C878] hover:from-[#F6D78F] hover:to-[#E3B261] text-[#2A160B] px-6 py-2.5 text-sm font-bold shadow-xl transition cursor-pointer"
              >
                <Send size={15} />
                <span>{t.quiz.submitQuiz}</span>
              </button>
            </div>
          )}
        </div>

        {/* Bottom Interactive Sector Dock (Works seamlessly on Desktop & Mobile) */}
        <div className="relative z-20 px-4 sm:px-6 pb-5 pt-2 border-t border-white/10 bg-black/20">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {bank.questions.map((q, idx) => {
              const status = statuses[idx];
              const isSelected = activeSector === idx;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => openSector(idx)}
                  className={`rounded-2xl px-3 py-2.5 text-left border transition-all duration-200 flex items-center gap-2.5 cursor-pointer ${
                    isSelected
                      ? "bg-[#F8EDE5] text-[#142F42] border-white shadow-md"
                      : status === "answered"
                        ? "bg-[#1E7A56]/30 text-[#E7F5EE] border-[#34D399]/45 hover:bg-[#1E7A56]/45"
                        : status === "unlocked"
                          ? "bg-[#016180]/45 text-[#F0F8FC] border-[#7CC7DF]/50 hover:bg-[#016180]/65"
                          : "bg-white/6 text-[#CBEBF7]/85 border-white/12 hover:bg-white/14 hover:border-[#E3B261]/50"
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-lg font-mono text-xs font-bold inline-flex items-center justify-center shrink-0 ${
                      isSelected
                        ? "bg-[#142F42] text-[#E3B261]"
                        : status === "answered"
                          ? "bg-[#34D399] text-[#0F2535]"
                          : status === "unlocked"
                            ? "bg-[#7CC7DF] text-[#0F2535]"
                            : "bg-[#E3B261]/20 text-[#E3B261]"
                    }`}
                  >
                    {status === "answered" ? (
                      <CheckCircle2 size={14} />
                    ) : status === "locked" ? (
                      <Lock size={12} />
                    ) : (
                      idx + 1
                    )}
                  </span>
                  <div className="min-w-0">
                    <span className="block font-mono text-[9px] uppercase tracking-wider opacity-75">
                      {language === "fil" ? `Sektor 0${idx + 1}` : `Sector 0${idx + 1}`}
                    </span>
                    <span className="block text-[11px] font-bold leading-tight truncate">
                      {pick(SECTOR_NAMES[idx])}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Floating Sector Overlay (Pre-Question Drainage Challenge → Question) */}
        {activeSector !== null && activeQuestion && (
          <div
            className="absolute inset-0 z-30 flex items-center justify-center p-4 sm:p-6 bg-[#0B1C29]/78 backdrop-blur-sm ks-fade-in"
            onClick={() => setActiveSector(null)}
          >
            <div
              className="w-full max-w-xl rounded-3xl bg-[#F8FBFD] text-[#142F42] shadow-2xl border border-[#7CC7DF]/40 overflow-hidden max-h-full flex flex-col ks-card-reveal"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Overlay Header */}
              <div className="px-5 py-3.5 bg-[#142F42] text-[#F0F8FC] flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="rounded-full bg-[#E3B261] text-[#142F42] px-2.5 py-0.5 font-mono text-[11px] font-bold shrink-0">
                    0{activeSector + 1} / 0{total}
                  </span>
                  <span className="text-xs sm:text-sm font-bold truncate">
                    {pick(SECTOR_NAMES[activeSector])}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveSector(null)}
                  aria-label="Close sector"
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center transition cursor-pointer shrink-0"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="p-5 sm:p-6 overflow-y-auto space-y-4">
                {!activeSectorUnlocked ? (
                  <DrainageMiniChallenge
                    key={`challenge-${activeSector}`}
                    sectorIndex={activeSector}
                    sectorName={pick(SECTOR_NAMES[activeSector])}
                    onSolved={() => handleSectorChallengeSolved(activeSector)}
                  />
                ) : (
                  <div className="space-y-4 ks-fade-in">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#016180]">
                        {t.quiz.questionOf} {activeSector + 1} / {total}
                      </span>
                      {activeQuestion.hint && (
                        <button
                          type="button"
                          onClick={() => setShowHint((p) => !p)}
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#2D6485] hover:text-[#142F42] cursor-pointer"
                        >
                          <HelpCircle size={13} />
                          <span>{language === "fil" ? "Pahiwatig" : "Hint"}</span>
                        </button>
                      )}
                    </div>

                    <h2 className="font-display text-lg sm:text-xl font-bold text-[#142F42] leading-snug">
                      {pick(activeQuestion.prompt)}
                    </h2>

                    {showHint && activeQuestion.hint && (
                      <div className="rounded-xl bg-[#EBF5FA] border border-[#4A8CB0]/35 px-3.5 py-2.5 text-xs font-medium text-[#142F42]">
                        {pick(activeQuestion.hint)}
                      </div>
                    )}

                    <div className="space-y-2.5">
                      {activeQuestion.choices.map((choice, cIdx) => {
                        const letter = String.fromCharCode(65 + cIdx);
                        const isPicked = selectedAnswers[activeQuestion.id] === cIdx;
                        return (
                          <button
                            key={cIdx}
                            type="button"
                            onClick={() => handleAnswerChoice(activeQuestion.id, cIdx)}
                            className={`w-full text-left rounded-2xl p-3.5 border-2 transition-all flex items-center gap-3 cursor-pointer ${
                              isPicked
                                ? "bg-[#016180] text-white border-[#016180] shadow-md"
                                : "bg-white text-[#142F42] border-[#4A8CB0]/25 hover:border-[#016180] hover:bg-[#F2F8FB]"
                            }`}
                          >
                            <span
                              className={`w-7 h-7 rounded-lg font-mono text-xs font-bold inline-flex items-center justify-center shrink-0 ${
                                isPicked
                                  ? "bg-[#E3B261] text-[#142F42]"
                                  : "bg-[#1E4660]/10 text-[#1E4660]"
                              }`}
                            >
                              {letter}
                            </span>
                            <span className="text-sm font-semibold leading-snug">
                              {pick(choice)}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="pt-2 flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setActiveSector(null)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#142F42] hover:bg-[#016180] text-white px-5 py-2 text-xs sm:text-sm font-bold transition cursor-pointer"
                      >
                        <CheckCircle2 size={14} />
                        <span>
                          {selectedAnswers[activeQuestion.id] !== undefined
                            ? language === "fil"
                              ? "Bumalik sa 3D Grid"
                              : "Return to 3D Grid"
                            : language === "fil"
                              ? "Isara"
                              : "Back to Grid"}
                        </span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      <QuizExitModal
        open={blocker.state === "blocked"}
        onStay={() => blocker.reset?.()}
        onLeave={() => blocker.proceed?.()}
      />
    </div>
  );
}

export default IndusValleyQuiz;
