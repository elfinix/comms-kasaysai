import { useMemo, useState } from "react";
import { FileDown } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useAuth } from "../../../context/AuthContext";
import { useData } from "../../../context/DataContext";
import { useLanguage } from "../../../context/LanguageContext";
import { LESSON_ORDER, QUIZ_LESSONS } from "../../../services/achievementEngine";
import { exportInstructorReportPdf } from "../../../services/pdfExportService";
import type { Gender } from "../../../services/types";
import CustomDropdown from "../../../components/common/CustomDropdown";
import { REPORT_GENDERS, REPORT_TIER_COLORS } from "./Reports.constants";

function Reports() {
  const { instructorUser } = useAuth();
  const { students, progressMap } = useData();
  const { t, language } = useLanguage();
  const [genderFilter, setGenderFilter] = useState<"all" | Gender>("all");

  const filteredStudents = useMemo(() => {
    if (genderFilter === "all") return students;
    return students.filter((s) => s.gender === genderFilter);
  }, [students, genderFilter]);

  if (!instructorUser) return null;

  const genderChartData = REPORT_GENDERS.map((g) => {
    const group = filteredStudents.filter((s) => s.gender === g);
    const totalDone = group.reduce(
      (sum, s) => sum + (progressMap[s.lrn]?.completedLessons.length ?? 0),
      0
    );
    const completionRate =
      group.length > 0
        ? Math.round((totalDone / (group.length * LESSON_ORDER.length)) * 100)
        : 0;
    const scores = group.flatMap((s) =>
      QUIZ_LESSONS.map((q) => progressMap[s.lrn]?.quizAttempts[q]?.percentage).filter(
        (v): v is number => typeof v === "number"
      )
    );
    const avgQuiz =
      scores.length > 0
        ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
        : 0;

    return {
      gender:
        g === "male"
          ? t.common.male
          : g === "female"
            ? t.common.female
            : t.common.nonBinary,
      count: group.length,
      completionRate,
      avgQuiz,
    };
  });

  const tierBuckets = { perfect: 0, proficient: 0, developing: 0, unassessed: 0 };
  filteredStudents.forEach((s) => {
    const scores = QUIZ_LESSONS.map(
      (q) => progressMap[s.lrn]?.quizAttempts[q]?.percentage
    ).filter((v): v is number => typeof v === "number");
    if (scores.length === 0) {
      tierBuckets.unassessed += 1;
    } else {
      const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
      if (avg === 100) tierBuckets.perfect += 1;
      else if (avg >= 75) tierBuckets.proficient += 1;
      else tierBuckets.developing += 1;
    }
  });

  const tierChartData = [
    { name: "Perfect (100%)", value: tierBuckets.perfect, color: REPORT_TIER_COLORS.perfect },
    { name: "Proficient (75–99%)", value: tierBuckets.proficient, color: REPORT_TIER_COLORS.proficient },
    { name: "Developing (<75%)", value: tierBuckets.developing, color: REPORT_TIER_COLORS.developing },
    { name: "Not Assessed", value: tierBuckets.unassessed, color: REPORT_TIER_COLORS.unassessed },
  ];

  const reflectionParticipants = filteredStudents.filter(
    (s) => Object.keys(progressMap[s.lrn]?.reflections ?? {}).length > 0
  ).length;
  const reflectionRate =
    filteredStudents.length > 0
      ? Math.round((reflectionParticipants / filteredStudents.length) * 100)
      : 0;

  return (
    <div className="space-y-6 ks-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#8C5C47]">
            Gender, Performance Tiers & Engagement Cohorts
          </span>
          <h1 className="font-display text-3xl font-bold text-[#4C2C17] mt-1">
            {t.instructor.reportsTitle}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <CustomDropdown
            value={genderFilter}
            options={[
              {
                value: "all",
                label: language === "fil" ? "Lahat ng Kasarian" : "All Genders",
              },
              { value: "male", label: t.common.male },
              { value: "female", label: t.common.female },
              { value: "non-binary", label: t.common.nonBinary },
            ]}
            onChange={setGenderFilter}
            ariaLabel="Filter report by gender"
            align="right"
            className="w-[164px]"
          />

          <button
            type="button"
            onClick={() =>
              exportInstructorReportPdf({
                instructor: instructorUser,
                students: filteredStudents,
                progressMap,
                genderFilter,
                language,
              })
            }
            className="group inline-flex h-[38px] items-center justify-center gap-2 rounded-full bg-[#4C2C17] hover:bg-[#016180] text-[#FBF4EE] px-5 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap"
          >
            <FileDown size={16} />
            <span>{t.instructor.exportPdf}</span>
          </button>
        </div>
      </div>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 ks-card rounded-2xl p-5">
          <h2 className="font-display text-lg font-bold text-[#4C2C17]">
            {language === "fil"
              ? "Pagganap Batay sa Kasarian (%)"
              : "Completion & Quiz Average by Gender (%)"}
          </h2>
          <div className="h-64 w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={genderChartData}
                margin={{ top: 8, right: 12, left: -16, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(76,44,23,0.1)" />
                <XAxis dataKey="gender" tick={{ fill: "#4C2C17", fontSize: 12 }} />
                <YAxis domain={[0, 100]} tick={{ fill: "#4C2C17", fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Bar
                  dataKey="completionRate"
                  name={language === "fil" ? "Pagtapos (%)" : "Completion (%)"}
                  fill="#016180"
                  radius={[6, 6, 0, 0]}
                />
                <Bar
                  dataKey="avgQuiz"
                  name={language === "fil" ? "Marka sa Quiz (%)" : "Quiz Avg (%)"}
                  fill="#8C5C47"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-5 ks-card rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <h2 className="font-display text-lg font-bold text-[#4C2C17]">
              {language === "fil"
                ? "Antas ng Husay sa Pagsusulit"
                : "Quiz Performance Tiers"}
            </h2>
            <p className="text-xs text-[#4C2C17]/65 mt-0.5">
              {filteredStudents.length} students included · KAI engagement:{" "}
              <strong className="text-[#016180]">{reflectionRate}%</strong>
            </p>
          </div>
          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={tierChartData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={45}
                  outerRadius={76}
                  paddingAngle={3}
                >
                  {tierChartData.map((item, idx) => (
                    <Cell key={idx} fill={item.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-1.5 text-[11px] font-semibold">
            {tierChartData.map((tItem) => (
              <span key={tItem.name} className="inline-flex items-center gap-1.5">
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: tItem.color }}
                />
                <span className="truncate">
                  {tItem.name}: {tItem.value}
                </span>
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="ks-card rounded-2xl overflow-x-auto">
        <div className="px-5 py-4 border-b border-[#4C2C17]/10">
          <h3 className="font-display text-lg font-bold text-[#4C2C17]">
            {language === "fil"
              ? "Buod ng Demograpiya (Kasarian)"
              : "Gender Cohort Summary Table"}
          </h3>
        </div>
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-[#016180] text-[#F8EDE5]">
            <tr>
              <th className="px-4 py-3 font-bold">Gender Cohort</th>
              <th className="px-4 py-3 font-bold">Enrolled</th>
              <th className="px-4 py-3 font-bold">Avg Curriculum Completion</th>
              <th className="px-4 py-3 font-bold">Avg Quiz Score</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#4C2C17]/10">
            {genderChartData.map((row) => (
              <tr key={row.gender}>
                <td className="px-4 py-3 font-bold text-[#4C2C17]">{row.gender}</td>
                <td className="px-4 py-3 font-mono">{row.count}</td>
                <td className="px-4 py-3 font-mono font-bold text-[#016180]">
                  {row.completionRate}%
                </td>
                <td className="px-4 py-3 font-mono font-bold text-[#8C5C47]">
                  {row.count > 0 ? `${row.avgQuiz}%` : "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

export default Reports;
