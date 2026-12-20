import { Award, CheckCircle2, Lock, Trophy } from "lucide-react";
import { useAuth } from "../../../context/AuthContext";
import { useData } from "../../../context/DataContext";
import { useLanguage } from "../../../context/LanguageContext";
import { usePreferences } from "../../../context/PreferencesContext";
import { ACHIEVEMENTS } from "../../../services/achievementEngine";
import { awardsStyles } from "./Awards.styles";

function Awards() {
  const { studentUser } = useAuth();
  const { getStudentProgress } = useData();
  const { t, pick, language } = useLanguage();
  const { defaultLayout } = usePreferences();

  if (!studentUser) return null;

  const progress = getStudentProgress(studentUser.lrn);
  const earnedSet = new Set(progress.unlockedAchievements);
  const earnedList = ACHIEVEMENTS.filter((a) => earnedSet.has(a.id));
  const lockedList = ACHIEVEMENTS.filter((a) => !earnedSet.has(a.id));
  const pct = Math.round((earnedList.length / ACHIEVEMENTS.length) * 100);
  const containerClass =
    defaultLayout === "card" ? awardsStyles.gridCard : awardsStyles.gridRows;

  return (
    <div className="space-y-6 ks-fade-in">
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-[#8C5C47]">
          {language === "fil" ? "12 Makasaysayang Parangal" : "12 Historical Milestones"}
        </span>
        <h1 className="font-display text-3xl font-bold text-[#4C2C17] mt-1">
          {t.student.awardsTitle}
        </h1>
      </div>

      <section className={awardsStyles.progressBanner}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#8C5C47] flex items-center justify-center shadow-md">
              <Trophy size={24} />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#F8EDE5]/75">
                {language === "fil" ? "Progreso ng mga Parangal" : "Achievement Progress"}
              </p>
              <p className="font-display text-2xl font-bold">
                {earnedList.length} / {ACHIEVEMENTS.length}{" "}
                <span className="text-base font-normal text-[#F8EDE5]/80">
                  ({pct}%)
                </span>
              </p>
            </div>
          </div>
          <span className="rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold">
            {earnedList.length === ACHIEVEMENTS.length
              ? "Grand Master!"
              : `${lockedList.length} ${language === "fil" ? "natitira" : "remaining"}`}
          </span>
        </div>

        <div className="h-3 rounded-full bg-black/25 overflow-hidden">
          <div
            className="h-full rounded-full bg-[#F8EDE5] transition-all duration-500"
            style={{ width: `${Math.max(pct, 2)}%` }}
          />
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#4C2C17] flex items-center gap-2">
          <CheckCircle2 size={20} className="text-[#1E7A56]" />
          <span>
            {t.student.earnedAwards} ({earnedList.length})
          </span>
        </h2>

        {earnedList.length === 0 ? (
          <div className="ks-card rounded-2xl p-6 text-center text-sm text-[#4C2C17]/70">
            {language === "fil"
              ? "Tapusin ang A Civil Introduction upang mabuksan ang iyong unang parangal."
              : "Complete A Civil Introduction to unlock your very first achievement."}
          </div>
        ) : (
          <div className={containerClass}>
            {earnedList.map((award) => (
              <div key={award.id} className={awardsStyles.earnedTile}>
                <div className="w-11 h-11 rounded-xl bg-[#8C5C47] text-[#F8EDE5] flex items-center justify-center shrink-0 shadow-xs">
                  <Award size={22} />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#1E7A56]">
                    {award.category}
                  </span>
                  <h3 className="font-display text-base font-bold text-[#4C2C17]">
                    {pick(award.title)}
                  </h3>
                  <p className="text-xs text-[#4C2C17]/75 mt-0.5 leading-relaxed">
                    {pick(award.description)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#4C2C17]/80 flex items-center gap-2">
          <Lock size={19} className="text-[#4C2C17]/55" />
          <span>
            {t.student.lockedAwards} ({lockedList.length})
          </span>
        </h2>

        <div className={containerClass}>
          {lockedList.map((award) => (
            <div key={award.id} className={awardsStyles.lockedTile}>
              <div className="w-11 h-11 rounded-xl bg-[#4C2C17]/12 text-[#4C2C17]/55 flex items-center justify-center shrink-0">
                <Lock size={20} />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#4C2C17]/55">
                  {award.category}
                </span>
                <h3 className="font-display text-base font-bold text-[#4C2C17]/80">
                  {pick(award.title)}
                </h3>
                <p className="text-xs text-[#4C2C17]/65 mt-0.5">
                  {pick(award.criteria)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Awards;
