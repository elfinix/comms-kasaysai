import { useEffect, useState } from "react";
import { Check, CheckCircle2, Clock, Copy, KeyRound, Loader2, Trophy } from "lucide-react";
import { normalizeDefaultPassword, useData } from "../../../../context/DataContext";
import { useLanguage } from "../../../../context/LanguageContext";
import { ACHIEVEMENTS, LESSON_ORDER } from "../../../../services/achievementEngine";
import { LESSONS_BY_SLUG } from "../../../../services/lessonsData";
import { formatFullName } from "../../../../services/pdfExportService";
import type { StudentProgressRecord, StudentUser } from "../../../../services/types";
import Modal from "../../../../components/common/Modal";

interface StudentDetailModalProps {
  student: StudentUser | null;
  progress: StudentProgressRecord | undefined;
  onClose: () => void;
}

function StudentDetailModal({
  student,
  progress,
  onClose,
}: StudentDetailModalProps) {
  const { resetStudentPassword } = useData();
  const { t, pick, language } = useLanguage();
  const [confirmingReset, setConfirmingReset] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [resetError, setResetError] = useState<string | null>(null);
  const [resetResult, setResetResult] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setConfirmingReset(false);
    setResetting(false);
    setResetError(null);
    setResetResult(null);
    setCopied(false);
  }, [student?.lrn]);

  const handleReset = async () => {
    if (!student || resetting) return;
    setResetError(null);
    setResetting(true);
    try {
      const res = await resetStudentPassword(student.lrn);
      if (res.ok && res.data) {
        setResetResult(res.data.newPassword);
        setConfirmingReset(false);
      } else {
        setResetError(res.error ?? "Failed to reset student password.");
      }
    } finally {
      setResetting(false);
    }
  };

  const handleCopy = async () => {
    if (!resetResult) return;
    await navigator.clipboard?.writeText(resetResult);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const genderLabel = student
    ? student.gender.charAt(0).toUpperCase() + student.gender.slice(1)
    : "";

  return (
    <Modal
      open={Boolean(student)}
      onClose={onClose}
      title={student ? formatFullName(student) : ""}
      subtitle={
        student ? `LRN: ${student.lrn} · ${genderLabel}` : undefined
      }
      maxWidth="lg"
    >
      {student && (
        <div className="space-y-5">
          {/* Balanced KPI Summary */}
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="rounded-2xl bg-white border border-[#4C2C17]/12 p-3.5">
              <p className="font-display text-2xl font-bold text-[#016180] tabular-nums">
                {progress?.completedLessons.length ?? 0} / {LESSON_ORDER.length}
              </p>
              <p className="text-[11px] font-semibold text-[#4C2C17]/65 mt-0.5">
                {t.student.lessonsCompleted}
              </p>
            </div>
            <div className="rounded-2xl bg-white border border-[#4C2C17]/12 p-3.5">
              <p className="font-display text-2xl font-bold text-[#8C5C47] tabular-nums">
                {progress?.unlockedAchievements.length ?? 0} / {ACHIEVEMENTS.length}
              </p>
              <p className="text-[11px] font-semibold text-[#4C2C17]/65 mt-0.5">
                {t.nav.awards}
              </p>
            </div>
            <div className="rounded-2xl bg-white border border-[#4C2C17]/12 p-3.5">
              <p className="font-display text-2xl font-bold text-[#4C2C17] tabular-nums">
                {Object.keys(progress?.reflections ?? {}).length}
              </p>
              <p className="text-[11px] font-semibold text-[#4C2C17]/65 mt-0.5">
                KAI Reflections
              </p>
            </div>
          </div>

          {/* Lesson & Quiz Breakdown */}
          <div className="rounded-2xl bg-white border border-[#4C2C17]/12 overflow-hidden">
            <div className="px-4 py-2.5 bg-[#016180]/[0.08] border-b border-[#4C2C17]/10 text-[11px] font-bold text-[#016180] uppercase tracking-[0.14em]">
              Lesson & Quiz Status
            </div>
            <div className="divide-y divide-[#4C2C17]/10 text-xs sm:text-sm">
              {LESSON_ORDER.map((slug) => {
                const lesson = LESSONS_BY_SLUG[slug];
                const done = progress?.completedLessons.includes(slug);
                const opened = progress?.openedLessons?.includes(slug) ?? false;
                const attempt =
                  slug === "introduction"
                    ? undefined
                    : progress?.quizAttempts[slug];

                return (
                  <div
                    key={slug}
                    className="px-4 py-3 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="w-7 h-7 rounded-lg font-display text-[11px] font-bold text-[#FBF4EE] inline-flex items-center justify-center shrink-0"
                        style={{ backgroundColor: lesson.accentColor }}
                      >
                        {lesson.order === 0 ? "00" : `0${lesson.order}`}
                      </span>
                      <span className="font-semibold text-[#4C2C17] truncate">
                        {pick(lesson.title)}
                      </span>
                    </div>

                    {slug === "introduction" ? (
                      done ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#E7F5EE] text-[#1E7A56] px-2.5 py-0.5 text-[11px] font-bold shrink-0">
                          <CheckCircle2 size={12} />
                          Completed
                        </span>
                      ) : opened ? (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#E3B261]/55 bg-[#FDF2E3] text-[#9E6B24] px-2.5 py-0.5 text-[11px] font-bold shrink-0">
                          <Clock size={11} />
                          Pending
                        </span>
                      ) : (
                        <span className="rounded-full bg-[#4C2C17]/[0.06] text-[#4C2C17]/55 px-2.5 py-0.5 text-[11px] font-semibold shrink-0">
                          Not Started
                        </span>
                      )
                    ) : attempt ? (
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-mono font-bold shrink-0 ${
                          attempt.percentage === 100
                            ? "border-[#CA8A04] bg-gradient-to-r from-[#FEF08A] via-[#FDE047] to-[#FACC15] text-[#2A160B]"
                            : "border-[#E3B261]/55 bg-[#FDF2E3] text-[#9E6B24]"
                        }`}
                      >
                        <Trophy size={11} />
                        {attempt.score}/{attempt.totalQuestions} ({attempt.percentage}%)
                      </span>
                    ) : opened ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#E3B261]/55 bg-[#FDF2E3] text-[#9E6B24] px-2.5 py-0.5 text-[11px] font-bold shrink-0">
                        <Clock size={11} />
                        Pending
                      </span>
                    ) : (
                      <span className="rounded-full bg-[#4C2C17]/[0.06] text-[#4C2C17]/55 px-2.5 py-0.5 text-[11px] font-semibold shrink-0">
                        Not Taken
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Password Reset Card */}
          <div className="rounded-2xl bg-white border border-[#8C5C47]/30 p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-bold text-[#4C2C17]">
                <KeyRound size={16} className="text-[#8C5C47]" />
                <span>{t.instructor.resetPassword}</span>
              </div>
              <span className="rounded-full bg-[#F8EDE5] px-2.5 py-0.5 text-[11px] font-mono text-[#4C2C17]/70">
                Default: {normalizeDefaultPassword(student.lastName, student.lrn)}
              </span>
            </div>

            {resetResult ? (
              <div className="rounded-xl bg-[#E7F5EE] border border-[#1E7A56]/30 p-3 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold text-[#1E7A56]">
                    {language === "fil"
                      ? "Na-reset na ang password!"
                      : "Password has been reset!"}
                  </p>
                  <p className="font-mono text-sm font-bold text-[#4C2C17] mt-0.5">
                    {resetResult}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1 rounded-full bg-[#1E7A56] text-white px-3.5 py-1.5 text-xs font-bold"
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copied ? "Copied" : "Copy"}</span>
                </button>
              </div>
            ) : confirmingReset ? (
              <div className="space-y-3">
                <p className="text-xs text-[#4C2C17]/80">
                  {t.instructor.resetPasswordConfirm}
                </p>
                {resetError && (
                  <p className="rounded-lg bg-[#FCEAEA] border border-[#B83B3B]/25 px-3 py-2 text-xs font-semibold text-[#B83B3B]">
                    {resetError}
                  </p>
                )}
                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    disabled={resetting}
                    onClick={() => {
                      setConfirmingReset(false);
                      setResetError(null);
                    }}
                    className="rounded-full border border-[#4C2C17]/20 bg-white px-4 py-2 text-xs font-bold text-[#4C2C17] hover:bg-[#F8EDE5] transition-colors disabled:opacity-60"
                  >
                    {t.common.cancel}
                  </button>
                  <button
                    type="button"
                    disabled={resetting}
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#016180] hover:bg-[#0E7A9C] text-[#FBF4EE] px-4 py-2 text-xs font-bold transition-colors disabled:opacity-80 disabled:cursor-wait"
                  >
                    {resetting && <Loader2 size={13} className="animate-spin" />}
                    <span>
                      {resetting
                        ? language === "fil"
                          ? "Nire-reset..."
                          : "Resetting..."
                        : t.common.confirm}
                    </span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => setConfirmingReset(true)}
                  className="w-full inline-flex items-center justify-center gap-1.5 rounded-full bg-[#4C2C17] hover:bg-[#016180] text-[#FBF4EE] px-5 py-2.5 text-xs sm:text-sm font-bold transition-colors"
                >
                  <KeyRound size={14} />
                  <span>{t.instructor.resetPassword}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </Modal>
  );
}

export default StudentDetailModal;
