import { Link } from "react-router-dom";
import { ArrowRight, GraduationCap, LogIn } from "lucide-react";
import { useAuth } from "../../../context/AuthContext";
import { useLanguage } from "../../../context/LanguageContext";

function FinalCtaSection() {
  const { currentUser, isAuthLoading } = useAuth();
  const { t, language } = useLanguage();

  const primaryHref =
    currentUser?.role === "student"
      ? "/student/dashboard"
      : currentUser?.role === "instructor"
        ? "/instructor/dashboard"
        : "/register";

  const primaryLabel = currentUser
    ? language === "fil"
      ? "Magpatuloy"
      : "Continue"
    : t.landing.letsLearn;

  return (
    <section
      className="relative overflow-hidden py-16 sm:py-20 px-4 sm:px-6 text-[#F8EDE5] border-b border-white/10"
      style={{
        background:
          "linear-gradient(135deg, #2A160B 0%, #3F2313 48%, #5B3521 100%)",
      }}
    >
      {/* Subtle warm ambient accents & heritage dot pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-16 w-80 h-80 rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, #E3B261 0%, transparent 70%)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-16 w-80 h-80 rounded-full opacity-18 blur-3xl"
        style={{ background: "radial-gradient(circle, #8C5C47 0%, transparent 70%)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.055]"
        style={{
          backgroundImage: "radial-gradient(#F8EDE5 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div
        data-anime
        className="relative z-10 max-w-6xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-8"
      >
        <div className="max-w-2xl space-y-3">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#E3B261]">
            <span className="w-6 h-[2px] bg-[#E3B261]/80 rounded-full" />
            {language === "fil" ? "Handa Ka Na Ba?" : "Ready to Begin?"}
          </span>

          <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#FBF4EE] leading-tight">
            {language === "fil" ? (
              <>
                Simulan ang Iyong Paglalakbay sa{" "}
                <span>
                  KASAYS<span className="text-[#E3B261]">AI</span>
                </span>
              </>
            ) : (
              <>
                Start Your Ancient World Journey with{" "}
                <span>
                  KASAYS<span className="text-[#E3B261]">AI</span>
                </span>
              </>
            )}
          </h2>

          <p className="text-sm sm:text-base text-[#F8EDE5]/85 leading-relaxed max-w-xl">
            {language === "fil"
              ? "Tuklasin ang limang makasaysayang kabanata, galugarin ang apat na 360° panorama, magnilay kasama si KAI, at mangolekta ng 12 Achievements."
              : "Explore five historical chapters, tour four 360° civilizations, reflect with KAI, and unlock all 12 achievements along the way."}
          </p>
        </div>

        <div className="flex flex-col items-stretch sm:items-center gap-4 shrink-0 min-h-[52px]">
          {isAuthLoading ? (
            <div
              aria-hidden="true"
              className="h-[52px] w-40 rounded-full bg-[#F8EDE5]/15 animate-pulse"
            />
          ) : (
            <>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 ks-fade-in">
                <Link
                  to={primaryHref}
                  className="group inline-flex h-[52px] items-center justify-center gap-2.5 rounded-full bg-[#E3B261] pl-6 pr-2.5 text-sm font-bold text-[#2A160B] hover:bg-[#F3DEC5] hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/25 active:scale-[0.98] transition-all duration-200 whitespace-nowrap"
                >
                  <span>{primaryLabel}</span>
                  <span className="w-8 h-8 rounded-full bg-[#2A160B] text-[#FBF4EE] inline-flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5">
                    <ArrowRight size={16} />
                  </span>
                </Link>

                {!currentUser && (
                  <Link
                    to="/login/student"
                    className="inline-flex h-[52px] items-center justify-center gap-2 rounded-full border border-[#F8EDE5]/35 bg-[#F8EDE5]/[0.05] px-6 text-sm font-bold text-[#F8EDE5] hover:bg-[#F8EDE5]/14 hover:border-[#F8EDE5]/80 active:scale-[0.98] transition-all duration-200 whitespace-nowrap"
                  >
                    <LogIn size={16} />
                    <span>{language === "fil" ? "Mag-log In" : "Log In"}</span>
                  </Link>
                )}
              </div>

              {currentUser?.role !== "instructor" && (
                <div className="w-full pt-3.5 border-t border-[#F8EDE5]/15 flex items-center justify-center ks-fade-in">
                  <p className="inline-flex items-center gap-1.5 text-xs text-[#F8EDE5]/80">
                    <GraduationCap size={14} className="text-[#E3B261] shrink-0" />
                    <span>
                      {language === "fil"
                        ? "Isa ka bang guro?"
                        : "Are you a faculty instructor?"}
                    </span>
                    <Link
                      to="/login/instructor"
                      className="font-semibold text-[#E3B261] underline decoration-[#E3B261]/50 underline-offset-4 hover:text-[#F3DEC5] hover:decoration-[#F3DEC5] transition-colors"
                    >
                      {language === "fil" ? "Mag-sign in dito" : "Sign in here"}
                    </Link>
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}

export default FinalCtaSection;
