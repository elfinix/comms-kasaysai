import { Languages } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

function LanguageSkeleton() {
  const { isSwitchingLanguage, t } = useLanguage();

  if (!isSwitchingLanguage) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#F8EDE5]/95 backdrop-blur-sm flex flex-col p-6 sm:p-10 ks-fade-in"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="max-w-5xl w-full mx-auto space-y-6 my-auto">
        <div className="inline-flex items-center gap-2.5 rounded-full bg-[#016180] text-[#F8EDE5] px-4 py-2 text-xs font-semibold shadow-md">
          <Languages size={16} className="animate-spin" />
          <span>{t.common.switchingLang}</span>
        </div>

        <div className="h-10 w-2/3 sm:w-1/2 rounded-xl ks-skeleton" />
        <div className="h-4 w-3/4 rounded-lg ks-skeleton" />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="h-28 rounded-2xl ks-skeleton" />
          <div className="h-28 rounded-2xl ks-skeleton" />
          <div className="h-28 rounded-2xl ks-skeleton" />
        </div>

        <div className="h-56 rounded-2xl ks-skeleton" />
      </div>
    </div>
  );
}

export default LanguageSkeleton;
