import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, GraduationCap } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";
import { useAnimeEntrance } from "../../hooks/useAnimeEntrance";
import { useLenis } from "../../hooks/useLenis";
import FloatingLangToggle from "../../components/layout/FloatingLangToggle";
import HeroArtifactCanvas from "../../components/three/HeroArtifactCanvas";
import LandingHeader from "./components/LandingHeader";
import LandingSections from "./components/LandingSections";
import { useHeroBubbles } from "./hooks/useHeroBubbles";
import { useTypewriterCycle } from "./hooks/useTypewriterCycle";
import { HERO_STATS, HERO_TYPEWRITER_WORDS } from "./Landing.constants";
import { landingStyles } from "./Landing.styles";

function Landing() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const heroSectionRef = useRef<HTMLElement | null>(null);
  const heroBubblesRef = useRef<HTMLDivElement | null>(null);

  const { currentUser } = useAuth();
  const { t, pick, language } = useLanguage();

  const { text: typedWord } = useTypewriterCycle({
    words: HERO_TYPEWRITER_WORDS[language],
  });

  useLenis(true);
  useAnimeEntrance(containerRef, "[data-anime]", [language]);
  useHeroBubbles(heroSectionRef, heroBubblesRef);

  const studentCtaTarget =
    currentUser?.role === "student" ? "/student/dashboard" : "/login/student";
  const instructorCtaTarget =
    currentUser?.role === "instructor"
      ? "/instructor/dashboard"
      : "/login/instructor";

  return (
    <div ref={containerRef} className={landingStyles.page}>
      <LandingHeader />

      <section ref={heroSectionRef} className={landingStyles.heroSection}>
        {/* Subtle Hero-Only Cursor Bubble Trail */}
        <div
          ref={heroBubblesRef}
          aria-hidden="true"
          className={landingStyles.heroBubblesLayer}
        />

        <div className={landingStyles.heroGrid}>
          <div className="lg:col-span-6 space-y-6" data-anime>
            <h1 className={landingStyles.heroTitle}>
              {language === "fil" ? (
                <>
                  <span className={landingStyles.heroLine}>Lakbayin ang</span>
                  <span className={landingStyles.heroTypewriterLine}>
                    Sinaunang{" "}
                    <span className={landingStyles.typewriterWord}>
                      <span>{typedWord || "\u00A0"}</span>
                      <span
                        className={landingStyles.typewriterCursor}
                        aria-hidden="true"
                      />
                    </span>
                  </span>
                  <span className={landingStyles.heroLine}>
                    sa Makabagong Paraan
                  </span>
                </>
              ) : (
                <>
                  <span className={landingStyles.heroLine}>Walk Through the</span>
                  <span className={landingStyles.heroTypewriterLine}>
                    Ancient{" "}
                    <span className={landingStyles.typewriterWord}>
                      <span>{typedWord || "\u00A0"}</span>
                      <span
                        className={landingStyles.typewriterCursor}
                        aria-hidden="true"
                      />
                    </span>
                  </span>
                  <span className={landingStyles.heroLine}>Like Never Before</span>
                </>
              )}
            </h1>

            <p className={landingStyles.heroSubtitle}>{t.landing.heroSubtitle}</p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link to={studentCtaTarget} className={landingStyles.primaryCta}>
                <span>
                  {currentUser?.role === "student"
                    ? t.landing.goToStudentPanel
                    : t.landing.letsLearn}
                </span>
                <span className={landingStyles.primaryCtaIcon}>
                  <ArrowRight size={16} />
                </span>
              </Link>

              <Link to={instructorCtaTarget} className={landingStyles.secondaryCta}>
                <span className={landingStyles.secondaryCtaIcon}>
                  <GraduationCap size={16} />
                </span>
                <span>
                  {currentUser?.role === "instructor"
                    ? t.landing.goToInstructorPanel
                    : t.landing.instructors}
                </span>
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-3 max-w-lg">
              {HERO_STATS.map((item) => {
                const tileContent = (
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-display text-xl sm:text-2xl font-bold leading-none ${item.color}`}
                      >
                        {item.value}
                      </span>
                      <span
                        className={`w-7 h-7 rounded-lg inline-flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 ${item.iconBg}`}
                      >
                        {item.icon}
                      </span>
                    </div>
                    <p className="text-[11px] font-bold tracking-wide text-[#4C2C17]/75 truncate">
                      {pick(item.label)}
                    </p>
                  </div>
                );

                return item.href ? (
                  <a
                    key={item.value}
                    href={item.href}
                    style={{ borderTopColor: item.accentHex }}
                    className={`${landingStyles.statTile} block`}
                    title={
                      language === "fil"
                        ? "Tingnan ang 5 kabanata"
                        : "Jump to the 5 chapters"
                    }
                  >
                    {tileContent}
                  </a>
                ) : (
                  <div
                    key={item.value}
                    style={{ borderTopColor: item.accentHex }}
                    className={landingStyles.statTile}
                  >
                    {tileContent}
                  </div>
                );
              })}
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
