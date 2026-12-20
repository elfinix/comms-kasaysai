import { Languages } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

function LanguageSkeleton() {
  const { isSwitchingLanguage, t } = useLanguage();

  if (!isSwitchingLanguage) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#F8EDE5]/95 backdrop-blur-sm flex flex-col ks-fade-in"
      aria-live="polite"
      aria-busy="true"
    >
      {/* Header skeleton matching sticky app/landing header */}
      <div className="h-16 shrink-0 border-b border-[#4C2C17]/10 px-4 sm:px-6">
        <div className="max-w-6xl h-full mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg ks-skeleton" />
            <div className="w-28 h-6 rounded-md ks-skeleton" />
          </div>
          <div className="flex items-center gap-2.5">
            <div className="w-20 h-8 rounded-full ks-skeleton" />
            <div className="w-28 h-8 rounded-full ks-skeleton" />
          </div>
        </div>
      </div>

      {/* Main body skeleton aligned to max-w-6xl px-4 sm:px-6 */}
      <div className="flex-1 flex items-center px-4 sm:px-6 py-10 overflow-hidden">
        <div className="max-w-6xl w-full mx-auto space-y-6">
          <div className="inline-flex items-center gap-2.5 rounded-full bg-[#016180] text-[#F8EDE5] px-4 py-2 text-xs font-semibold shadow-md">
            <Languages size={16} className="animate-spin" />
            <span>{t.common.switchingLang}</span>
          </div>

          <div className="space-y-3">
            <div className="h-10 w-2/3 sm:w-1/2 rounded-xl ks-skeleton" />
            <div className="h-4 w-full max-w-xl rounded-lg ks-skeleton" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
            <div className="h-28 rounded-2xl ks-skeleton" />
            <div className="h-28 rounded-2xl ks-skeleton" />
            <div className="h-28 rounded-2xl ks-skeleton" />
          </div>

          <div className="h-52 sm:h-56 rounded-2xl ks-skeleton" />
        </div>
      </div>
    </div>
  );
}

export default LanguageSkeleton;
