import { Link } from "react-router-dom";
import { GraduationCap, Sparkles } from "lucide-react";
import { useAuth } from "../../../context/AuthContext";
import { useLanguage } from "../../../context/LanguageContext";
import KasaysaiLogo from "../../../components/brand/KasaysaiLogo";

function LandingHeader() {
  const { currentUser } = useAuth();
  const { t, language } = useLanguage();

  const studentCtaTarget =
    currentUser?.role === "student" ? "/student/dashboard" : "/login/student";
  const instructorCtaTarget =
    currentUser?.role === "instructor"
      ? "/instructor/dashboard"
      : "/login/instructor";

  return (
    <header className="sticky top-0 z-30 bg-[#F8EDE5]/90 backdrop-blur-md border-b border-[#4C2C17]/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="shrink-0">
          <KasaysaiLogo variant="light" size="md" />
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-[#4C2C17]/80">
          <a href="#about" className="hover:text-[#016180] transition">
            {language === "fil" ? "Tungkol" : "About"}
          </a>
          <a href="#cradles" className="hover:text-[#016180] transition">
            {language === "fil" ? "Mga Kabanata" : "Chapters"}
          </a>
          <a href="#trailblazers" className="hover:text-[#016180] transition">
            Trailblazers
          </a>
          <a href="#meet-kai" className="hover:text-[#016180] transition">
            {language === "fil" ? "Kilalanin si KAI" : "Meet KAI"}
          </a>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            to={instructorCtaTarget}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#016180]/35 bg-white px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-[#016180] hover:bg-[#016180]/8 transition"
          >
            <GraduationCap size={16} />
            <span>
              {currentUser?.role === "instructor"
                ? t.landing.goToInstructorPanel
                : t.landing.instructors}
            </span>
          </Link>

          <Link
            to={studentCtaTarget}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#016180] px-3.5 sm:px-5 py-2 text-xs sm:text-sm font-semibold text-[#F8EDE5] shadow-md shadow-[#016180]/25 hover:bg-[#4A8CB0] transition"
          >
            <Sparkles size={15} />
            <span>
              {currentUser?.role === "student"
                ? t.landing.goToStudentPanel
                : t.landing.letsLearn}
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}

export default LandingHeader;
