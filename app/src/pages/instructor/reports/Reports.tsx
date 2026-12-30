import { useMemo, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  FileDown,
  Filter,
  HelpCircle,
  Users,
} from "lucide-react";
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
import { LESSONS_BY_SLUG } from "../../../services/lessonsData";
import {
  exportInstructorReportPdf,
  formatLastNameFirst,
} from "../../../services/pdfExportService";
import { QUIZ_BANKS } from "../../../services/quizData";
import type { Gender, QuizLessonSlug } from "../../../services/types";
import CustomDropdown from "../../../components/common/CustomDropdown";
import { REPORT_GENDERS, REPORT_TIER_COLORS } from "./Reports.constants";

const CHAPTER_SHORT: Record<QuizLessonSlug, { en: string; fil: string }> = {
  mesopotamia: { en: "Mesopotamia", fil: "Mesopotamia" },
  "indus-valley": { en: "Indus Valley", fil: "Lambak Indus" },
  "ancient-china": { en: "Ancient China", fil: "Sinaunang Tsina" },
  "ancient-egypt": { en: "Ancient Egypt", fil: "Sinaunang Ehipto" },
};

function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return m > 0 ? `${m}m ${s}s` : `${s}s`;
}

function Reports() {
  const { instructorUser } = useAuth();
  const { students, progressMap } = useData();
  const { t, pick, language } = useLanguage();
  const [genderFilter, setGenderFilter] = useState<"all" | Gender>("all");

  const filteredStudents = useMemo(() => {
    if (genderFilter === "all") return students;
    return students.filter((s) => s.gender === genderFilter);
  }, [students, genderFilter]);

  const quizAnalytics = useMemo(() => {
    const totalPossibleAllFour = QUIZ_LESSONS.reduce(
      (sum, slug) => sum + QUIZ_BANKS[slug].questions.length,
      0
    );

    const perQuiz = QUIZ_LESSONS.map((slug, idx) => {
      const bank = QUIZ_BANKS[slug];
      const lesson = LESSONS_BY_SLUG[slug];

      let completed = 0;
      let pending = 0;
      let notTaken = 0;
      let scoreSum = 0;
      let durationSum = 0;

      const questionMisses = bank.questions.map((q) => ({
        questionId: q.id,
        prompt: q.prompt,
        wrongCount: 0,
        totalCount: 0,
      }));

      filteredStudents.forEach((stu) => {
        const record = progressMap[stu.lrn];
        const attempt = record?.quizAttempts[slug];
        const opened = record?.openedLessons?.includes(slug) ?? false;

        if (attempt) {
          completed += 1;
          scoreSum += attempt.percentage;
          durationSum += attempt.durationSeconds;

          attempt.answers.forEach((ans, qIdx) => {
            const target =
              questionMisses.find((m) => m.questionId === ans.questionId) ??
              questionMisses[qIdx];
            if (!target) return;
            target.totalCount += 1;
            if (!ans.isCorrect) target.wrongCount += 1;
          });
        } else if (opened) {
          pending += 1;
        } else {
          notTaken += 1;
        }
      });

      const avgScore = completed > 0 ? Math.round(scoreSum / completed) : 0;
      const avgDuration = completed > 0 ? Math.round(durationSum / completed) : 0;
      const turnoutPct =
        filteredStudents.length > 0
          ? Math.round((completed / filteredStudents.length) * 100)
          : 0;

      const rankedQuestions = questionMisses
        .map((m, qIdx) => ({
          ...m,
          qNumber: qIdx + 1,
          missRate:
            m.totalCount > 0 ? Math.round((m.wrongCount / m.totalCount) * 100) : 0,
        }))
        .sort((a, b) => b.wrongCount - a.wrongCount || b.missRate - a.missRate);

      const mostMissed =
        rankedQuestions[0] && rankedQuestions[0].wrongCount > 0
          ? rankedQuestions[0]
          : null;

      return {
        slug,
        number: idx + 1,
        shortLabel: CHAPTER_SHORT[slug],
        title: lesson.title,
        accentColor: lesson.accentColor,
        completed,
        pending,
        notTaken,
        avgScore,
        avgDuration,
        turnoutPct,
        mostMissed,
      };
    });

    // Students Needing Follow-Up: completed ALL 4 quizzes AND aggregated score < 75%
    let completedAllFourCount = 0;
    const attentionList = filteredStudents
      .map((stu) => {
        const record = progressMap[stu.lrn];
        let totalCorrect = 0;
        let quizzesTaken = 0;

        QUIZ_LESSONS.forEach((slug) => {
          const att = record?.quizAttempts[slug];
          if (att) {
            totalCorrect += att.score;
            quizzesTaken += 1;
          }
        });

        if (quizzesTaken === QUIZ_LESSONS.length) {
          completedAllFourCount += 1;
        }

        const aggregatePct =
          totalPossibleAllFour > 0
            ? Math.round((totalCorrect / totalPossibleAllFour) * 100)
            : 0;

        return {
          student: stu,
          totalCorrect,
          totalPossible: totalPossibleAllFour,
          aggregatePct,
          quizzesTaken,
        };
      })
      .filter(
        (item) =>
          item.quizzesTaken === QUIZ_LESSONS.length && item.aggregatePct < 75
      )
      .sort((a, b) => a.aggregatePct - b.aggregatePct);

    return { perQuiz, attentionList, totalPossibleAllFour, completedAllFourCount };
  }, [filteredStudents, progressMap]);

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

  const comparisonData = quizAnalytics.perQuiz.map((q) => ({
    chapter: pick(q.shortLabel),
    avgScore: q.avgScore,
    turnoutPct: q.turnoutPct,
  }));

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
            Performance Tiers & Engagement Cohorts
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
            icon={<Filter size={14} />}
            className="w-[180px]"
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
            className="group inline-flex h-[38px] items-center justify-center gap-2 rounded-full bg-[#4C2C17] hover:bg-[#016180] text-[#FBF4EE] px-5 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer"
          >
            <FileDown size={16} />
            <span>{t.instructor.exportPdf}</span>
          </button>
        </div>
      </div>

      {/* Row 1: Average Score vs. Turnout by Chapter Quiz (%) | Quiz Performance Tiers */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 ks-card rounded-2xl p-5">
          <h2 className="font-display text-lg font-bold text-[#4C2C17]">
            {language === "fil"
              ? "Average Score at Turnout Bawat Pagsusulit (%)"
              : "Average Score vs. Turnout by Chapter Quiz (%)"}
          </h2>
          <p className="text-xs text-[#4C2C17]/65 mt-0.5">
            {language === "fil"
              ? "Ihambing ang performance at turnout sa apat na kabihasnan."
              : "Compare mastery and completion across all four river-valley civilizations."}
          </p>
          <div className="h-64 w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={comparisonData}
                margin={{ top: 8, right: 12, left: -16, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(76,44,23,0.1)" />
                <XAxis dataKey="chapter" tick={{ fill: "#4C2C17", fontSize: 12 }} />
                <YAxis domain={[0, 100]} tick={{ fill: "#4C2C17", fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Bar
                  dataKey="avgScore"
                  name={language === "fil" ? "Avg Marka (%)" : "Avg Score (%)"}
                  fill="#8C5C47"
                  radius={[6, 6, 0, 0]}
                />
                <Bar
                  dataKey="turnoutPct"
                  name={language === "fil" ? "Turnout (%)" : "Turnout (%)"}
                  fill="#016180"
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
                <Tooltip
                  content={({ active, payload }) => {
                    if (!active || !payload?.length) return null;
                    const entry = payload[0]?.payload as {
                      name: string;
                      value: number;
                      color: string;
                    };
                    const textColor =
                      entry.name === "Not Assessed" ? "#6E6259" : entry.color;
                    return (
                      <div className="rounded-lg bg-white border border-[#4C2C17]/15 shadow-md px-3 py-2 text-xs font-bold">
                        <span style={{ color: textColor }}>
                          {entry.name}: {entry.value}
                        </span>
                      </div>
                    );
                  }}
                />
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

      {/* Row 2: Gender Cohort Summary Table */}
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

      {/* Row 3: Most Incorrectly Answered Question per Quiz */}
      <section className="space-y-3 pt-6 border-t border-[#4C2C17]/12">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8C5C47]">
              {language === "fil"
                ? "Pagsusuri sa Bawat Aytem"
                : "Item-Level Quiz Diagnostics"}
            </span>
            <h2 className="font-display text-xl font-bold text-[#4C2C17]">
              {language === "fil"
                ? "Pinakamadalas na Maling Tanong Bawat Pagsusulit"
                : "Most Incorrectly Answered Question per Quiz"}
            </h2>
          </div>
          <span className="text-xs font-medium text-[#4C2C17]/65">
            {language === "fil"
              ? "Batay sa mga napiling mag-aaral"
              : "Based on currently filtered cohort"}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {quizAnalytics.perQuiz.map((q) => (
            <article
              key={q.slug}
              className="ks-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3 border-t-4"
              style={{ borderTopColor: q.accentColor }}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <span
                    className="font-mono text-[10px] font-bold uppercase tracking-wider"
                    style={{ color: q.accentColor }}
                  >
                    {language === "fil"
                      ? `Pagsusulit #${q.number}`
                      : `Quiz #${q.number}`}{" "}
                    · {pick(q.shortLabel)}
                  </span>
                  <h3 className="font-display text-base font-bold text-[#4C2C17] leading-snug mt-0.5">
                    {pick(q.title)}
                  </h3>
                </div>

                <div className="text-right shrink-0">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#F8EDE5] px-2.5 py-0.5 text-[11px] font-mono font-bold text-[#4C2C17]">
                    {q.completed}/{filteredStudents.length}
                  </span>
                  {q.completed > 0 && (
                    <p className="text-[10px] font-mono text-[#4C2C17]/55 mt-1">
                      Avg {q.avgScore}% · {formatDuration(q.avgDuration)}
                    </p>
                  )}
                </div>
              </div>

              {q.completed === 0 ? (
                <div className="flex-1 min-h-[96px] rounded-xl bg-[#FDF9F6] border border-dashed border-[#4C2C17]/15 px-4 py-4 flex flex-col items-center justify-center text-center gap-2 text-xs text-[#4C2C17]/65">
                  <span className="w-8 h-8 rounded-full bg-[#F8EDE5] border border-[#4C2C17]/10 inline-flex items-center justify-center text-[#8C5C47]">
                    <HelpCircle size={16} />
                  </span>
                  <span>
                    {language === "fil"
                      ? "Wala pang mag-aaral na sumagot sa pagsusulit na ito."
                      : "No student attempts recorded for this quiz yet."}
                  </span>
                </div>
              ) : q.mostMissed ? (
                <div className="rounded-xl bg-[#FDF2E3] border border-[#E3B261]/45 p-3.5 space-y-2.5">
                  <div className="flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-lg bg-[#9E6B24] text-[#FEF08A] font-mono text-[11px] font-bold inline-flex items-center justify-center shrink-0">
                      Q{q.mostMissed.qNumber}
                    </span>
                    <p className="text-xs sm:text-[13px] font-semibold text-[#3B2112] leading-snug">
                      {pick(q.mostMissed.prompt)}
                    </p>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[11px] font-mono">
                      <span className="font-bold text-[#9E6B24] inline-flex items-center gap-1">
                        <AlertCircle size={12} />
                        {q.mostMissed.wrongCount}/{q.mostMissed.totalCount}{" "}
                        {language === "fil" ? "mali" : "incorrect"}
                      </span>
                      <span className="font-bold text-[#4C2C17]">
                        {q.mostMissed.missRate}%{" "}
                        {language === "fil" ? "tasa ng mali" : "miss rate"}
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-[#4C2C17]/10 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#E3B261] to-[#B86B19] transition-all duration-500"
                        style={{ width: `${q.mostMissed.missRate}%` }}
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex-1 min-h-[96px] rounded-xl bg-[#E7F5EE] border border-[#1E7A56]/30 px-4 py-4 flex flex-col items-center justify-center text-center gap-2 text-xs font-semibold text-[#1E7A56]">
                  <span className="w-8 h-8 rounded-full bg-white/80 border border-[#1E7A56]/25 inline-flex items-center justify-center text-[#1E7A56]">
                    <CheckCircle2 size={16} />
                  </span>
                  <span>
                    {language === "fil"
                      ? "100% tama! Walang maling sagot ang naitala."
                      : "100% accuracy! No missed questions recorded."}
                  </span>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* Row 4: Quiz Status Breakdown | Students Needing Follow-Up */}
      <div className="pt-6 border-t border-[#4C2C17]/12 space-y-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#016180]">
            {language === "fil"
              ? "Pakikilahok at Pagsubaybay"
              : "Participation & Follow-Up"}
          </span>
          <h2 className="font-display text-xl font-bold text-[#4C2C17]">
            {language === "fil"
              ? "Katayuan ng Pagsusulit at mga Mag-aaral"
              : "Cohort Readiness & Support"}
          </h2>
        </div>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-6 ks-card rounded-2xl p-5 space-y-4">
          <div>
            <h3 className="font-display text-lg font-bold text-[#4C2C17]">
              {language === "fil"
                ? "Katayuan ng Pagsusulit Bawat Kabanata"
                : "Quiz Status Breakdown"}
            </h3>
            <p className="text-xs text-[#4C2C17]/65 mt-0.5">
              {language === "fil"
                ? "Tapos na, Nakabinbin (binuksan ang aralin), at Hindi pa Nasimulan."
                : "Completed, Pending (lesson opened), and Not Taken counts."}
            </p>
          </div>

          <div className="space-y-3">
            {quizAnalytics.perQuiz.map((q) => {
              const total = Math.max(1, filteredStudents.length);
              return (
                <div key={q.slug} className="space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-[#4C2C17]">
                      #{q.number} · {pick(q.shortLabel)}
                    </span>
                    <span className="font-mono text-[11px] text-[#4C2C17]/70 flex items-center gap-2.5">
                      <span className="text-[#1E7A56] font-bold">
                        {q.completed} Done
                      </span>
                      <span className="text-[#9E6B24] font-bold">
                        {q.pending} Pending
                      </span>
                      <span>{q.notTaken} Unopened</span>
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-[#4C2C17]/10 overflow-hidden flex">
                    <div
                      className="h-full bg-[#1E7A56] transition-all duration-500"
                      style={{ width: `${(q.completed / total) * 100}%` }}
                    />
                    <div
                      className="h-full bg-[#E3B261] transition-all duration-500"
                      style={{ width: `${(q.pending / total) * 100}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-6 ks-card rounded-2xl p-5 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-lg font-bold text-[#4C2C17]">
                {language === "fil"
                  ? "Mga Mag-aaral na Dapat Subaybayan"
                  : "Students Needing Follow-Up"}
              </h3>
              <p className="text-xs text-[#4C2C17]/65 mt-0.5">
                {language === "fil"
                  ? `Kabuuang marka sa lahat ng 4 na pagsusulit ay mababa sa 75% (mula sa ${quizAnalytics.totalPossibleAllFour} aytem).`
                  : `Quiz average below 75% aggregated across all 4 quizzes (${quizAnalytics.totalPossibleAllFour} items total).`}
              </p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FDF2E3] border border-[#E3B261]/50 px-2.5 py-0.5 text-xs font-mono font-bold text-[#9E6B24] shrink-0">
              <Users size={12} />
              {quizAnalytics.attentionList.length}
            </span>
          </div>

          {quizAnalytics.completedAllFourCount === 0 ? (
            <div className="flex-1 min-h-[140px] rounded-xl bg-[#FDF9F6] border border-dashed border-[#4C2C17]/15 px-5 py-6 flex flex-col items-center justify-center text-center gap-2.5">
              <span className="w-10 h-10 rounded-full bg-[#F8EDE5] border border-[#4C2C17]/10 inline-flex items-center justify-center text-[#8C5C47]">
                <HelpCircle size={20} />
              </span>
              <div className="space-y-0.5 max-w-sm">
                <p className="text-xs sm:text-sm font-bold text-[#4C2C17]">
                  {language === "fil"
                    ? "Wala pang nakatapos sa 4 na pagsusulit"
                    : "No students have completed all 4 quizzes yet"}
                </p>
                <p className="text-[11px] sm:text-xs text-[#4C2C17]/60 leading-relaxed">
                  {language === "fil"
                    ? "Lalabas dito ang mga mag-aaral na dapat subaybayan kapag nakompleto na nila ang lahat ng pagsusulit."
                    : "Follow-up alerts will appear here once students finish all 4 quizzes."}
                </p>
              </div>
            </div>
          ) : quizAnalytics.attentionList.length === 0 ? (
            <div className="flex-1 min-h-[140px] rounded-xl bg-[#E7F5EE] border border-[#1E7A56]/30 px-5 py-6 flex flex-col items-center justify-center text-center gap-2.5">
              <span className="w-10 h-10 rounded-full bg-white/80 border border-[#1E7A56]/25 inline-flex items-center justify-center text-[#1E7A56]">
                <CheckCircle2 size={20} />
              </span>
              <div className="space-y-0.5 max-w-sm">
                <p className="text-xs sm:text-sm font-bold text-[#1E7A56]">
                  {language === "fil"
                    ? "Mahusay ang resulta ng klase!"
                    : "All completed students are on track!"}
                </p>
                <p className="text-[11px] sm:text-xs text-[#1E7A56]/85 leading-relaxed">
                  {language === "fil"
                    ? "Lahat ng mag-aaral na nakatapos ng 4 na pagsusulit ay nakakuha ng 75% pataas."
                    : "Everyone who finished all 4 quizzes scored 75% or higher."}
                </p>
              </div>
            </div>
          ) : (
            <ul className="divide-y divide-[#4C2C17]/10 max-h-[168px] overflow-y-auto pr-1">
              {quizAnalytics.attentionList.map((item) => (
                <li
                  key={item.student.lrn}
                  className="py-2.5 flex items-center justify-between gap-3 text-xs"
                >
                  <div className="min-w-0">
                    <p className="font-bold text-[#4C2C17] truncate">
                      {formatLastNameFirst(item.student)}
                    </p>
                    <p className="text-[11px] text-[#4C2C17]/60 font-mono">
                      {item.quizzesTaken}/4{" "}
                      {language === "fil" ? "pagsusulit kinuha" : "quizzes taken"} ·{" "}
                      {item.totalCorrect}/{item.totalPossible}{" "}
                      {language === "fil" ? "tama" : "correct"}
                    </p>
                  </div>

                  <span className="rounded-full bg-[#FDF2E3] border border-[#E3B261]/55 text-[#9E6B24] px-2.5 py-0.5 text-[11px] font-mono font-bold shrink-0">
                    {item.aggregatePct}%
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
      </div>
    </div>
  );
}

export default Reports;
