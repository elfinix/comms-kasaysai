import { Link } from "react-router-dom";
import { ArrowRight, LogIn } from "lucide-react";
import { useAuth } from "../../../context/AuthContext";
import { useLanguage } from "../../../context/LanguageContext";
import KasaysaiLogo from "../../../components/brand/KasaysaiLogo";

function LandingHeader() {
  const { currentUser } = useAuth();
  const { t, language } = useLanguage();

  const registerTarget =
    currentUser?.role === "student" ? "/student/dashboard" : "/register";
  const loginTarget =
    currentUser?.role === "instructor"
      ? "/instructor/dashboard"
      : currentUser?.role === "student"
        ? "/student/dashboard"
        : "/login/student";

  const loginLabel =
    currentUser?.role === "instructor"
      ? t.landing.goToInstructorPanel
      : language === "fil"
        ? "Mag-log In"
        : "Log In";

  return (
    <header className="sticky top-0 z-30 bg-[#F8EDE5]/92 backdrop-blur-md border-b border-[#4C2C17]/10 px-3 sm:px-6">
      <div className="max-w-6xl mx-auto h-16 flex items-center justify-between gap-2 sm:gap-4">
        <Link to="/" className="inline-flex items-center shrink-0">
          <span className="inline-flex items-center sm:hidden">
            <KasaysaiLogo variant="light" size="sm" />
          </span>
          <span className="hidden sm:inline-flex items-center">
            <KasaysaiLogo variant="light" size="md" />
          </span>
        </Link>

        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {currentUser?.role !== "student" && (
            <Link
              to={loginTarget}
              className="group inline-flex items-center gap-1 sm:gap-1.5 rounded-full border border-[#8C5C47]/35 bg-transparent px-3 sm:px-4 py-1.5 text-xs sm:text-sm font-semibold text-[#8C5C47] hover:bg-[#8C5C47] hover:border-[#8C5C47] hover:text-[#F8EDE5] hover:shadow-md transition-all duration-200 whitespace-nowrap shrink-0"
            >
              <LogIn size={14} className="shrink-0" />
              <span>{loginLabel}</span>
            </Link>
          )}

          <Link
            to={registerTarget}
            className="group inline-flex items-center gap-1 sm:gap-1.5 rounded-full bg-[#016180] px-3 sm:px-5 py-1.5 text-xs sm:text-sm font-semibold text-[#F8EDE5] hover:bg-[#4A8CB0] hover:shadow-md hover:shadow-[#016180]/20 transition-all duration-200 whitespace-nowrap shrink-0"
          >
            <span>
              {currentUser?.role === "student"
                ? t.landing.goToStudentPanel
                : t.landing.letsLearn}
            </span>
            <ArrowRight
              size={14}
              className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </div>
    </header>
  );
}

export default LandingHeader;
