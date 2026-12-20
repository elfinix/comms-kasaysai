import { useEffect, useState } from "react";
import { Check, Copy, KeyRound } from "lucide-react";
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
  const [resetResult, setResetResult] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setConfirmingReset(false);
    setResetResult(null);
    setCopied(false);
  }, [student?.lrn]);

  const handleReset = async () => {
    if (!student) return;
    const res = await resetStudentPassword(student.lrn);
    if (res.ok && res.data) {
      setResetResult(res.data.newPassword);
      setConfirmingReset(false);
    }
  };

  const handleCopy = async () => {
    if (!resetResult) return;
    await navigator.clipboard?.writeText(resetResult);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <Modal
      open={Boolean(student)}
      onClose={onClose}
      title={student ? formatFullName(student) : ""}
      subtitle={
        student
          ? `LRN: ${student.lrn} · ${student.section} · ${student.gender}`
          : undefined
      }
      maxWidth="lg"
    >
      {student && (
        <div className="space-y-5">
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="rounded-xl bg-white border border-[#4C2C17]/10 p-3">
              <p className="font-display text-xl font-bold text-[#016180]">
                {progress?.completedLessons.length ?? 0} / {LESSON_ORDER.length}
              </p>
              <p className="text-[11px] font-semibold text-[#4C2C17]/65">
                {t.student.lessonsCompleted}
              </p>
            </div>
            <div className="rounded-xl bg-white border border-[#4C2C17]/10 p-3">
              <p className="font-display text-xl font-bold text-[#8C5C47]">
                {progress?.unlockedAchievements.length ?? 0} / {ACHIEVEMENTS.length}
              </p>
              <p className="text-[11px] font-semibold text-[#4C2C17]/65">
                {t.nav.awards}
              </p>
            </div>
            <div className="rounded-xl bg-white border border-[#4C2C17]/10 p-3">
              <p className="font-display text-xl font-bold text-[#4C2C17]">
                {Object.keys(progress?.reflections ?? {}).length}
              </p>
              <p className="text-[11px] font-semibold text-[#4C2C17]/65">
                KAI Reflections
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-[#4C2C17]/10 overflow-hidden">
            <div className="px-4 py-2.5 bg-[#016180]/10 text-xs font-bold text-[#016180] uppercase tracking-wider">
              Lesson & Quiz Status
            </div>
            <div className="divide-y divide-[#4C2C17]/10 text-xs sm:text-sm">
              {LESSON_ORDER.map((slug) => {
                const done = progress?.completedLessons.includes(slug);
                const attempt =
                  slug === "introduction"
                    ? undefined
                    : progress?.quizAttempts[slug];
                return (
                  <div
                    key={slug}
                    className="px-4 py-2.5 flex items-center justify-between gap-2"
                  >
                    <span className="font-semibold text-[#4C2C17]">
                      {pick(LESSONS_BY_SLUG[slug].title)}
                    </span>
                    <span className="font-mono text-xs">
                      {slug === "introduction"
                        ? done
                          ? "Completed"
                          : "Pending"
                        : attempt
                          ? `${attempt.score}/${attempt.totalQuestions} (${attempt.percentage}%)`
                          : "Not Taken"}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl bg-white border-2 border-[#8C5C47]/30 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-bold text-[#4C2C17]">
                <KeyRound size={17} className="text-[#8C5C47]" />
                <span>{t.instructor.resetPassword}</span>
              </div>
              <span className="text-[11px] font-mono text-[#4C2C17]/65">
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
                  className="inline-flex items-center gap-1 rounded-lg bg-[#1E7A56] text-white px-3 py-1.5 text-xs font-bold"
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
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="rounded-xl bg-[#8C5C47] hover:bg-[#4C2C17] text-[#F8EDE5] px-4 py-2 text-xs font-bold transition"
                  >
                    {t.common.confirm}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmingReset(false)}
                    className="rounded-xl border border-[#4C2C17]/20 bg-white px-4 py-2 text-xs font-bold text-[#4C2C17]"
                  >
                    {t.common.cancel}
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmingReset(true)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#8C5C47] hover:bg-[#4C2C17] text-[#F8EDE5] px-4 py-2 text-xs font-bold transition"
              >
                <KeyRound size={14} />
                <span>{t.instructor.resetPassword}</span>
              </button>
            )}
          </div>
        </div>
      )}
    </Modal>
  );
}

export default StudentDetailModal;
