import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, GraduationCap, Sparkles } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";
import { useAnimeEntrance } from "../../hooks/useAnimeEntrance";
import { useLenis } from "../../hooks/useLenis";
import FloatingLangToggle from "../../components/layout/FloatingLangToggle";
import HeroArtifactCanvas from "../../components/three/HeroArtifactCanvas";
import LandingHeader from "./components/LandingHeader";
import LandingSections from "./components/LandingSections";
import { HERO_STATS } from "./Landing.constants";
import { landingStyles } from "./Landing.styles";

function Landing() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { currentUser } = useAuth();
  const { t, pick, language } = useLanguage();

  useLenis(true);
  useAnimeEntrance(containerRef, "[data-anime]", [language]);

  const studentCtaTarget =
    currentUser?.role === "student" ? "/student/dashboard" : "/login/student";
  const instructorCtaTarget =
    currentUser?.role === "instructor"
      ? "/instructor/dashboard"
      : "/login/instructor";

  return (
    <div ref={containerRef} className={landingStyles.page}>
      <LandingHeader />

      <section className={landingStyles.heroSection}>
        <div className={landingStyles.heroGrid}>
          <div className="lg:col-span-6 space-y-5" data-anime>
            <div className={landingStyles.heroBadge}>
              <Sparkles size={14} className="text-[#8C5C47]" />
              <span>{t.landing.heroBadge}</span>
            </div>

            <h1 className={landingStyles.heroTitle}>{t.landing.heroTitle}</h1>
            <p className={landingStyles.heroSubtitle}>{t.landing.heroSubtitle}</p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link to={studentCtaTarget} className={landingStyles.primaryCta}>
                <span>
                  {currentUser?.role === "student"
                    ? t.landing.goToStudentPanel
                    : t.landing.letsLearn}
                </span>
                <ArrowRight size={17} />
              </Link>

              <Link to={instructorCtaTarget} className={landingStyles.secondaryCta}>
                <GraduationCap size={17} />
                <span>
                  {currentUser?.role === "instructor"
                    ? t.landing.goToInstructorPanel
                    : t.landing.instructors}
                </span>
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-4 max-w-md">
              {HERO_STATS.map((item) => (
                <div key={item.value} className={landingStyles.statTile}>
                  <p className={`font-display text-xl font-bold ${item.color}`}>
                    {item.value}
                  </p>
                  <p className="text-[11px] font-semibold text-[#4C2C17]/70">
                    {pick(item.label)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6" data-anime>
            <HeroArtifactCanvas />
          </div>
        </div>
      </section>

      <LandingSections />
      <FloatingLangToggle />
    </div>
  );
}

export default Landing;
