import { useRef, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "../../../context/LanguageContext";
import { useAnimeEntrance } from "../../../hooks/useAnimeEntrance";
import KasaysaiLogo from "../../../components/brand/KasaysaiLogo";
import FloatingLangToggle from "../../../components/layout/FloatingLangToggle";

interface AuthShellProps {
  children: ReactNode;
  maxWidthClass?: string;
}

function AuthShell({ children, maxWidthClass = "max-w-md" }: AuthShellProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { t, language } = useLanguage();

  useAnimeEntrance(containerRef, "[data-anime]", [language]);

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-[#F8EDE5] ks-heritage-pattern text-[#4C2C17] flex flex-col"
    >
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

          <Link
            to="/"
            className="group inline-flex items-center gap-1 sm:gap-1.5 rounded-full border border-[#8C5C47]/35 bg-transparent px-3 sm:px-4 py-1.5 text-xs sm:text-sm font-semibold text-[#8C5C47] hover:bg-[#8C5C47] hover:border-[#8C5C47] hover:text-[#F8EDE5] hover:shadow-md transition-all duration-200 whitespace-nowrap shrink-0"
          >
            <ArrowLeft
              size={14}
              className="shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5"
            />
            <span>{t.nav.backToHome}</span>
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 py-10 sm:py-12">
        <div data-anime className={`w-full ${maxWidthClass}`}>
          {children}
        </div>
      </main>

      <FloatingLangToggle />
    </div>
  );
}

export default AuthShell;
