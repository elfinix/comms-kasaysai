import { useState } from "react";
import { useLanguage } from "../../../context/LanguageContext";
import { LANDING_PILLARS } from "../Landing.constants";
import KaiUpsideDownPeek from "./KaiUpsideDownPeek";

function AboutSection() {
  const { t, pick, language } = useLanguage();
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section
      id="about"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative overflow-x-clip py-18 sm:py-24 px-4 sm:px-6 text-[#F8EDE5]"
      style={{
        background:
          "linear-gradient(145deg, #2A160B 0%, #3F2313 42%, #522E1C 76%, #613824 100%)",
      }}
    >
      {/* Upside-down peeking KAI easter egg when cursor is in About KASAYSAI */}
      <KaiUpsideDownPeek visible={isHovered} />
      {/* Subtle atmospheric depth accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, #4A8CB0 0%, transparent 70%)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full opacity-15 blur-3xl"
        style={{ background: "radial-gradient(circle, #8C5C47 0%, transparent 70%)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.055]"
        style={{
          backgroundImage: "radial-gradient(#F8EDE5 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#F3DEC5]">
              <span className="w-6 h-[2px] bg-[#F3DEC5]/80 rounded-full" />
              {language === "fil" ? "Pundasyon ng Proyekto" : "The Project's Core"}
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[2.6rem] font-display font-bold text-[#FBF4EE] leading-tight">
              {language === "fil" ? "Tungkol sa" : "About"}{" "}
              <span>
                KASAYS<span className="text-[#E3B261]">AI</span>
              </span>
            </h2>
            <p className="mt-3.5 text-sm sm:text-base text-[#F8EDE5]/90 leading-relaxed">
              {t.landing.aboutSubtitle}
            </p>
          </div>

          <div className="flex items-center gap-6 border-l-2 border-[#F3DEC5]/45 pl-5 text-xs shrink-0">
            <div>
              <p className="font-display text-2xl font-bold text-[#FBF4EE] leading-none">
                G8
              </p>
              <p className="mt-1 font-bold uppercase tracking-wider text-[10px] text-[#F3DEC5]">
                Araling Panlipunan
              </p>
            </div>
            <div className="h-8 w-px bg-[#F8EDE5]/25" />
            <div>
              <p className="font-display text-2xl font-bold text-[#FBF4EE] leading-none">
                EN · FIL
              </p>
              <p className="mt-1 font-bold uppercase tracking-wider text-[10px] text-[#F3DEC5]">
                {language === "fil" ? "Bilingguwal" : "Bilingual"}
              </p>
            </div>
          </div>
        </div>

        {/* High-Contrast Dark Glass Pillar Cards */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {LANDING_PILLARS.map((pillar) => (
            <article
              key={pillar.number}
              data-anime
              className="group relative overflow-hidden rounded-2xl bg-[#1E1007]/55 border border-[#F8EDE5]/20 backdrop-blur-xs p-5 flex flex-col justify-between gap-5 transition-all duration-500 ease-out hover:bg-[#1E1007]/75 hover:border-[#F8EDE5]/40 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-black/30"
            >
              {/* Soft accent ambient glow on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full opacity-0 blur-2xl transition-opacity duration-700 ease-out group-hover:opacity-30"
                style={{ backgroundColor: pillar.accentHex }}
              />

              {/* Gentle diagonal sheen sweep on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-18 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-[360%] transition-transform duration-1000 ease-out"
              />

              {/* Top colored accent bar */}
              <div
                className="absolute top-0 left-0 right-0 h-[3px] group-hover:h-[4px] transition-all duration-500 ease-out"
                style={{ backgroundColor: pillar.accentHex }}
              />

              <div className="relative z-10 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div
                    className={`w-11 h-11 rounded-xl inline-flex items-center justify-center ring-1 ring-white/20 transition-all duration-500 ease-out group-hover:scale-105 group-hover:ring-white/40 ${pillar.iconBg}`}
                  >
                    {pillar.icon}
                  </div>
                  <span className="font-display text-2xl font-bold text-[#F8EDE5]/40 transition-colors duration-500 ease-out group-hover:text-[#F8EDE5]/68 select-none">
                    {pillar.number}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-lg font-bold text-[#FBF4EE] leading-snug transition-colors duration-500 ease-out group-hover:text-white">
                    {pick(pillar.title)}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#F8EDE5]/88 leading-relaxed transition-colors duration-500 ease-out group-hover:text-[#FBF4EE]">
                    {pick(pillar.desc)}
                  </p>
                </div>
              </div>

              <div className="relative z-10 pt-3 border-t border-[#F8EDE5]/15 flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold tracking-wide text-[#F3DEC5]">
                  {pick(pillar.tag)}
                </span>
                <span
                  className="h-2 w-2 rounded-full transition-all duration-500 ease-out group-hover:w-8"
                  style={{ backgroundColor: pillar.accentHex }}
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
