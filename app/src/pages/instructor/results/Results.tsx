import { useMemo, useState } from "react";
import {
  ArrowDownWideNarrow,
  ArrowUpDown,
  ArrowUpNarrowWide,
  Award,
  CheckCircle2,
  Eye,
  Filter,
  Search,
  Trophy,
  Users,
} from "lucide-react";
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
import { usePreferences } from "../../../context/PreferencesContext";
import { QUIZ_LESSONS } from "../../../services/achievementEngine";
import { LESSONS_BY_SLUG } from "../../../services/lessonsData";
import {
  formatFullName,
  formatLastNameFirst,
} from "../../../services/pdfExportService";
import { QUIZ_BANKS } from "../../../services/quizData";
import type { QuizAttempt, QuizLessonSlug, StudentUser } from "../../../services/types";
import GenderAvatarIcon from "../../../components/brand/GenderAvatarIcon";
import CustomDropdown from "../../../components/common/CustomDropdown";
import Modal from "../../../components/common/Modal";
import StatCard from "../../../components/common/StatCard";
import { SCORE_BANDS } from "./Results.constants";
import { resultsStyles } from "./Results.styles";

type StatusFilter = "all" | "perfect" | "proficient" | "developing" | "pending";
type ResultSortKey = "firstName" | "lastName" | "score" | "status";
type SortDir = "asc" | "desc";

function getStatusKey(attempt?: QuizAttempt): Exclude<StatusFilter, "all"> {
  if (!attempt) return "pending";
  if (attempt.percentage === 100) return "perfect";
  if (attempt.percentage >= 75) return "proficient";
  return "developing";
}

