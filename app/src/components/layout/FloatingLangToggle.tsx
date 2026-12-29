import { Languages } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { usePreferences } from "../../context/PreferencesContext";

interface FloatingLangToggleProps {
  raised?: boolean;
}

function FloatingLangToggle({ raised = false }: FloatingLangToggleProps) {
  const { language, isSwitchingLanguage, toggleLanguage, t } = useLanguage();
  const { langToggleStyle } = usePreferences();

  const isIcon = langToggleStyle === "icon";
  const isFil = language === "fil";
  const positionClass = raised ? "bottom-22" : "bottom-5 sm:bottom-6";

  // Single persistent button that smoothly morphs between Pill-shaped <-> Icon
  return (
    <button
      type="button"
      onClick={toggleLanguage}
      disabled={isSwitchingLanguage}
      aria-label="Switch language between English and Filipino"
      title={`${t.common.english} / ${t.common.filipino}`}
      className={`fixed right-4 sm:right-6 z-40 h-12 rounded-full inline-flex items-center justify-center overflow-hidden border-2 shadow-md hover:shadow-lg active:scale-95 disabled:opacity-70 cursor-pointer whitespace-nowrap select-none ${positionClass} ${
        isIcon ? "w-12 px-0" : "w-[132px] px-3.5"
      } ${
        isIcon && isFil
          ? "bg-[#E3B261] text-[#2A160B] border-[#2A160B]/80 hover:bg-[#F3DEC5] hover:shadow-[#E3B261]/35"
          : "bg-[#016180] text-[#F8EDE5] border-[#F8EDE5] hover:bg-[#4A8CB0] hover:shadow-[#016180]/35"
      }`}
      style={{
        transitionProperty:
          "width, padding, background-color, border-color, color, box-shadow, transform",
        transitionDuration: "420ms",
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
      }}
    >
      {/* Pill-shaped Layer */}
      <span
        aria-hidden={isIcon}
        className={`inline-flex items-center gap-2 transition-all duration-300 ease-out ${
          isIcon
            ? "opacity-0 scale-75 pointer-events-none"
            : "opacity-100 scale-100 delay-75"
        }`}
      >
        <Languages size={17} className="shrink-0" />
        <span className="text-xs font-bold tracking-wider flex items-center gap-1.5">
          <span
            className={`px-1.5 py-0.5 rounded transition-colors duration-300 ${
              language === "en"
                ? "bg-[#F8EDE5] text-[#016180]"
                : "opacity-75"
            }`}
          >
            EN
          </span>
          <span className="opacity-50">/</span>
          <span
            className={`px-1.5 py-0.5 rounded transition-colors duration-300 ${
              language === "fil"
                ? "bg-[#E3B261] text-[#2A160B]"
                : "opacity-75"
            }`}
          >
            FIL
          </span>
        </span>
      </span>

      {/* Compact Circle Icon Layer (overlaid in center for seamless cross-morph) */}
      <span
        aria-hidden={!isIcon}
        className={`absolute inset-0 inline-flex flex-col items-center justify-center transition-all duration-300 ease-out ${
          isIcon
            ? "opacity-100 scale-100 delay-100"
            : "opacity-0 scale-50 pointer-events-none"
        }`}
      >
        <Languages size={16} strokeWidth={2.2} />
        <span className="text-[9px] font-mono font-bold leading-none mt-0.5 tracking-wider pl-[0.05em] text-center">
          {isFil ? "FIL" : "EN"}
        </span>
      </span>
    </button>
  );
}

export default FloatingLangToggle;
