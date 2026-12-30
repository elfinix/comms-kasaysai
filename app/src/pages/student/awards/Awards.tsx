import { useState, type ReactNode } from "react";
import {
  Award,
  CheckCircle2,
  Compass,
  Crown,
  Gem,
  Landmark,
  Lock,
  Medal,
  ScrollText,
  ShieldCheck,
  Star,
  Sun,
  Trophy,
} from "lucide-react";
import { useAuth } from "../../../context/AuthContext";
import { useData } from "../../../context/DataContext";
import { useLanguage } from "../../../context/LanguageContext";
import { usePreferences } from "../../../context/PreferencesContext";
import { ACHIEVEMENTS } from "../../../services/achievementEngine";
import type { AchievementDefinition } from "../../../services/types";
import { awardsStyles } from "./Awards.styles";

type CategoryFilter = "all" | AchievementDefinition["category"];

const CATEGORY_META: Record<
  AchievementDefinition["category"],
  {
    label: { en: string; fil: string };
    cardBg: string;
    borderClass: string;
    iconBg: string;
    pill: string;
    title: string;
    desc: string;
    date: string;
    sheen: string;
  }
> = {
  completion: {
    label: { en: "Completion", fil: "Pagtatapos" },
    cardBg: "linear-gradient(135deg, #0E7A9C 0%, #016180 55%, #01455C 100%)",
    borderClass: "border-white/15",
    iconBg: "bg-white/18 text-[#FBF4EE] border border-white/20",
    pill: "bg-white/18 text-[#FBF4EE]",
    title: "text-[#FBF4EE]",
    desc: "text-[#F8EDE5]/85",
    date: "text-[#F8EDE5]/70",
    sheen: "via-white/28",
  },
  mastery: {
    label: { en: "Mastery", fil: "Kahusayan" },
    cardBg: "linear-gradient(135deg, #F6D78F 0%, #E3B261 58%, #D49B42 100%)",
    borderClass: "border-[#8C5C47]/25",
    iconBg: "bg-[#2A160B]/12 text-[#2A160B] border border-[#2A160B]/15",
    pill: "bg-[#2A160B]/12 text-[#2A160B]",
    title: "text-[#2A160B]",
    desc: "text-[#3B2112]/88",
    date: "text-[#3B2112]/65",
    sheen: "via-white/45",
  },
  milestone: {
    label: { en: "Milestone", fil: "Yugto" },
    cardBg: "linear-gradient(135deg, #A36B53 0%, #8C5C47 55%, #5E3B2C 100%)",
    borderClass: "border-white/15",
    iconBg: "bg-white/18 text-[#FBF4EE] border border-white/20",
    pill: "bg-white/18 text-[#FBF4EE]",
    title: "text-[#FBF4EE]",
    desc: "text-[#F8EDE5]/85",
    date: "text-[#F8EDE5]/70",
    sheen: "via-white/26",
  },
};

const GRAND_MASTER_STYLE = {
  cardBg: "linear-gradient(135deg, #2A160B 0%, #1B0E07 52%, #4C2C17 100%)",
  borderClass: "border-[#E3B261]/65 ring-1 ring-[#E3B261]/30",
  iconBg: "bg-[#E3B261]/22 text-[#E3B261] border border-[#E3B261]/45",
  pill: "bg-[#E3B261] text-[#2A160B]",
  title: "text-[#F3D28A]",
  desc: "text-[#F8EDE5]/88",
  date: "text-[#E3B261]/80",
  sheen: "via-[#E3B261]/32",
};

function renderAchievementIcon(iconName: string, size = 21): ReactNode {
  switch (iconName) {
    case "Compass":
      return <Compass size={size} />;
    case "ScrollText":
      return <ScrollText size={size} />;
    case "Sun":
      return <Sun size={size} />;
    case "Landmark":
      return <Landmark size={size} />;
    case "Crown":
      return <Crown size={size} />;
    case "Star":
      return <Star size={size} />;
    case "ShieldCheck":
      return <ShieldCheck size={size} />;
    case "Trophy":
      return <Trophy size={size} />;
    case "Medal":
      return <Medal size={size} />;
    case "Gem":
      return <Gem size={size} />;
    case "Award":
    case "Sparkles":
    default:
      return <Award size={size} />;
  }
}

