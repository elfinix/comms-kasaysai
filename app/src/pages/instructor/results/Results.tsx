import { useState } from "react";
import { Award, CheckCircle2, Eye, Trophy, Users } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useData } from "../../../context/DataContext";
import { useLanguage } from "../../../context/LanguageContext";
import { QUIZ_LESSONS } from "../../../services/achievementEngine";
import { LESSONS_BY_SLUG } from "../../../services/lessonsData";
import { formatFullName } from "../../../services/pdfExportService";
import { QUIZ_BANKS } from "../../../services/quizData";
import type { QuizAttempt, QuizLessonSlug, StudentUser } from "../../../services/types";
import GenderAvatarIcon from "../../../components/brand/GenderAvatarIcon";
import Modal from "../../../components/common/Modal";
import StatCard from "../../../components/common/StatCard";
import { SCORE_BANDS } from "./Results.constants";
import { resultsStyles } from "./Results.styles";

function Results() {
  const { students, progressMap } = useData();
  const { t, pick, language } = useLanguage();
  const [activeLesson, setActiveLesson] = useState<QuizLessonSlug>("mesopotamia");
  const [inspectTarget, setInspectTarget] = useState<{
    student: StudentUser;
    attempt: QuizAttempt;
  } | null>(null);

  const rows = students.map((student) => ({
    student,
    attempt: progressMap[student.lrn]?.quizAttempts[activeLesson],
  }));

  const completedRows = rows.filter(
    (r): r is { student: StudentUser; attempt: QuizAttempt } => Boolean(r.attempt)
  );
  const avgPct =
    completedRows.length > 0
      ? Math.round(
          completedRows.reduce((s, r) => s + r.attempt.percentage, 0) /
            completedRows.length
        )
      : 0;
  const passedCount = completedRows.filter((r) => r.attempt.percentage >= 75).length;
  const perfectCount = completedRows.filter((r) => r.attempt.percentage === 100).length;

  const distribution = SCORE_BANDS.map((band) => ({
    band: band.label,
    count: completedRows.filter(
      (r) => r.attempt.percentage >= band.min && r.attempt.percentage <= band.max
    ).length,
  }));

  const activeBank = QUIZ_BANKS[activeLesson];

  return (
    <div className="space-y-6 ks-fade-in">
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-[#8C5C47]">
          Per-Lesson Quiz Breakdown
        </span>
        <h1 className="font-display text-3xl font-bold text-[#4C2C17] mt-1">
          {t.instructor.resultsTitle}
        </h1>
      </div>

      <div className="flex flex-wrap gap-2">
        {QUIZ_LESSONS.map((slug) => (
          <button
            key={slug}
            type="button"
            onClick={() => setActiveLesson(slug)}
            className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition border ${
              activeLesson === slug
                ? "bg-[#016180] text-[#F8EDE5] border-[#016180] shadow-sm"
                : "bg-white text-[#4C2C17] border-[#4C2C17]/15 hover:border-[#016180]"
            }`}
          >
            {pick(LESSONS_BY_SLUG[slug].title)}
          </button>
        ))}
      </div>

      <section className={resultsStyles.kpiGrid}>
        <StatCard
          label={language === "fil" ? "Kumuha ng Pagsusulit" : "Quiz Takers"}
          value={`${completedRows.length} / ${students.length}`}
          icon={<Users size={22} />}
          accent="teal"
        />
        <StatCard
          label={language === "fil" ? "Karaniwang Marka" : "Average Score"}
          value={completedRows.length > 0 ? `${avgPct}%` : "—"}
          icon={<Trophy size={22} />}
          accent="terracotta"
        />
        <StatCard
          label="75%+ Mastery"
          value={passedCount}
          sublabel={
            completedRows.length > 0
              ? `${Math.round((passedCount / completedRows.length) * 100)}% pass rate`
              : "—"
          }
          icon={<CheckCircle2 size={22} />}
          accent="steel"
        />
        <StatCard
          label={language === "fil" ? "Perpektong 100%" : "Perfect (100%)"}
          value={perfectCount}
          icon={<Award size={22} />}
          accent="espresso"
        />
      </section>

      <section className="ks-card rounded-2xl p-5">
        <h2 className="font-display text-lg font-bold text-[#4C2C17]">
          {pick(LESSONS_BY_SLUG[activeLesson].title)} —{" "}
          {language === "fil" ? "Distribusyon ng Marka" : "Score Distribution"}
        </h2>
        <div className="h-52 w-full mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={distribution} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(76,44,23,0.1)" />
              <XAxis dataKey="band" tick={{ fill: "#4C2C17", fontSize: 12 }} />
              <YAxis allowDecimals={false} tick={{ fill: "#4C2C17", fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="count" fill="#8C5C47" radius={[8, 8, 0, 0]} maxBarSize={56} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className={resultsStyles.tableWrapper}>
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className={resultsStyles.tableHead}>
            <tr>
              <th className="px-4 py-3 font-bold">Student</th>
              <th className="px-4 py-3 font-bold">LRN</th>
              <th className="px-4 py-3 font-bold">Score</th>
              <th className="px-4 py-3 font-bold">Percentage</th>
              <th className="px-4 py-3 font-bold">Status</th>
              <th className="px-4 py-3 font-bold text-right">Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#4C2C17]/10">
            {rows.map(({ student, attempt }) => (
              <tr key={student.id} className="hover:bg-[#F8EDE5]/50">
                <td className="px-4 py-3 font-semibold text-[#4C2C17]">
                  <div className="flex items-center gap-2.5">
                    <GenderAvatarIcon gender={student.gender} size="sm" />
                    <span>{formatFullName(student)}</span>
                  </div>
                </td>
                <td className="px-4 py-3 font-mono text-xs text-[#016180]">
                  {student.lrn}
                </td>
                <td className="px-4 py-3 font-mono font-bold">
                  {attempt ? `${attempt.score}/${attempt.totalQuestions}` : "—"}
                </td>
                <td className="px-4 py-3 font-mono font-bold text-[#8C5C47]">
                  {attempt ? `${attempt.percentage}%` : "—"}
                </td>
                <td className="px-4 py-3">
                  {attempt ? (
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        attempt.percentage === 100
                          ? "bg-[#E7F5EE] text-[#1E7A56]"
                          : attempt.percentage >= 75
                            ? "bg-[#016180]/12 text-[#016180]"
                            : "bg-[#FDF2E3] text-[#B86B19]"
                      }`}
                    >
                      {attempt.percentage === 100
                        ? "Perfect"
                        : attempt.percentage >= 75
                          ? "Proficient"
                          : "Developing"}
                    </span>
                  ) : (
                    <span className="text-xs text-[#4C2C17]/50">Pending</span>
                  )}
                </td>
                <td className="px-4 py-3 text-right">
                  {attempt ? (
                    <button
                      type="button"
                      onClick={() => setInspectTarget({ student, attempt })}
                      className="inline-flex items-center gap-1 rounded-lg bg-[#016180] text-[#F8EDE5] px-3 py-1.5 text-xs font-bold hover:bg-[#4A8CB0] transition"
                    >
                      <Eye size={13} />
                      <span>{t.common.view}</span>
                    </button>
                  ) : (
                    <span className="text-xs text-[#4C2C17]/40">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <Modal
        open={Boolean(inspectTarget)}
        onClose={() => setInspectTarget(null)}
        title={
          inspectTarget
            ? `${formatFullName(inspectTarget.student)} — ${pick(
                LESSONS_BY_SLUG[activeLesson].title
              )}`
            : ""
        }
        subtitle={
          inspectTarget
            ? `Score: ${inspectTarget.attempt.score}/${inspectTarget.attempt.totalQuestions} (${inspectTarget.attempt.percentage}%)`
            : undefined
        }
        maxWidth="lg"
      >
        {inspectTarget && (
          <div className="space-y-3">
            {activeBank.questions.map((q, idx) => {
              const rec = inspectTarget.attempt.answers[idx];
              return (
                <div
                  key={q.id}
                  className={`rounded-xl bg-white p-3.5 border-l-4 ${
                    rec?.isCorrect ? "border-l-[#1E7A56]" : "border-l-[#B83B3B]"
                  }`}
                >
                  <p className="text-xs sm:text-sm font-bold text-[#4C2C17]">
                    Q{idx + 1}. {pick(q.prompt)}
                  </p>
                  <p className="text-xs text-[#4C2C17]/75 mt-1">
                    <strong>{t.quiz.yourAnswer}:</strong>{" "}
                    {rec && q.choices[rec.selectedIndex]
                      ? pick(q.choices[rec.selectedIndex])
                      : "—"}
                  </p>
                  <p className="text-xs text-[#016180] mt-0.5">
                    <strong>{t.quiz.correctAnswer}:</strong>{" "}
                    {pick(q.choices[q.correctIndex])}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </Modal>
    </div>
  );
}

export default Results;
