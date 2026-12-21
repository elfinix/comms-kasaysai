import { Languages } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { usePreferences } from "../../context/PreferencesContext";

function SwitchingBadge({ label }: { label: string }) {
  return (
    <div className="inline-flex items-center gap-2.5 rounded-full bg-[#016180] text-[#F8EDE5] px-4 py-2 text-xs font-semibold shadow-md">
      <Languages size={16} className="animate-spin" />
      <span>{label}</span>
    </div>
  );
}

function LanguageSkeleton() {
  const { isSwitchingLanguage, t } = useLanguage();
  const { effectiveMobileView, isNarrowViewport } = usePreferences();

  if (!isSwitchingLanguage) return null;

  const pathname = typeof window !== "undefined" ? window.location.pathname : "/";
  const isLogin = pathname.startsWith("/login");
  const isRegister = pathname.startsWith("/register");
  const isPanel = pathname.startsWith("/student") || pathname.startsWith("/instructor");
  const isInstructor = pathname.startsWith("/instructor");

  // Student & Teacher Panel Skeleton (matches AppShell desktop & mobile widths)
  if (isPanel) {
    if (effectiveMobileView) {
      const simulatedMobile = !isNarrowViewport;
      return (
        <div
          className="fixed inset-0 z-50 bg-[#F8EDE5]/95 backdrop-blur-sm flex flex-col items-center ks-fade-in"
          aria-live="polite"
          aria-busy="true"
        >
          <div
            className={`w-full h-full flex flex-col bg-[#F8EDE5] overflow-hidden ${
              simulatedMobile ? "max-w-[440px] border-x border-[#4C2C17]/15 shadow-2xl" : ""
            }`}
          >
            <div
              className="h-[56px] shrink-0 px-4 flex items-center justify-between border-b border-[#F8EDE5]/12"
              style={{ background: "linear-gradient(90deg, #2A160B 0%, #4C2C17 100%)" }}
            >
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-white/15" />
                <div className="w-24 h-5 rounded-md bg-white/15" />
              </div>
              <div className="flex items-center gap-2">
                <div className="w-20 h-8 rounded-full bg-white/12" />
                <div className="w-8 h-8 rounded-lg bg-white/12" />
              </div>
            </div>

            <div className="flex-1 px-4 pt-5 pb-24 space-y-5 overflow-hidden">
              <SwitchingBadge label={t.common.switchingLang} />
              <div className="h-28 rounded-2xl ks-skeleton" />
              <div className="grid grid-cols-2 gap-3">
                <div className="h-24 rounded-2xl ks-skeleton" />
                <div className="h-24 rounded-2xl ks-skeleton" />
              </div>
              <div className="h-44 rounded-2xl ks-skeleton" />
            </div>

            <div className="h-[60px] shrink-0 bg-[#2A160B] border-t border-[#F8EDE5]/15 px-2 flex items-center">
              <div className="grid grid-cols-5 gap-1.5 w-full">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div
                    key={i}
                    className={`h-10 rounded-xl ${i === 0 ? "bg-[#016180]/70" : "bg-white/10"}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      );
    }

    const navCount = isInstructor ? 6 : 5;
    return (
      <div
        className="fixed inset-0 z-50 bg-[#F8EDE5]/95 backdrop-blur-sm flex ks-fade-in"
        aria-live="polite"
        aria-busy="true"
      >
        {/* Desktop Sidebar skeleton matching AppShell aside (w-[264px]) */}
        <aside
          className="w-[264px] shrink-0 h-full flex flex-col border-r border-[#F8EDE5]/10"
          style={{
            background: "linear-gradient(180deg, #2A160B 0%, #3F2313 60%, #4C2C17 100%)",
          }}
        >
          <div className="h-[72px] shrink-0 px-5 flex items-center gap-2.5 border-b border-[#F8EDE5]/12">
            <div className="w-8 h-8 rounded-lg bg-white/15" />
            <div className="w-28 h-5 rounded-md bg-white/15" />
          </div>

          <div className="flex-1 px-3 py-4 space-y-1.5">
            {Array.from({ length: navCount }).map((_, i) => (
              <div
                key={i}
                className={`h-10 rounded-xl ${i === 0 ? "bg-[#016180]/70" : "bg-white/8"}`}
              />
            ))}
          </div>

          <div className="p-3 border-t border-[#F8EDE5]/12 space-y-3">
            <div className="flex items-center gap-2.5 px-1.5 py-1">
              <div className="w-8 h-8 rounded-full bg-white/15 shrink-0" />
              <div className="space-y-1.5 flex-1">
                <div className="h-3 w-24 rounded bg-white/15" />
                <div className="h-2.5 w-16 rounded bg-white/10" />
              </div>
            </div>
            <div className="h-9 rounded-xl border border-[#F8EDE5]/18 bg-white/5" />
          </div>
        </aside>

        {/* Main body skeleton matching AppShell main (px-5 sm:px-8 lg:px-10 pt-7 pb-8, max-w-6xl) */}
        <main className="flex-1 min-w-0 px-5 sm:px-8 lg:px-10 pt-7 pb-8 overflow-hidden">
          <div className="max-w-6xl mx-auto space-y-6">
            <SwitchingBadge label={t.common.switchingLang} />

            <div className="space-y-3">
              <div className="h-9 w-2/5 rounded-xl ks-skeleton" />
              <div className="h-4 w-full max-w-lg rounded-lg ks-skeleton" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-24 rounded-2xl ks-skeleton" />
              ))}
            </div>

            <div className="h-56 rounded-2xl ks-skeleton" />
          </div>
        </main>
      </div>
    );
  }

  // Login & Registration Skeleton (matches AuthShell h-16 header + max-w-md / max-w-2xl card)
  if (isLogin || isRegister) {
    const cardMaxWidth = isRegister ? "max-w-2xl" : "max-w-md";
    return (
      <div
        className="fixed inset-0 z-50 bg-[#F8EDE5]/95 backdrop-blur-sm flex flex-col ks-fade-in"
        aria-live="polite"
        aria-busy="true"
      >
        <div className="h-16 shrink-0 border-b border-[#4C2C17]/10 px-4 sm:px-6">
          <div className="max-w-6xl h-full mx-auto flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg ks-skeleton" />
              <div className="w-28 h-6 rounded-md ks-skeleton" />
            </div>
            <div className="w-28 h-8 rounded-full ks-skeleton" />
          </div>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 py-10 sm:py-12 overflow-hidden">
          <div className={`w-full ${cardMaxWidth} space-y-5`}>
            <div className="flex justify-center">
              <SwitchingBadge label={t.common.switchingLang} />
            </div>

            <div className="rounded-3xl bg-white/80 border border-[#4C2C17]/10 overflow-hidden shadow-lg shadow-[#4C2C17]/8">
              <div
                className="h-24 px-6 flex flex-col justify-center gap-2"
                style={{
                  background: "linear-gradient(135deg, #2A160B 0%, #5B3521 100%)",
                }}
              >
                <div className="h-3 w-24 rounded-full bg-white/20" />
                <div className="h-6 w-48 rounded-lg bg-white/25" />
              </div>

              <div className="p-6 space-y-4">
                {isRegister ? (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="h-11 rounded-xl ks-skeleton" />
                      <div className="h-11 rounded-xl ks-skeleton" />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="h-11 rounded-xl ks-skeleton" />
                      <div className="h-11 rounded-xl ks-skeleton" />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="h-11 rounded-xl ks-skeleton" />
                      <div className="h-11 rounded-xl ks-skeleton" />
                    </div>
                  </>
                ) : (
                  <>
                    <div className="space-y-1.5">
                      <div className="h-3 w-24 rounded ks-skeleton" />
                      <div className="h-11 rounded-xl ks-skeleton" />
                    </div>
                    <div className="space-y-1.5">
                      <div className="h-3 w-20 rounded ks-skeleton" />
                      <div className="h-11 rounded-xl ks-skeleton" />
                    </div>
                  </>
                )}

                <div className="h-12 rounded-full ks-skeleton mt-2" />
                <div className="h-4 w-44 mx-auto rounded ks-skeleton" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Landing Page Skeleton (default)
  return (
    <div
      className="fixed inset-0 z-50 bg-[#F8EDE5]/95 backdrop-blur-sm flex flex-col ks-fade-in"
      aria-live="polite"
      aria-busy="true"
    >
      {/* Header skeleton matching sticky landing header */}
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
          <SwitchingBadge label={t.common.switchingLang} />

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
