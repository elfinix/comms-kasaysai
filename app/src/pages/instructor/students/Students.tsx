import { useMemo, useState } from "react";
import {
  ArrowDownWideNarrow,
  ArrowUpDown,
  ArrowUpNarrowWide,
  Eye,
  Filter,
  LayoutGrid,
  List,
  Search,
} from "lucide-react";
import { useData } from "../../../context/DataContext";
import { useLanguage } from "../../../context/LanguageContext";
import { usePreferences } from "../../../context/PreferencesContext";
import { QUIZ_LESSONS } from "../../../services/achievementEngine";
import {
  formatFullName,
  formatLastNameFirst,
} from "../../../services/pdfExportService";
import type { Gender, StudentUser } from "../../../services/types";
import GenderAvatarIcon from "../../../components/brand/GenderAvatarIcon";
import CustomDropdown from "../../../components/common/CustomDropdown";
import StudentDetailModal from "./components/StudentDetailModal";
import { studentsStyles } from "./Students.styles";

type StudentSortKey = "firstName" | "lastName" | "progress" | "quizAvg";
type SortDir = "asc" | "desc";

function Students() {
  const { students, progressMap } = useData();
  const { t, language } = useLanguage();
  const { defaultLayout, setDefaultLayout, effectiveMobileView } = usePreferences();

  const [query, setQuery] = useState("");
  const [genderFilter, setGenderFilter] = useState<"all" | Gender>("all");
  const [sortBy, setSortBy] = useState<StudentSortKey>("lastName");
  const [sortDir, setSortDir] = useState<SortDir>("asc");
  const [selectedStudent, setSelectedStudent] = useState<StudentUser | null>(null);

  const getQuizAvg = (lrn: string): number | null => {
    const p = progressMap[lrn];
    const scores = QUIZ_LESSONS.map(
      (q) => p?.quizAttempts[q]?.percentage
    ).filter((v): v is number => typeof v === "number");
    return scores.length > 0
      ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
      : null;
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = students.filter((s) => {
      if (genderFilter !== "all" && s.gender !== genderFilter) return false;
      if (!q) return true;
      return formatFullName(s).toLowerCase().includes(q) || s.lrn.includes(q);
    });

    const mult = sortDir === "asc" ? 1 : -1;
    return [...list].sort((a, b) => {
      if (sortBy === "firstName") {
        return a.firstName.localeCompare(b.firstName) * mult;
      }
      if (sortBy === "lastName") {
        return a.lastName.localeCompare(b.lastName) * mult;
      }
      if (sortBy === "progress") {
        const pa = progressMap[a.lrn]?.completedLessons.length ?? 0;
        const pb = progressMap[b.lrn]?.completedLessons.length ?? 0;
        return (pa - pb) * mult;
      }
      const aa = getQuizAvg(a.lrn) ?? -1;
      const ab = getQuizAvg(b.lrn) ?? -1;
      return (aa - ab) * mult;
    });
  }, [students, query, genderFilter, sortBy, sortDir, progressMap]);

  const genderOptions = [
    {
      value: "all" as const,
      label: language === "fil" ? "Lahat ng Kasarian" : "All Genders",
    },
    { value: "male" as const, label: t.common.male },
    { value: "female" as const, label: t.common.female },
    { value: "non-binary" as const, label: t.common.nonBinary },
  ];

  const sortOptions = [
    { value: "firstName" as const, label: language === "fil" ? "Unang Pangalan" : "First Name" },
    { value: "lastName" as const, label: language === "fil" ? "Apelyido" : "Last Name" },
    { value: "progress" as const, label: language === "fil" ? "Progreso" : "Progress" },
    { value: "quizAvg" as const, label: language === "fil" ? "Quiz Average" : "Quiz Average" },
  ];

  return (
    <div className="space-y-6 ks-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#8C5C47]">
            {language === "fil" ? "Baitang 8 · Klase" : "Grade 8 · Cohort"}
          </span>
          <h1 className="font-display text-3xl font-bold text-[#4C2C17] mt-1">
            {t.instructor.studentsTitle} ({filtered.length})
          </h1>
        </div>

        <div className="inline-flex items-center rounded-full bg-white border border-[#4C2C17]/12 p-1 self-start">
          <button
            type="button"
            onClick={() => setDefaultLayout("card")}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
              defaultLayout === "card"
                ? "bg-[#016180] text-[#FBF4EE]"
                : "text-[#4C2C17]/70 hover:text-[#4C2C17]"
            }`}
          >
            <LayoutGrid size={14} />
            <span>Card</span>
          </button>
          <button
            type="button"
            onClick={() => setDefaultLayout("rows")}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
              defaultLayout === "rows"
                ? "bg-[#016180] text-[#FBF4EE]"
                : "text-[#4C2C17]/70 hover:text-[#4C2C17]"
            }`}
          >
            <List size={14} />
            <span>Rows</span>
          </button>
        </div>
      </div>

      {/* Unified Toolbar: Search + Gender Filter + Sort + Asc/Desc */}
      <div className={studentsStyles.filterCard}>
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
                : "Search by student name or LRN..."
            }
            className={studentsStyles.searchInput}
          />
        </div>

        <div
          className={`flex items-center gap-2 shrink-0 ${
            effectiveMobileView ? "w-full" : "flex-wrap"
          }`}
        >
          <CustomDropdown
            value={genderFilter}
            options={genderOptions}
            onChange={setGenderFilter}
            ariaLabel="Filter by gender"
            icon={<Filter size={14} />}
            className={effectiveMobileView ? "flex-1 min-w-0" : "w-[178px]"}
          />

          <CustomDropdown
            value={sortBy}
            options={sortOptions}
            onChange={setSortBy}
            ariaLabel="Sort students by"
            align="right"
            icon={<ArrowUpDown size={14} />}
            className={effectiveMobileView ? "flex-1 min-w-0" : "w-[170px]"}
          />

          <button
            type="button"
            onClick={() => setSortDir((d) => (d === "asc" ? "desc" : "asc"))}
            title={
              sortDir === "asc"
                ? "Ascending (click for Descending)"
                : "Descending (click for Ascending)"
            }
            aria-label={sortDir === "asc" ? "Ascending order" : "Descending order"}
            className={`inline-flex h-[38px] items-center justify-center rounded-full border border-[#4C2C17]/18 bg-[#FDF9F6] hover:bg-white hover:border-[#016180] text-xs font-bold text-[#4C2C17] transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              effectiveMobileView ? "w-[38px] px-0" : "gap-1.5 px-3.5"
            }`}
          >
            {sortDir === "asc" ? (
              <ArrowUpNarrowWide size={15} className="text-[#016180]" />
            ) : (
              <ArrowDownWideNarrow size={15} className="text-[#8C5C47]" />
            )}
            {!effectiveMobileView && (
              <span>{sortDir === "asc" ? "Asc" : "Desc"}</span>
            )}
          </button>
        </div>
      </div>

      {defaultLayout === "card" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((student) => {
            const p = progressMap[student.lrn];
            const done = p?.completedLessons.length ?? 0;
            const avg = getQuizAvg(student.lrn);

            return (
              <div key={student.id} className={studentsStyles.studentCard}>
                <div className="flex items-start gap-3">
                  <GenderAvatarIcon gender={student.gender} size="md" />
                  <div className="min-w-0">
                    <h3 className="font-display text-base font-bold text-[#4C2C17] truncate">
                      {formatLastNameFirst(student)}
                    </h3>
                    <p className="text-xs font-mono text-[#016180]">
                      LRN: {student.lrn}
                    </p>
                    <p className="text-[11px] text-[#4C2C17]/65 capitalize mt-0.5">
                      {student.gender}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 text-xs">
                  <div className={studentsStyles.metricTile}>
                    <p className="font-bold text-[#016180] tabular-nums">{done}/5</p>
                    <p className="text-[10px] text-[#4C2C17]/65">Lessons</p>
                  </div>
                  <div className={studentsStyles.metricTile}>
                    <p className="font-bold text-[#8C5C47] tabular-nums">
                      {avg !== null ? `${avg}%` : "—"}
                    </p>
                    <p className="text-[10px] text-[#4C2C17]/65">Quiz Avg</p>
                  </div>
                  <div className={studentsStyles.metricTile}>
                    <p className="font-bold text-[#4C2C17] tabular-nums">
                      {p?.unlockedAchievements.length ?? 0}/12
                    </p>
                    <p className="text-[10px] text-[#4C2C17]/65">Awards</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedStudent(student)}
                  className="w-full inline-flex items-center justify-center gap-1.5 rounded-full bg-[#016180] hover:bg-[#0E7A9C] text-[#FBF4EE] py-2.5 text-xs font-bold transition-colors"
                >
                  <Eye size={14} />
                  <span>
                    {language === "fil" ? "Tingnan ang Detalye" : "View Student"}
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl bg-white border border-[#4C2C17]/12 overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-[#4C2C17] text-[#FBF4EE]">
              <tr>
                <th className="px-4 py-3 font-bold">Student</th>
                <th className="px-4 py-3 font-bold">LRN</th>
                <th className="px-4 py-3 font-bold">Gender</th>
                <th className="px-4 py-3 font-bold">Progress</th>
                <th className="px-4 py-3 font-bold">Quiz Avg</th>
                <th className="px-4 py-3 font-bold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#4C2C17]/10">
              {filtered.map((student) => {
                const p = progressMap[student.lrn];
                const done = p?.completedLessons.length ?? 0;
                const avg = getQuizAvg(student.lrn);

                return (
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
                    <td className="px-4 py-3 capitalize">{student.gender}</td>
                    <td className="px-4 py-3 font-mono font-bold tabular-nums">{done}/5</td>
                    <td className="px-4 py-3 font-mono font-bold text-[#8C5C47] tabular-nums">
                      {avg !== null ? `${avg}%` : "—"}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedStudent(student)}
                        className="inline-flex items-center gap-1 rounded-full bg-[#016180] text-[#FBF4EE] px-3.5 py-1.5 text-xs font-bold hover:bg-[#0E7A9C] transition-colors"
                      >
                        <Eye size={13} />
                        <span>{t.common.view}</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <StudentDetailModal
        student={selectedStudent}
        progress={selectedStudent ? progressMap[selectedStudent.lrn] : undefined}
        onClose={() => setSelectedStudent(null)}
      />
    </div>
  );
}

export default Students;
