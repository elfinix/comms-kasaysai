import { useRef } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  BookOpenCheck,
  Compass,
  Trophy,
} from "lucide-react";
import { useAuth } from "../../../context/AuthContext";
import { useData } from "../../../context/DataContext";
import { useLanguage } from "../../../context/LanguageContext";
import { useAnimeEntrance } from "../../../hooks/useAnimeEntrance";
import {
  ACHIEVEMENTS,
  getCurrentActiveLesson,
  LESSON_ORDER,
  QUIZ_LESSONS,
} from "../../../services/achievementEngine";
import { LESSONS_BY_SLUG } from "../../../services/lessonsData";
import GenderAvatarIcon from "../../../components/brand/GenderAvatarIcon";
import StatCard from "../../../components/common/StatCard";
import CurrentLessonWidget from "./components/CurrentLessonWidget";
import DashboardCharts from "./components/DashboardCharts";
import KaiMini3DCard from "./components/KaiMini3DCard";
import { dashboardStyles } from "./Dashboard.styles";

function Dashboard() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { studentUser } = useAuth();
  const { getStudentProgress } = useData();
  const { t, pick, language } = useLanguage();

  useAnimeEntrance(containerRef, "[data-anime]", [language]);

  if (!studentUser) return null;

  const progress = getStudentProgress(studentUser.lrn);
  const completedCount = progress.completedLessons.length;
  const completionPct = Math.round((completedCount / LESSON_ORDER.length) * 100);

  const quizAttempts = QUIZ_LESSONS.map(
    (slug) => progress.quizAttempts[slug]
  ).filter(Boolean);
  const quizAvg =
    quizAttempts.length > 0
      ? Math.round(
          quizAttempts.reduce((sum, a) => sum + (a?.percentage ?? 0), 0) /
            quizAttempts.length
        )
      : 0;

  const activeSlug = getCurrentActiveLesson(progress.completedLessons);
  const activeLesson = activeSlug ? LESSONS_BY_SLUG[activeSlug] : null;
  const recentAwards = ACHIEVEMENTS.filter((a) =>
    progress.unlockedAchievements.includes(a.id)
  ).slice(-4);

  return (
    <div ref={containerRef} className="space-y-6">
      <section
        data-anime
        className={dashboardStyles.greetingBanner}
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
          <GenderAvatarIcon gender={studentUser.gender} size="lg" />
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#E3B261]">
              {t.student.welcomeBack}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold mt-0.5 text-[#FBF4EE] truncate">
              {studentUser.firstName} {studentUser.lastName}
            </h1>
            <p className="text-xs font-mono text-[#F8EDE5]/75 mt-1">
              LRN: {studentUser.lrn}
            </p>
          </div>
        </div>

        <Link
          to="/student/learning"
          className={`relative z-10 ${dashboardStyles.learningBtn}`}
        >
          <Compass size={17} />
          <span>{t.nav.learning}</span>
          <ArrowRight
            size={15}
            className="transition-transform duration-200 group-hover:translate-x-0.5"
          />
        </Link>
      </section>

      <section className={dashboardStyles.kpiGrid}>
        <StatCard
          label={t.student.lessonsCompleted}
          value={`${completedCount} / ${LESSON_ORDER.length}`}
          sublabel={`${completionPct}% ${
            language === "fil" ? "ng kurikulum" : "curriculum complete"
          }`}
          icon={<BookOpenCheck size={20} />}
          accent="teal"
        />
        <StatCard
          label={t.student.quizAverage}
          value={quizAttempts.length > 0 ? `${quizAvg}%` : "—"}
          sublabel={`${quizAttempts.length} / ${QUIZ_LESSONS.length} ${
            language === "fil" ? "pagsusulit" : "quizzes taken"
          }`}
          icon={<Trophy size={20} />}
          accent="terracotta"
        />
        <StatCard
          label={t.student.achievementsEarned}
          value={`${progress.unlockedAchievements.length} / ${ACHIEVEMENTS.length}`}
          sublabel={
            language === "fil" ? "Mga Parangal" : "Unlocked milestones"
          }
          icon={<Award size={20} />}
          accent="steel"
        />
        <KaiMini3DCard />
      </section>

      <CurrentLessonWidget
        activeLesson={activeLesson}
        completionPct={completionPct}
      />

      <DashboardCharts progress={progress} completionPct={completionPct} />

      <section data-anime className={dashboardStyles.awardsCard}>
        <div className="flex items-center justify-between gap-2 mb-4">
          <h3 className="font-display text-lg font-bold text-[#4C2C17]">
            {t.student.recentAwards}
          </h3>
          <Link
            to="/student/awards"
            className="text-xs font-bold text-[#016180] hover:underline inline-flex items-center gap-1"
          >
            <span>{t.student.viewAllAwards}</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {recentAwards.length === 0 ? (
          <div className="rounded-2xl bg-[#F8EDE5]/70 border border-dashed border-[#8C5C47]/35 p-6 text-center space-y-2">
            <Award size={28} className="mx-auto text-[#8C5C47]" />
            <p className="text-sm font-semibold text-[#4C2C17]">
              {language === "fil"
                ? "Wala ka pang parangal — tapusin ang A Civil Introduction upang makuha ang iyong unang badge!"
                : "No achievements yet — complete A Civil Introduction to unlock your first badge!"}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {recentAwards.map((award) => (
              <div key={award.id} className={dashboardStyles.awardTile}>
                <div className="w-10 h-10 rounded-xl bg-[#8C5C47] text-[#F8EDE5] flex items-center justify-center shrink-0">
                  <Award size={20} />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#4C2C17] truncate">
                    {pick(award.title)}
                  </p>
                  <p className="text-xs text-[#4C2C17]/70 line-clamp-2 mt-0.5">
                    {pick(award.description)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Dashboard;
