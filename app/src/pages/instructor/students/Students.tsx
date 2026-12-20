import { useMemo, useState } from "react";
import { Eye, LayoutGrid, List, Search } from "lucide-react";
import { useData } from "../../../context/DataContext";
import { useLanguage } from "../../../context/LanguageContext";
import { usePreferences } from "../../../context/PreferencesContext";
import { QUIZ_LESSONS } from "../../../services/achievementEngine";
import { formatFullName } from "../../../services/pdfExportService";
import type { Gender, StudentUser } from "../../../services/types";
import GenderAvatarIcon from "../../../components/brand/GenderAvatarIcon";
import StudentDetailModal from "./components/StudentDetailModal";
import { studentsStyles } from "./Students.styles";

function Students() {
  const { students, progressMap } = useData();
  const { t, language } = useLanguage();
  const { defaultLayout, setDefaultLayout } = usePreferences();

  const [query, setQuery] = useState("");
  const [genderFilter, setGenderFilter] = useState<"all" | Gender>("all");
  const [selectedStudent, setSelectedStudent] = useState<StudentUser | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return students.filter((s) => {
      if (genderFilter !== "all" && s.gender !== genderFilter) return false;
      if (!q) return true;
      return formatFullName(s).toLowerCase().includes(q) || s.lrn.includes(q);
    });
  }, [students, query, genderFilter]);

  return (
    <div className="space-y-6 ks-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#8C5C47]">
            Section A · Grade 8
          </span>
          <h1 className="font-display text-3xl font-bold text-[#4C2C17] mt-1">
            {t.instructor.studentsTitle} ({filtered.length})
          </h1>
        </div>

        <div className="inline-flex items-center rounded-xl bg-white border border-[#4C2C17]/15 p-1 self-start">
          <button
            type="button"
            onClick={() => setDefaultLayout("card")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
              defaultLayout === "card"
                ? "bg-[#016180] text-[#F8EDE5]"
                : "text-[#4C2C17]/70"
            }`}
          >
            <LayoutGrid size={14} />
            <span>Card</span>
          </button>
          <button
            type="button"
            onClick={() => setDefaultLayout("rows")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
              defaultLayout === "rows"
                ? "bg-[#016180] text-[#F8EDE5]"
                : "text-[#4C2C17]/70"
            }`}
          >
            <List size={14} />
            <span>Rows</span>
          </button>
        </div>
      </div>

      <div className={studentsStyles.filterCard}>
        <div className="relative flex-1">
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
        <select
          value={genderFilter}
          onChange={(e) => setGenderFilter(e.target.value as "all" | Gender)}
          className={studentsStyles.selectInput}
        >
          <option value="all">
            {language === "fil" ? "Lahat ng Kasarian" : "All Genders"}
          </option>
          <option value="male">{t.common.male}</option>
          <option value="female">{t.common.female}</option>
          <option value="non-binary">{t.common.nonBinary}</option>
        </select>
      </div>

      {defaultLayout === "card" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((student) => {
            const p = progressMap[student.lrn];
            const done = p?.completedLessons.length ?? 0;
            const scores = QUIZ_LESSONS.map(
              (q) => p?.quizAttempts[q]?.percentage
            ).filter((v): v is number => typeof v === "number");
            const avg =
              scores.length > 0
                ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
                : null;

            return (
              <div key={student.id} className={studentsStyles.studentCard}>
                <div className="flex items-start gap-3">
                  <GenderAvatarIcon gender={student.gender} size="md" />
                  <div className="min-w-0">
                    <h3 className="font-display text-base font-bold text-[#4C2C17] truncate">
                      {formatFullName(student)}
                    </h3>
                    <p className="text-xs font-mono text-[#016180]">
                      LRN: {student.lrn}
                    </p>
                    <p className="text-[11px] text-[#4C2C17]/65 capitalize mt-0.5">
                      {student.section} · {student.gender}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 text-xs">
                  <div className={studentsStyles.metricTile}>
                    <p className="font-bold text-[#016180]">{done}/5</p>
                    <p className="text-[10px] text-[#4C2C17]/65">Lessons</p>
                  </div>
                  <div className={studentsStyles.metricTile}>
                    <p className="font-bold text-[#8C5C47]">
                      {avg !== null ? `${avg}%` : "—"}
                    </p>
                    <p className="text-[10px] text-[#4C2C17]/65">Quiz Avg</p>
                  </div>
                  <div className={studentsStyles.metricTile}>
                    <p className="font-bold text-[#4C2C17]">
                      {p?.unlockedAchievements.length ?? 0}/12
                    </p>
                    <p className="text-[10px] text-[#4C2C17]/65">Awards</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedStudent(student)}
                  className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#016180] hover:bg-[#4A8CB0] text-[#F8EDE5] py-2 text-xs font-bold transition"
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
        <div className="ks-card rounded-2xl overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-[#016180] text-[#F8EDE5]">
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
                const scores = QUIZ_LESSONS.map(
                  (q) => p?.quizAttempts[q]?.percentage
                ).filter((v): v is number => typeof v === "number");
                const avg =
                  scores.length > 0
                    ? `${Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)}%`
                    : "—";

                return (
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
                    <td className="px-4 py-3 capitalize">{student.gender}</td>
                    <td className="px-4 py-3 font-mono font-bold">{done}/5</td>
                    <td className="px-4 py-3 font-mono font-bold text-[#8C5C47]">
                      {avg}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedStudent(student)}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#016180] text-[#F8EDE5] px-3 py-1.5 text-xs font-bold hover:bg-[#4A8CB0] transition"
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
