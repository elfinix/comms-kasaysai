import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useLanguage } from "../../../../context/LanguageContext";
import { LESSON_ORDER, QUIZ_LESSONS } from "../../../../services/achievementEngine";
import type { StudentProgressRecord } from "../../../../services/types";
import {
  DASHBOARD_CHART_COLORS,
  getShortCivLabel,
} from "../Dashboard.constants";

interface DashboardChartsProps {
  progress: StudentProgressRecord;
  completionPct: number;
}

function DashboardCharts({ progress, completionPct }: DashboardChartsProps) {
  const { t, language } = useLanguage();
  const completedCount = progress.completedLessons.length;

  const quizChartData = QUIZ_LESSONS.map((slug) => ({
    name: getShortCivLabel(slug, language),
    score: progress.quizAttempts[slug]?.percentage ?? 0,
    taken: Boolean(progress.quizAttempts[slug]),
  }));

  const progressPieData = [
    {
      name: t.common.completed,
      value: completedCount,
      color: DASHBOARD_CHART_COLORS.completed,
    },
    {
      name: language === "fil" ? "Natitira" : "Remaining",
      value: Math.max(0, LESSON_ORDER.length - completedCount),
      color: DASHBOARD_CHART_COLORS.remaining,
    },
  ];

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <div data-anime className="lg:col-span-7 ks-card rounded-2xl p-5">
        <div className="mb-4">
          <h3 className="font-display text-lg font-bold text-[#4C2C17]">
            {language === "fil"
              ? "Mga Marka sa Pagsusulit"
              : "Quiz Performance by Civilization"}
          </h3>
          <p className="text-xs text-[#4C2C17]/65">
            {language === "fil"
              ? "75% ang pamantayan para sa isang Achievement"
              : "75% benchmark line for an award"}
          </p>
        </div>

        <div className="h-60 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={quizChartData}
              margin={{ top: 10, right: 12, left: -16, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(76,44,23,0.1)" />
              <XAxis dataKey="name" tick={{ fill: "#4C2C17", fontSize: 12 }} />
              <YAxis domain={[0, 100]} tick={{ fill: "#4C2C17", fontSize: 12 }} />
              <Tooltip
                formatter={(value: number) => [`${value}%`, "Score"]}
                contentStyle={{
                  borderRadius: 12,
                  borderColor: "#4A8CB0",
                  backgroundColor: "#FDF9F6",
                }}
              />
              <ReferenceLine
                y={75}
                stroke={DASHBOARD_CHART_COLORS.benchmarkLine}
                strokeDasharray="4 4"
              />
              <Bar dataKey="score" radius={[8, 8, 0, 0]} maxBarSize={46}>
                {quizChartData.map((entry, idx) => (
                  <Cell
                    key={idx}
                    fill={
                      !entry.taken
                        ? DASHBOARD_CHART_COLORS.untaken
                        : entry.score === 100
                          ? DASHBOARD_CHART_COLORS.perfect
                          : entry.score >= 75
                            ? DASHBOARD_CHART_COLORS.proficient
                            : DASHBOARD_CHART_COLORS.developing
                    }
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div
        data-anime
        className="lg:col-span-5 ks-card rounded-2xl p-5 flex flex-col justify-between"
      >
        <div>
          <h3 className="font-display text-lg font-bold text-[#4C2C17]">
            {language === "fil" ? "Pag-usad ng Kurikulum" : "Curriculum Completion"}
          </h3>
          <p className="text-xs text-[#4C2C17]/65">
            {completedCount} of {LESSON_ORDER.length}{" "}
            {language === "fil" ? "kabanata natapos" : "chapters finished"}
          </p>
        </div>

        <div className="h-52 w-full relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={progressPieData}
                dataKey="value"
                nameKey="name"
                innerRadius={56}
                outerRadius={80}
                paddingAngle={
                  completedCount === 0 || completedCount === LESSON_ORDER.length
                    ? 0
                    : 3
                }
              >
                {progressPieData.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                wrapperStyle={{ zIndex: 30 }}
                content={({ active, payload }) => {
                  if (!active || !payload?.length) return null;
                  const entry = payload[0]?.payload as {
                    name: string;
                    value: number;
                    color: string;
                  };
                  return (
                    <div className="rounded-lg bg-white border border-[#4C2C17]/15 shadow-md px-3 py-2 text-xs font-bold">
                      <span style={{ color: entry.color }}>
                        {entry.name}: {entry.value}
                      </span>
                    </div>
                  );
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 z-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="font-display text-2xl font-bold text-[#016180]">
              {completionPct}%
            </span>
            <span className="text-[11px] font-semibold text-[#4C2C17]/65">
              {t.common.completed}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DashboardCharts;
