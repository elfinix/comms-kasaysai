import { useState } from "react";
import { ChevronDown, Clock, MapPin } from "lucide-react";
import RichText from "../../../components/common/RichText";
import { useLanguage } from "../../../context/LanguageContext";
import { LESSONS_LIST } from "../../../services/lessonsData";
import { landingStyles } from "../Landing.styles";

function ChaptersSection() {
  const { t, pick, language } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileOpenIndex, setMobileOpenIndex] = useState<number | null>(0);
  const activeLesson = LESSONS_LIST[activeIndex];

  return (
    <section
      id="cradles"
      className="relative overflow-hidden py-18 sm:py-24 px-4 sm:px-6 bg-[#F8EDE5] ks-heritage-pattern"
    >
      <div className="max-w-6xl mx-auto">
        {/* Clean Header (Create Account CTA removed) */}
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#016180]">
            <span className="w-6 h-[2px] bg-[#016180]/70 rounded-full" />
            {language === "fil" ? "Paglalakbay sa Kurikulum" : "Curriculum Roadmap"}
          </span>
          <h2 className={landingStyles.sectionHeading}>{t.landing.cradlesTitle}</h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#4C2C17]/78 leading-relaxed">
            {t.landing.cradlesSubtitle}
          </p>
        </div>

        {/* Connected Horizontal Timeline Rail (Desktop) */}
        <div className="hidden lg:block relative mt-10 mb-5 px-6">
          <div className="h-[2px] w-full bg-[#4C2C17]/15 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500 ease-out"
              style={{
                width: `${((activeIndex + 1) / LESSONS_LIST.length) * 100}%`,
                backgroundColor: activeLesson.accentColor,
              }}
            />
          </div>
          <div className="grid grid-cols-5 -mt-[11px]">
            {LESSONS_LIST.map((lesson, idx) => {
              const isActive = idx === activeIndex;
              const isPassed = idx <= activeIndex;
              return (
                <div key={lesson.slug} className="flex justify-center">
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={pick(lesson.title)}
                    className={`w-5 h-5 rounded-full border-2 transition-all duration-500 ease-out ${
                      isActive
                        ? "scale-125 ring-4 ring-[#F8EDE5]"
                        : isPassed
                          ? "scale-100"
                          : "bg-[#F8EDE5] border-[#4C2C17]/25 hover:border-[#016180]"
                    }`}
                    style={
                      isPassed
                        ? {
                            backgroundColor: lesson.accentColor,
                            borderColor: isActive ? "#F8EDE5" : lesson.accentColor,
                          }
                        : undefined
                    }
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile / Tablet Accordion Roadmap (one expanded at a time) */}
        <div className="lg:hidden mt-8 space-y-3">
          {LESSONS_LIST.map((lesson, index) => {
            const isOpen = mobileOpenIndex === index;
            return (
              <div
                key={lesson.slug}
                data-anime
                className={`relative overflow-hidden rounded-2xl border transition-all duration-300 ease-out ${
                  isOpen
                    ? "bg-white border-[#4C2C17]/20 shadow-lg shadow-[#4C2C17]/10"
                    : "bg-white/80 border-[#4C2C17]/12 shadow-2xs"
                }`}
              >
                {/* Top Chapter Color Accent Bar */}
                <div
                  className="absolute top-0 left-0 right-0 transition-all duration-300 ease-out"
                  style={{
                    height: isOpen ? "4px" : "3px",
                    backgroundColor: lesson.accentColor,
                    opacity: isOpen ? 1 : 0.65,
                  }}
                />

                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() =>
                    setMobileOpenIndex((prev) => (prev === index ? null : index))
                  }
                  className="w-full p-4 pt-5 text-left flex items-start justify-between gap-3 cursor-pointer"
                >
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="text-[10px] font-mono font-bold uppercase tracking-wider"
                        style={{ color: isOpen ? lesson.accentColor : "#8C5C47" }}
                      >
                        {index === 0 ? "Setting the Context" : `0${index} · Chapter`}
                      </span>
                      <span className="text-[10px] font-mono text-[#4C2C17]/55 shrink-0">
                        {lesson.estimatedMinutes}m
                      </span>
                    </div>

                    <h3 className="font-display text-base font-bold text-[#4C2C17] leading-snug">
                      {pick(lesson.title)}
                    </h3>
                    <p className="text-xs text-[#4C2C17]/72 leading-relaxed">
                      {pick(lesson.subtitle)}
                    </p>
                  </div>

                  <span
                    className={`mt-5 w-7 h-7 rounded-full inline-flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isOpen ? "rotate-180 text-[#FBF4EE]" : "bg-[#F8EDE5] text-[#4C2C17]"
                    }`}
                    style={isOpen ? { backgroundColor: lesson.accentColor } : undefined}
                  >
                    <ChevronDown size={16} />
                  </span>
                </button>

                {/* Smooth Collapsible Body */}
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-4 pb-4 pt-3 border-t border-[#4C2C17]/10 space-y-3">
                      <p className="text-xs sm:text-sm text-[#4C2C17]/84 leading-relaxed">
                        <RichText text={pick(lesson.introduction)} />
                      </p>

                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold text-[#4C2C17]/80">
                        <span
                          className="rounded-full bg-[#F8EDE5] px-2.5 py-1 font-mono font-bold"
                          style={{ color: lesson.accentColor }}
                        >
                          {pick(lesson.era)}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#F8EDE5] px-2.5 py-1">
                          <MapPin size={12} style={{ color: lesson.accentColor }} />
                          {pick(lesson.region)}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#F8EDE5] px-2.5 py-1 font-mono">
                          <Clock size={12} style={{ color: lesson.accentColor }} />
                          {lesson.estimatedMinutes} min
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 5 Interactive Chapter Cards (Desktop) */}
        <div className="hidden lg:grid grid-cols-5 gap-4">
          {LESSONS_LIST.map((lesson, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={lesson.slug}
                type="button"
                data-anime
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
                className={`group relative overflow-hidden rounded-2xl p-4 sm:p-5 text-left flex flex-col justify-between gap-4 border transition-all duration-500 ease-out ${
                  isActive
                    ? "bg-white border-[#4C2C17]/22 -translate-y-1.5 shadow-lg shadow-[#4C2C17]/10"
                    : "bg-white/75 border-[#4C2C17]/12 hover:bg-white hover:-translate-y-1 hover:shadow-md"
                }`}
              >
                {/* Top Chapter Color Accent Bar */}
                <div
                  className="absolute top-0 left-0 right-0 transition-all duration-500 ease-out"
                  style={{
                    height: isActive ? "4px" : "3px",
                    backgroundColor: lesson.accentColor,
                    opacity: isActive ? 1 : 0.65,
                  }}
                />

                {/* Soft chapter-colored top aura instead of cream sheen */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-10 -right-10 w-28 h-28 rounded-full blur-2xl transition-opacity duration-500 ease-out"
                  style={{
                    backgroundColor: lesson.accentColor,
                    opacity: isActive ? 0.14 : 0,
                  }}
                />

                <div className="relative z-10 pt-1">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-[10px] font-mono font-bold uppercase tracking-wider transition-colors duration-300"
                      style={{ color: isActive ? lesson.accentColor : "#8C5C47" }}
                    >
                      {index === 0 ? "Setting the Context" : `0${index} · Chapter`}
                    </span>
                    <span className="text-[10px] font-mono text-[#4C2C17]/50">
                      {lesson.estimatedMinutes}m
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-base sm:text-[1.05rem] font-bold text-[#4C2C17] leading-snug">
                    {pick(lesson.title)}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#4C2C17]/72 leading-relaxed">
                    {pick(lesson.subtitle)}
                  </p>
                </div>

                <div className="relative z-10 pt-2.5 border-t border-[#4C2C17]/10 flex items-center justify-between gap-2">
                  <p
                    className="text-[11px] font-mono font-semibold truncate"
                    style={{ color: lesson.accentColor }}
                  >
                    {pick(lesson.era)}
                  </p>
                  <span
                    className={`h-1.5 rounded-full transition-all duration-500 ease-out shrink-0 ${
                      isActive ? "w-5" : "w-1.5"
                    }`}
                    style={{ backgroundColor: lesson.accentColor }}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Dynamic Selected Chapter Preview Strip (Desktop) */}
        <div
          className="hidden lg:block mt-6 rounded-2xl border border-[#4C2C17]/12 bg-white/85 px-5 py-4 overflow-hidden relative transition-colors duration-500"
          style={{ borderLeftWidth: "4px", borderLeftColor: activeLesson.accentColor }}
        >
          <div
            key={activeLesson.slug}
            className="ks-card-reveal flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div className="space-y-1 max-w-3xl">
              <p
                className="text-[11px] font-mono font-bold uppercase tracking-wider"
                style={{ color: activeLesson.accentColor }}
              >
                {activeLesson.order === 0
                  ? language === "fil"
                    ? "Pagtatakda ng Konteksto"
                    : "Setting the Context"
                  : `${language === "fil" ? "Kabanata" : "Chapter"} 0${
                      activeLesson.order
                    }`}{" "}
                · {pick(activeLesson.title)}
              </p>
              <p className="text-xs sm:text-sm text-[#4C2C17]/82 leading-relaxed">
                <RichText text={pick(activeLesson.introduction)} />
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#4C2C17]/75 shrink-0">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F8EDE5] px-3 py-1">
                <MapPin size={13} style={{ color: activeLesson.accentColor }} />
                {pick(activeLesson.region)}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F8EDE5] px-3 py-1 font-mono">
                <Clock size={13} style={{ color: activeLesson.accentColor }} />
                {activeLesson.estimatedMinutes} min
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ChaptersSection;
