import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, GraduationCap, LogIn } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";
import { useAnimeEntrance } from "../../hooks/useAnimeEntrance";
import { useLenis } from "../../hooks/useLenis";
import FloatingLangToggle from "../../components/layout/FloatingLangToggle";
import HeroArtifactCanvas from "../../components/three/HeroArtifactCanvas";
import LandingHeader from "./components/LandingHeader";
import LandingSections from "./components/LandingSections";
import KaiSidePeek from "./components/KaiSidePeek";
import { useHeroBubbles } from "./hooks/useHeroBubbles";
import { useTypewriterCycle } from "./hooks/useTypewriterCycle";
import { HERO_STATS, HERO_TYPEWRITER_WORDS } from "./Landing.constants";
import { landingStyles } from "./Landing.styles";

function Landing() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const heroSectionRef = useRef<HTMLElement | null>(null);
  const heroBubblesRef = useRef<HTMLDivElement | null>(null);

  const { currentUser, isAuthLoading } = useAuth();
  const { t, pick, language } = useLanguage();
  const [isCtaHovered, setIsCtaHovered] = useState(false);
  const [isHero3DReady, setIsHero3DReady] = useState(false);
  const isSyncLoading = isAuthLoading || !isHero3DReady;

  const { text: typedWord } = useTypewriterCycle({
    words: HERO_TYPEWRITER_WORDS[language],
  });

  useLenis(true);
  useAnimeEntrance(containerRef, "[data-anime]", [language]);
  useHeroBubbles(heroSectionRef, heroBubblesRef);

  const isLoggedIn = Boolean(currentUser);
  const continueTarget =
    currentUser?.role === "instructor"
      ? "/instructor/dashboard"
      : "/student/dashboard";
  const continueLabel = language === "fil" ? "Magpatuloy" : "Continue";

  const registerTarget = isLoggedIn ? continueTarget : "/register";
  const loginTarget = isLoggedIn ? continueTarget : "/login/student";
  const instructorCtaTarget =
    currentUser?.role === "instructor"
      ? "/instructor/dashboard"
      : "/login/instructor";

  return (
    <div ref={containerRef} className={landingStyles.page}>
      <LandingHeader isSyncLoading={isSyncLoading} />

      <section ref={heroSectionRef} className={landingStyles.heroSection}>
        {/* Subtle Hero-Only Cursor Bubble Trail */}
        <div
          ref={heroBubblesRef}
          aria-hidden="true"
          className={landingStyles.heroBubblesLayer}
        />

        {/* Playful KAI side-peek when hovering "Let's Learn!" */}
        <KaiSidePeek visible={isCtaHovered} />

        <div className={landingStyles.heroGrid}>
          <div className="lg:col-span-6 space-y-6">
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

            <div className="flex flex-col items-start gap-4 pt-2 pb-1 min-h-[96px]">
              {isSyncLoading ? (
                <div
                  aria-hidden="true"
                  className="h-[52px] w-40 rounded-full ks-skeleton"
                />
              ) : (
                <>
                  <div className="flex flex-wrap items-center gap-3.5 ks-fade-in">
                    <Link
                      to={registerTarget}
                      onMouseEnter={() => setIsCtaHovered(true)}
                      onMouseLeave={() => setIsCtaHovered(false)}
                      className={landingStyles.primaryCta}
                    >
                      <span>{isLoggedIn ? continueLabel : t.landing.letsLearn}</span>
                      <span className={landingStyles.primaryCtaIcon}>
                        <ArrowRight size={16} />
                      </span>
                    </Link>

                    {!isLoggedIn && (
                      <Link to={loginTarget} className={landingStyles.secondaryCta}>
                        <span className={landingStyles.secondaryCtaIcon}>
                          <LogIn size={16} />
                        </span>
                        <span>{language === "fil" ? "Mag-log In" : "Log In"}</span>
                      </Link>
                    )}
                  </div>

                  {!isLoggedIn && (
                    <Link
                      to={instructorCtaTarget}
                      className={`${landingStyles.instructorLink} pl-2 ks-fade-in`}
                    >
                      <GraduationCap size={15} className="shrink-0" />
                      <span className="underline decoration-[#8C5C47]/40 underline-offset-4 group-hover:decoration-[#4C2C17]">
                        {language === "fil" ? "Para sa mga Guro" : "For Instructors"}
                      </span>
                      <ArrowRight
                        size={13}
                        className="transition-transform duration-200 group-hover:translate-x-0.5"
                      />
                    </Link>
                  )}
                </>
              )}
            </div>

            <div className={landingStyles.statStrip}>
              {HERO_STATS.map((item) => {
                const tileContent = (
                  <>
                    <div className="flex items-center gap-2">
                      <span
                        className={`font-display text-2xl sm:text-[1.75rem] font-bold leading-none ${item.color}`}
                      >
                        {item.value}
                      </span>
                      <span
                        className={`w-6 h-6 rounded-md inline-flex items-center justify-center shrink-0 ${item.iconBg}`}
                      >
                        {item.icon}
                      </span>
                    </div>
                    <p
                      className={`text-[11px] font-bold uppercase tracking-wider text-[#4C2C17]/70 ${
                        item.href
                          ? "group-hover:text-[#016180] group-hover:underline underline-offset-2 transition-colors"
                          : ""
                      }`}
                    >
                      {pick(item.label)}
                    </p>
                  </>
                );

                return item.href ? (
                  <a
                    key={item.value}
                    href={item.href}
                    className={landingStyles.statTile}
                    title={
                      language === "fil"
                        ? "Tingnan ang 5 kabanata"
                        : "Jump to the 5 chapters"
                    }
                  >
                    {tileContent}
                  </a>
                ) : (
                  <div key={item.value} className={landingStyles.statTile}>
                    {tileContent}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6 mt-6 lg:mt-0">
            <HeroArtifactCanvas
              holdReveal={isAuthLoading}
              onReadyChange={setIsHero3DReady}
            />
          </div>
        </div>
      </section>

      <LandingSections />
      <FloatingLangToggle />
    </div>
  );
}

export default Landing;
