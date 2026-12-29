import { Link } from "react-router-dom";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Bot,
  FileBarChart2,
  GraduationCap,
  Users,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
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
import { formatFullName } from "../../../services/pdfExportService";
import GenderAvatarIcon from "../../../components/brand/GenderAvatarIcon";
import StatCard from "../../../components/common/StatCard";
import { INSTRUCTOR_COHORT_COLORS } from "./Dashboard.constants";
import { instructorDashboardStyles } from "./Dashboard.styles";

function Dashboard() {
  const { instructorUser } = useAuth();
  const { students, progressMap } = useData();
  const { t, language } = useLanguage();

  if (!instructorUser) return null;

  const totalStudents = students.length;
  const avgCompletionPct =
    totalStudents > 0
      ? Math.round(
          (students.reduce(
            (sum, s) => sum + (progressMap[s.lrn]?.completedLessons.length ?? 0),
            0
          ) /
            (totalStudents * LESSON_ORDER.length)) *
            100
        )
      : 0;

  const allScores = students.flatMap((s) =>
    QUIZ_LESSONS.map((q) => progressMap[s.lrn]?.quizAttempts[q]?.percentage).filter(
      (v): v is number => typeof v === "number"
    )
  );
  const classQuizAvg =
    allScores.length > 0
      ? Math.round(allScores.reduce((a, b) => a + b, 0) / allScores.length)
      : 0;

  const totalReflections = students.reduce(
    (sum, s) => sum + Object.keys(progressMap[s.lrn]?.reflections ?? {}).length,
    0
  );

  const quizByCiv = QUIZ_LESSONS.map((slug) => {
    const scores = students
      .map((s) => progressMap[s.lrn]?.quizAttempts[slug]?.percentage)
      .filter((v): v is number => typeof v === "number");
    return {
      name:
        slug === "mesopotamia"
          ? "Mesopotamia"
          : slug === "indus-valley"
            ? "Indus"
            : slug === "ancient-china"
              ? "China"
              : "Egypt",
      avg:
        scores.length > 0
          ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
          : 0,
    };
  });

  const cohortCounts = [
    {
      name: language === "fil" ? "Tapos Lahat (5/5)" : "Completed All (5/5)",
      value: students.filter(
        (s) => (progressMap[s.lrn]?.completedLessons.length ?? 0) === 5
      ).length,
      color: INSTRUCTOR_COHORT_COLORS.completedAll,
    },
    {
      name: language === "fil" ? "Nagpapatuloy (1-4)" : "In Progress (1-4)",
      value: students.filter((s) => {
        const c = progressMap[s.lrn]?.completedLessons.length ?? 0;
        return c >= 1 && c <= 4;
      }).length,
      color: INSTRUCTOR_COHORT_COLORS.inProgress,
    },
    {
      name: language === "fil" ? "Hindi pa Nagsisimula" : "Not Started (0/5)",
      value: students.filter(
        (s) => (progressMap[s.lrn]?.completedLessons.length ?? 0) === 0
      ).length,
      color: INSTRUCTOR_COHORT_COLORS.notStarted,
    },
  ];

  const shortcuts = [
    {
      to: "/instructor/students",
      title: t.nav.students,
      desc:
        language === "fil"
          ? "Tingnan ang profile ng mag-aaral at mag-reset ng password."
          : "Inspect student progress and reset default passwords.",
      icon: <Users size={20} />,
    },
    {
      to: "/instructor/lessons",
      title: t.nav.lessons,
      desc:
        language === "fil"
          ? "Ipakita ang 5 aralin at 360° panorama sa klase."
          : "Present all 5 lessons and 360° panoramas in class.",
      icon: <BookOpen size={20} />,
    },
    {
      to: "/instructor/results",
      title: t.nav.results,
      desc:
        language === "fil"
          ? "Suriin ang mga marka sa bawat pagsusulit."
          : "Analyze per-lesson quiz scores and answer accuracy.",
      icon: <BarChart3 size={20} />,
    },
  ];

  return (
    <div className="space-y-6 ks-fade-in">
      <section
        className="relative overflow-hidden rounded-3xl text-[#F8EDE5] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5 border border-[#4C2C17]/15"
        style={{
          background:
            "linear-gradient(135deg, #2A160B 0%, #3F2313 52%, #5B3521 100%)",
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-12 w-72 h-72 rounded-full opacity-20 blur-3xl"
          style={{
            background: "radial-gradient(circle, #E3B261 0%, transparent 70%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.055]"
          style={{
            backgroundImage: "radial-gradient(#F8EDE5 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        />
        <div className="relative z-10 flex items-center gap-4 min-w-0">
          <div className="rounded-full p-1 bg-[#F8EDE5]/95 shadow-md shrink-0">
            <GenderAvatarIcon gender={instructorUser.gender} size="lg" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#E3B261]">
              {instructorUser.department} · {instructorUser.subject}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold mt-0.5 text-[#FBF4EE] truncate">
              {formatFullName(instructorUser)}
            </h1>
            <p className="text-xs font-mono text-[#F8EDE5]/75 mt-1">
              ID: {instructorUser.instructorId}
            </p>
          </div>
        </div>
        <Link
          to="/instructor/reports"
          className="relative z-10 group inline-flex h-[48px] items-center justify-center gap-2 rounded-full bg-[#E3B261] hover:bg-[#F3DEC5] text-[#2A160B] font-bold px-6 text-sm hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/25 transition-all duration-200 shrink-0"
        >
          <FileBarChart2 size={17} />
          <span>{t.nav.reports}</span>
          <ArrowRight
            size={15}
            className="transition-transform duration-200 group-hover:translate-x-0.5"
          />
        </Link>
      </section>

      <section className={instructorDashboardStyles.kpiGrid}>
        <StatCard
          label={t.instructor.totalStudents}
          value={totalStudents}
          sublabel={language === "fil" ? "Baitang 8 na klase" : "Grade 8 cohort"}
          icon={<Users size={20} />}
          accent="teal"
        />
        <StatCard
          label={t.instructor.avgCompletion}
          value={`${avgCompletionPct}%`}
          sublabel={language === "fil" ? "Sa 5 kabanata" : "Across 5 chapters"}
          icon={<GraduationCap size={22} />}
          accent="steel"
        />
        <StatCard
          label={t.instructor.classQuizAvg}
          value={allScores.length > 0 ? `${classQuizAvg}%` : "—"}
          sublabel={`${allScores.length} ${language === "fil" ? "pagsusulit" : "quiz submissions"}`}
          icon={<BarChart3 size={22} />}
          accent="terracotta"
        />
        <StatCard
          label={t.instructor.totalReflections}
          value={totalReflections}
          sublabel="KAI Journal entries"
          icon={<Bot size={22} />}
          accent="espresso"
        />
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 ks-card rounded-2xl p-5">
          <h2 className="font-display text-lg font-bold text-[#4C2C17]">
            {language === "fil"
              ? "Karaniwang Marka Bawat Kabihasnan"
              : "Average Quiz Score by Civilization"}
          </h2>
          <div className="h-60 w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={quizByCiv} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(76,44,23,0.1)" />
                <XAxis dataKey="name" tick={{ fill: "#4C2C17", fontSize: 12 }} />
                <YAxis domain={[0, 100]} tick={{ fill: "#4C2C17", fontSize: 12 }} />
                <Tooltip formatter={(v: number) => [`${v}%`, "Avg"]} />
                <Bar dataKey="avg" fill="#016180" radius={[8, 8, 0, 0]} maxBarSize={48} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-5 ks-card rounded-2xl p-5 flex flex-col justify-between">
          <h2 className="font-display text-lg font-bold text-[#4C2C17]">
            {language === "fil" ? "Antas ng Pag-usad ng Klase" : "Class Progress Distribution"}
          </h2>
          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={cohortCounts}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={48}
                  outerRadius={76}
                  paddingAngle={3}
                >
                  {cohortCounts.map((c, idx) => (
                    <Cell key={idx} fill={c.color} />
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
          </div>
          <div className="flex flex-wrap gap-3 text-xs">
            {cohortCounts.map((c) => (
              <span key={c.name} className="inline-flex items-center gap-1.5 font-semibold">
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: c.color }}
                />
                {c.name}: {c.value}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {shortcuts.map((item) => (
          <Link key={item.to} to={item.to} className={instructorDashboardStyles.shortcutCard}>
            <div className="w-10 h-10 rounded-xl bg-[#016180]/10 text-[#016180] flex items-center justify-center">
              {item.icon}
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-[#4C2C17]">
                {item.title}
              </h3>
              <p className="text-xs text-[#4C2C17]/70 mt-1">{item.desc}</p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-[#016180]">
              <span>{t.common.view}</span>
              <ArrowRight size={14} />
            </span>
          </Link>
        ))}
      </section>
    </div>
  );
}

export default Dashboard;
