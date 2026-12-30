import { ArrowUp } from "lucide-react";
import { useLanguage } from "../../../context/LanguageContext";
import KasaysaiLogo from "../../../components/brand/KasaysaiLogo";
import AboutSection from "./AboutSection";
import ChaptersSection from "./ChaptersSection";
import MeetKaiSection from "./MeetKaiSection";
import TrailblazersSection from "./TrailblazersSection";
import FinalCtaSection from "./FinalCtaSection";

function LandingSections() {
  const { t, language } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <AboutSection />

      <ChaptersSection />

      <MeetKaiSection />

      <TrailblazersSection />

      <FinalCtaSection />

      <footer className="bg-[#241309] text-[#F8EDE5] pt-12 pb-22 sm:py-12 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-2 w-full sm:w-auto">
            <div className="flex items-center justify-between gap-3">
              <KasaysaiLogo variant="dark" size="md" />
              <button
                type="button"
                onClick={scrollToTop}
                className="sm:hidden inline-flex items-center gap-1 rounded-full border border-[#F8EDE5]/25 px-3 py-1 text-[11px] font-bold text-[#F8EDE5] hover:border-[#E3B261] hover:text-[#E3B261] transition-colors shrink-0"
              >
                <span>{language === "fil" ? "Itaas" : "Top"}</span>
                <ArrowUp size={12} />
              </button>
            </div>
            <p className="text-xs text-[#F8EDE5]/75 max-w-md leading-relaxed">
              {t.common.tagline} —{" "}
              {language === "fil"
                ? "Gamified na pagkatuto para sa mga Sinaunang Kabihasnan ng Daigdig."
                : "Gamified learning platform for Grade 8 World History & Ancient Civilizations."}
            </p>
          </div>

          {/* Section navigation instead of duplicating Final CTA buttons */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold text-[#F8EDE5]/80"
          >
            <a href="#about" className="hover:text-[#E3B261] transition-colors">
              {language === "fil" ? "Tungkol" : "About"}
            </a>
            <a href="#cradles" className="hover:text-[#E3B261] transition-colors">
              {language === "fil" ? "Mga Kabanata" : "Chapters"}
            </a>
            <a href="#meet-kai" className="hover:text-[#E3B261] transition-colors">
              {language === "fil" ? "Kilalanin si KAI" : "Meet KAI"}
            </a>
            <a href="#trailblazers" className="hover:text-[#E3B261] transition-colors">
              Team
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="hidden sm:inline-flex items-center gap-1 rounded-full border border-[#F8EDE5]/25 px-3 py-1 text-[11px] font-bold text-[#F8EDE5] hover:border-[#E3B261] hover:text-[#E3B261] transition-colors"
            >
              <span>{language === "fil" ? "Itaas" : "Top"}</span>
              <ArrowUp size={12} />
            </button>
          </nav>
        </div>

        <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#F8EDE5]/65">
          <span>
            © {new Date().getFullYear()}{" "}
            <span className="font-semibold text-[#F8EDE5]/85">
              KASAYS<span className="text-[#E3B261]">AI</span>
            </span>
            . All rights reserved.
          </span>
          <span>Grade 8 Araling Panlipunan · Team KASAYSAI</span>
        </div>
      </footer>
    </>
  );
}

export default LandingSections;