function Awards() {
  const { studentUser } = useAuth();
  const { getStudentProgress } = useData();
  const { t, pick, language } = useLanguage();
  const { defaultLayout } = usePreferences();
  const [filter, setFilter] = useState<CategoryFilter>("all");

  if (!studentUser) return null;

  const progress = getStudentProgress(studentUser.lrn);
  const earnedSet = new Set(progress.unlockedAchievements);

  const totalEarned = ACHIEVEMENTS.filter((a) => earnedSet.has(a.id)).length;
  const totalLocked = ACHIEVEMENTS.length - totalEarned;
  const pct = Math.round((totalEarned / ACHIEVEMENTS.length) * 100);

  const filtered =
    filter === "all"
      ? ACHIEVEMENTS
      : ACHIEVEMENTS.filter((a) => a.category === filter);

  const earnedList = filtered.filter((a) => earnedSet.has(a.id));
  const lockedList = filtered.filter((a) => !earnedSet.has(a.id));

  const containerClass =
    defaultLayout === "card" ? awardsStyles.gridCard : awardsStyles.gridRows;

  const countFor = (cat: AchievementDefinition["category"]) => {
    const items = ACHIEVEMENTS.filter((a) => a.category === cat);
    const done = items.filter((a) => earnedSet.has(a.id)).length;
    return `${done}/${items.length}`;
  };

  return (
    <div className="space-y-6 ks-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#8C5C47]">
            {language === "fil"
              ? "Makasaysayang Achievements"
              : "Historical Milestones"}
          </span>
          <h1 className="font-display text-3xl font-bold text-[#4C2C17] mt-1">
            {t.student.awardsTitle}
          </h1>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5 rounded-full bg-white border border-[#4C2C17]/12 p-1 self-start sm:self-auto">
          {(
            [
              { id: "all", label: language === "fil" ? "Lahat" : "All" },
              {
                id: "completion",
                label: pick(CATEGORY_META.completion.label),
              },
              { id: "mastery", label: pick(CATEGORY_META.mastery.label) },
              { id: "milestone", label: pick(CATEGORY_META.milestone.label) },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                filter === item.id
                  ? "bg-[#016180] text-[#FBF4EE]"
                  : "text-[#4C2C17]/70 hover:text-[#4C2C17] hover:bg-[#F8EDE5]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Rich Espresso Hero Progress Banner */}
      <section
        className={awardsStyles.progressBanner}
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

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-13 h-13 rounded-2xl bg-[#E3B261]/20 border border-[#E3B261]/35 text-[#E3B261] flex items-center justify-center shrink-0">
              <Trophy size={26} />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#E3B261]">
                {language === "fil"
                  ? "Progreso ng Achievements"
                  : "Achievement Progress"}
              </p>
              <p className="font-display text-2xl sm:text-3xl font-bold text-[#FBF4EE] tabular-nums">
                {totalEarned} / {ACHIEVEMENTS.length}{" "}
                <span className="text-base font-sans font-semibold text-[#F8EDE5]/75">
                  ({pct}%)
                </span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(["completion", "mastery", "milestone"] as const).map((cat) => (
              <div
                key={cat}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F8EDE5]/10 border border-[#F8EDE5]/15 px-3 py-1.5 text-[11px] font-semibold text-[#F8EDE5]/90"
              >
                <span className="opacity-75">{pick(CATEGORY_META[cat].label)}</span>
                <span className="font-mono font-bold text-[#E3B261]">
                  {countFor(cat)}
                </span>
              </div>
            ))}
            <span className="rounded-full bg-[#016180] px-3.5 py-1.5 text-[11px] font-bold text-[#FBF4EE]">
              {totalEarned === ACHIEVEMENTS.length
                ? "Grand Master!"
                : `${totalLocked} ${language === "fil" ? "natitira" : "remaining"}`}
            </span>
          </div>
        </div>

        <div className="relative z-10 h-2.5 rounded-full bg-black/30 overflow-hidden border border-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#E3B261] to-[#F8EDE5] transition-all duration-700"
            style={{ width: `${pct}%` }}
          />
        </div>
      </section>

      {/* Earned Achievements */}
      <section className="space-y-3.5">
        <h2 className="font-display text-xl font-bold text-[#4C2C17] flex items-center gap-2">
          <CheckCircle2 size={20} className="text-[#1E7A56]" />
          <span>
            {t.student.earnedAwards} ({earnedList.length})
          </span>
        </h2>

        {earnedList.length === 0 ? (
          <div className="rounded-2xl bg-white border border-dashed border-[#8C5C47]/35 p-6 text-center text-sm text-[#4C2C17]/70">
            {filter === "all"
              ? language === "fil"
                ? "Tapusin ang \"A Civil Introduction\" upang mabuksan ang iyong unang Achievement."
                : "Complete \"A Civil Introduction\" to unlock your very first achievement."
              : language === "fil"
                ? "Wala ka pang nakukuhang Achievement sa kategoryang ito."
                : "No achievements earned in this category yet."}
          </div>
        ) : (
          <div className={containerClass}>
            {earnedList.map((award) => {
              const meta = CATEGORY_META[award.category];
              const isGrandMaster = award.id === "perfect-all-quizzes";
              const style = isGrandMaster ? GRAND_MASTER_STYLE : meta;
              const earnedDate = progress.achievementDates[award.id];
              return (
                <div
                  key={award.id}
                  className={`${awardsStyles.earnedTile} ${style.borderClass}`}
                  style={{ background: style.cardBg }}
                >
                  {/* Diagonal glass sheen sweep on hover */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-y-0 -left-[120%] w-[65%] -skew-x-[22deg] bg-gradient-to-r from-transparent ${style.sheen} to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[360%]`}
                  />

                  <div
                    className={`relative z-10 w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 ${style.iconBg}`}
                  >
                    {renderAchievementIcon(award.iconName, 22)}
                  </div>
                  <div className="relative z-10 min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${style.pill}`}
                      >
                        {isGrandMaster
                          ? "Grand Master"
                          : pick(meta.label)}
                      </span>
                      {earnedDate && (
                        <span className={`text-[10px] font-mono ${style.date}`}>
                          {new Date(earnedDate).toLocaleDateString(
                            language === "fil" ? "fil-PH" : "en-US",
                            { month: "short", day: "numeric" }
                          )}
                        </span>
                      )}
                    </div>
                    <h3 className={`font-display text-base font-bold mt-1.5 ${style.title}`}>
                      {pick(award.title)}
                    </h3>
                    <p className={`text-xs mt-0.5 leading-relaxed ${style.desc}`}>
                      {pick(award.description)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Locked Achievements */}
      {lockedList.length > 0 && (
        <section className="space-y-3.5">
          <h2 className="font-display text-xl font-bold text-[#4C2C17]/80 flex items-center gap-2">
            <Lock size={18} className="text-[#4C2C17]/55" />
            <span>
              {t.student.lockedAwards} ({lockedList.length})
            </span>
          </h2>

          <div className={containerClass}>
            {lockedList.map((award) => {
              const meta = CATEGORY_META[award.category];
              return (
                <div key={award.id} className={awardsStyles.lockedTile}>
                  <div className="relative w-12 h-12 rounded-xl bg-[#4C2C17]/8 text-[#4C2C17]/40 flex items-center justify-center shrink-0">
                    {renderAchievementIcon(award.iconName, 21)}
                    <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-white border border-[#4C2C17]/20 text-[#4C2C17]/60 inline-flex items-center justify-center">
                      <Lock size={10} />
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="inline-block rounded-full bg-[#4C2C17]/[0.06] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#4C2C17]/55">
                      {pick(meta.label)}
                    </span>
                    <h3 className="font-display text-base font-bold text-[#4C2C17]/78 mt-1.5">
                      {pick(award.title)}
                    </h3>
                    <p className="text-xs text-[#4C2C17]/60 mt-0.5 leading-relaxed">
                      {pick(award.criteria)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}

export default Awards;