function Results() {
  const { students, progressMap } = useData();
  const { t, pick, language } = useLanguage();
  const { effectiveMobileView } = usePreferences();
  const [activeLesson, setActiveLesson] = useState<QuizLessonSlug>("mesopotamia");
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [sortBy, setSortBy] = useState<ResultSortKey>("score");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [inspectTarget, setInspectTarget] = useState<{
    student: StudentUser;
    attempt: QuizAttempt;
  } | null>(null);

  const allRows = useMemo(
    () =>
      students.map((student) => ({
        student,
        attempt: progressMap[student.lrn]?.quizAttempts[activeLesson],
      })),
    [students, progressMap, activeLesson]
  );

  const visibleRows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = allRows.filter(({ student, attempt }) => {
      if (statusFilter !== "all" && getStatusKey(attempt) !== statusFilter) {
        return false;
      }
      if (!q) return true;
      return (
        formatFullName(student).toLowerCase().includes(q) ||
        student.lrn.includes(q)
      );
    });

    const mult = sortDir === "asc" ? 1 : -1;
    const statusRank = { pending: 0, developing: 1, proficient: 2, perfect: 3 };

    return [...filtered].sort((a, b) => {
      if (sortBy === "firstName") {
        return a.student.firstName.localeCompare(b.student.firstName) * mult;
      }
      if (sortBy === "lastName") {
        return a.student.lastName.localeCompare(b.student.lastName) * mult;
      }
      if (sortBy === "status") {
        return (
          (statusRank[getStatusKey(a.attempt)] -
            statusRank[getStatusKey(b.attempt)]) *
          mult
        );
      }
      const sa = a.attempt?.percentage ?? -1;
      const sb = b.attempt?.percentage ?? -1;
      return (sa - sb) * mult;
    });
  }, [allRows, query, statusFilter, sortBy, sortDir]);

  const completedRows = allRows.filter(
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

  const statusOptions = [
    { value: "all" as const, label: language === "fil" ? "Lahat ng Status" : "All Statuses" },
    { value: "perfect" as const, label: "Perfect (100%)" },
    { value: "proficient" as const, label: "Proficient (75%+)" },
    { value: "developing" as const, label: "Developing" },
    { value: "pending" as const, label: "Pending" },
  ];

  const sortOptions = [
    { value: "score" as const, label: language === "fil" ? "Marka" : "Score" },
    { value: "firstName" as const, label: language === "fil" ? "Unang Pangalan" : "First Name" },
    { value: "lastName" as const, label: language === "fil" ? "Apelyido" : "Last Name" },
    { value: "status" as const, label: "Status" },
  ];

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

      {/* Chapter selector: dropdown on mobile, pills on desktop */}
      {effectiveMobileView ? (
        <CustomDropdown
          value={activeLesson}
          options={QUIZ_LESSONS.map((slug) => ({
            value: slug,
            label: pick(LESSONS_BY_SLUG[slug].title),
          }))}
          onChange={setActiveLesson}
          ariaLabel={
            language === "fil" ? "Pumili ng kabihasnan" : "Select civilization"
          }
          className="w-full"
        />
      ) : (
        <div className="flex flex-wrap gap-2">
          {QUIZ_LESSONS.map((slug) => (
            <button
              key={slug}
              type="button"
              onClick={() => setActiveLesson(slug)}
              className={`rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition-colors border cursor-pointer ${
                activeLesson === slug
                  ? "bg-[#016180] text-[#FBF4EE] border-[#016180]"
                  : "bg-white text-[#4C2C17] border-[#4C2C17]/15 hover:border-[#016180]"
              }`}
            >
              {pick(LESSONS_BY_SLUG[slug].title)}
            </button>
          ))}
        </div>
      )}

      <section className={resultsStyles.kpiGrid}>
        <StatCard
          label={language === "fil" ? "Kumuha ng Pagsusulit" : "Quiz Takers"}
          value={`${completedRows.length} / ${students.length}`}
          sublabel={language === "fil" ? "Mga nagsumite" : "Submitted attempts"}
          icon={<Users size={20} />}
          accent="teal"
        />
        <StatCard
          label={language === "fil" ? "Average na Marka" : "Average Score"}
          value={completedRows.length > 0 ? `${avgPct}%` : "—"}
          sublabel={pick(LESSONS_BY_SLUG[activeLesson].title)}
          icon={<Trophy size={20} />}
          accent="terracotta"
        />
        <StatCard
          label="75%+ Mastery"
          value={passedCount}
          sublabel={
            completedRows.length > 0
              ? `${Math.round((passedCount / completedRows.length) * 100)}% pass rate`
              : "No submissions yet"
          }
          icon={<CheckCircle2 size={20} />}
          accent="steel"
        />
        <StatCard
          label={language === "fil" ? "Perpektong 100%" : "Perfect (100%)"}
          value={perfectCount}
          sublabel={language === "fil" ? "Pinakamataas na marka" : "Top mastery earners"}
          icon={<Award size={20} />}
          accent="espresso"
        />
      </section>

      <section className="rounded-2xl bg-white border border-[#4C2C17]/12 p-5">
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

      {/* Table Toolbar: Search + Status Filter + Sort + Asc/Desc */}
      <div className="rounded-2xl bg-white border border-[#4C2C17]/12 p-4 flex flex-col lg:flex-row gap-3 items-stretch lg:items-center">
        <div className="relative flex-1 min-w-0">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#4C2C17]/45"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              language === "fil"
                ? "Maghanap gamit ang pangalan o LRN..."
                : "Search student name or LRN..."
            }
            className="w-full rounded-full border border-[#4C2C17]/18 bg-[#FDF9F6] pl-10 pr-4 py-2 text-sm text-[#4C2C17] placeholder:text-[#4C2C17]/40 focus:bg-white focus:border-[#016180] focus:outline-none focus:ring-2 focus:ring-[#4A8CB0]/25 transition"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <CustomDropdown
            value={statusFilter}
            options={statusOptions}
            onChange={setStatusFilter}
            ariaLabel="Filter by status"
            icon={<Filter size={14} />}
            className="w-[180px]"
          />
          <CustomDropdown
            value={sortBy}
            options={sortOptions}
            onChange={setSortBy}
            ariaLabel="Sort results by"
            align="right"
            icon={<ArrowUpDown size={14} />}
            className="w-[158px]"
          />
          <button
            type="button"
            onClick={() => setSortDir((d) => (d === "asc" ? "desc" : "asc"))}
            aria-label={sortDir === "asc" ? "Ascending order" : "Descending order"}
            className="inline-flex h-[38px] items-center gap-1.5 rounded-full border border-[#4C2C17]/18 bg-[#FDF9F6] hover:bg-white hover:border-[#016180] px-3.5 text-xs font-bold text-[#4C2C17] transition-all whitespace-nowrap"
          >
            {sortDir === "asc" ? (
              <ArrowUpNarrowWide size={15} className="text-[#016180]" />
            ) : (
              <ArrowDownWideNarrow size={15} className="text-[#8C5C47]" />
            )}
            <span>{sortDir === "asc" ? "Asc" : "Desc"}</span>
          </button>
        </div>
      </div>

      <section className="rounded-2xl bg-white border border-[#4C2C17]/12 overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-[#4C2C17] text-[#FBF4EE]">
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
            {visibleRows.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="px-4 py-8 text-center text-xs sm:text-sm text-[#4C2C17]/60"
                >
                  {language === "fil"
                    ? "Walang tumugmang resulta."
                    : "No students match your search or filter."}
                </td>
              </tr>
            ) : (
              visibleRows.map(({ student, attempt }) => (
                <tr key={student.id} className="hover:bg-[#FDF9F6]">
                  <td className="px-4 py-3 font-semibold text-[#4C2C17]">
                    <div className="flex items-center gap-2.5">
                      <GenderAvatarIcon gender={student.gender} size="sm" />
                      <span>{formatLastNameFirst(student)}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-[#016180]">
                    {student.lrn}
                  </td>
                  <td className="px-4 py-3 font-mono font-bold tabular-nums">
                    {attempt ? `${attempt.score}/${attempt.totalQuestions}` : "—"}
                  </td>
                  <td className="px-4 py-3 font-mono font-bold text-[#8C5C47] tabular-nums">
                    {attempt ? `${attempt.percentage}%` : "—"}
                  </td>
                  <td className="px-4 py-3">
                    {attempt ? (
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold border ${
                          attempt.percentage === 100
                            ? "border-[#CA8A04] bg-gradient-to-r from-[#FEF08A] via-[#FDE047] to-[#FACC15] text-[#2A160B]"
                            : attempt.percentage >= 75
                              ? "border-[#016180]/15 bg-[#016180]/10 text-[#016180]"
                              : "border-[#E3B261]/55 bg-[#FDF2E3] text-[#9E6B24]"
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
                        className="inline-flex items-center gap-1 rounded-full bg-[#016180] text-[#FBF4EE] px-3.5 py-1.5 text-xs font-bold hover:bg-[#0E7A9C] transition-colors"
                      >
                        <Eye size={13} />
                        <span>{t.common.view}</span>
                      </button>
                    ) : (
                      <span className="text-xs text-[#4C2C17]/40">—</span>
                    )}
                  </td>
                </tr>
              ))
            )}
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
                  className={`rounded-xl bg-white p-3.5 border border-[#4C2C17]/10 border-l-4 ${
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
