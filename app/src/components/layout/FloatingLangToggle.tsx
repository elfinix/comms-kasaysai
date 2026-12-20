import { Languages } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

interface FloatingLangToggleProps {
  raised?: boolean;
}

function FloatingLangToggle({ raised = false }: FloatingLangToggleProps) {
  const { language, isSwitchingLanguage, toggleLanguage, t } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      disabled={isSwitchingLanguage}
      aria-label="Switch language between English and Filipino"
      title={`${t.common.english} / ${t.common.filipino}`}
      className={`fixed right-4 sm:right-6 z-40 inline-flex items-center gap-2 rounded-full bg-[#016180] text-[#F8EDE5] px-4 py-2.5 border-2 border-[#F8EDE5] hover:bg-[#4A8CB0] hover:shadow-lg hover:shadow-[#016180]/30 active:scale-95 transition-all disabled:opacity-70 ${
        raised ? "bottom-22" : "bottom-5 sm:bottom-6"
      }`}
    >
      <Languages size={17} />
      <span className="text-xs font-bold tracking-wider flex items-center gap-1.5">
        <span
          className={
            language === "en"
              ? "px-1.5 py-0.5 rounded bg-[#F8EDE5] text-[#016180]"
              : "opacity-75"
          }
        >
          EN
        </span>
        <span className="opacity-50">/</span>
        <span
          className={
            language === "fil"
              ? "px-1.5 py-0.5 rounded bg-[#8C5C47] text-[#F8EDE5]"
              : "opacity-75"
          }
        >
          FIL
        </span>
      </span>
    </button>
  );
}

export default FloatingLangToggle;
