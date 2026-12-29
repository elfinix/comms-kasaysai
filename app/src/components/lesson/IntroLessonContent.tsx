import { useState } from "react";
import {
  BookOpen,
  Compass,
  Droplets,
  Globe2,
  History,
  Landmark,
  MapPin,
  Palette,
  Scale,
  Ship,
  Sparkles,
  Sprout,
  Target,
  Users,
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import type { LessonContent } from "../../services/types";
import RichText from "../common/RichText";
import IntroEasterEggOverlay, {
  type IntroEasterEggId,
} from "./IntroEasterEggOverlay";

interface IntroLessonContentProps {
  lesson: LessonContent;
}

const OBJECTIVE_ICONS = [Users, History, Globe2];

const CIVILIZATION_ASPECTS: {
  id: IntroEasterEggId;
  icon: typeof BookOpen;
  en: string;
  fil: string;
}[] = [
  { id: "language", icon: BookOpen, en: "Language", fil: "Wika" },
  { id: "customs", icon: Users, en: "Customs", fil: "Kaugalian" },
  { id: "beliefs", icon: Sparkles, en: "Beliefs", fil: "Paniniwala" },
  { id: "arts", icon: Palette, en: "Arts", fil: "Sining" },
  { id: "leadership", icon: Scale, en: "Leadership", fil: "Pamamahala" },
];

const RIVER_BENEFITS: {
  id: IntroEasterEggId;
  icon: typeof Droplets;
  title: { en: string; fil: string };
  desc: { en: string; fil: string };
}[] = [
  {
    id: "fresh-water",
    icon: Droplets,
    title: { en: "Fresh Water", fil: "Malinis na Tubig" },
    desc: { en: "Essential for daily life & communities", fil: "Mahalaga sa araw-araw na pamumuhay" },
  },
  {
    id: "fertile-soil",
    icon: Sprout,
    title: { en: "Fertile Soil", fil: "Matabang Lupa" },
    desc: { en: "Ideal conditions for farming & crops", fil: "Angkop para sa pagsasaka at pananim" },
  },
  {
    id: "routes-growth",
    icon: Ship,
    title: { en: "Routes & Growth", fil: "Transportasyon" },
    desc: { en: "Connected settlements & trade", fil: "Daanan para sa ugnayan at gawain" },
  },
];

const FOUR_DESTINATIONS = [
  {
    num: "01",
    name: { en: "Mesopotamia", fil: "Mesopotamia" },
    river: { en: "Tigris & Euphrates", fil: "Ilog Tigris at Euphrates" },
    region: { en: "Western Asia", fil: "Kanlurang Asya" },
    accent: "#8C5C47",
    bgTint: "rgba(140, 92, 71, 0.08)",
  },
  {
    num: "02",
    name: { en: "Indus Valley", fil: "Lambak Indus" },
    river: { en: "Indus River", fil: "Ilog Indus" },
    region: { en: "South Asia", fil: "Timog Asya" },
    accent: "#4A8CB0",
    bgTint: "rgba(74, 140, 176, 0.09)",
  },
  {
    num: "03",
    name: { en: "Ancient China", fil: "Sinaunang Tsina" },
    river: { en: "Huang He River", fil: "Ilog Huang He" },
    region: { en: "East Asia", fil: "Silangang Asya" },
    accent: "#6D3A2A",
    bgTint: "rgba(109, 58, 42, 0.08)",
  },
  {
    num: "04",
    name: { en: "Ancient Egypt", fil: "Sinaunang Ehipto" },
    river: { en: "Nile River", fil: "Ilog Nile" },
    region: { en: "Northeastern Africa", fil: "Hilagang-Silangang Africa" },
    accent: "#B8843C",
    bgTint: "rgba(184, 132, 60, 0.10)",
  },
];

function IntroLessonContent({ lesson }: IntroLessonContentProps) {
  const { pick, language } = useLanguage();
  const [activeEgg, setActiveEgg] = useState<IntroEasterEggId | null>(null);

  const meaningSection = lesson.sections[0];
  const geographySection = lesson.sections[1];
  const roadmapSection = lesson.sections[2];
  const highlights = lesson.introductionHighlights;

  return (
    <div className="space-y-6 sm:space-y-7">
      <IntroEasterEggOverlay activeEgg={activeEgg} />
      {/* 1. Editorial Preface Card */}
      <section className="relative overflow-hidden rounded-3xl bg-white border border-[#4C2C17]/12 shadow-sm">
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-1.5"
          style={{
            background: "linear-gradient(180deg, #016180 0%, #4A8CB0 60%, #E3B261 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 -bottom-8 text-[#016180]/[0.04]"
        >
          <Compass size={170} strokeWidth={1.2} />
        </div>

        <div className="relative z-10 p-5 sm:p-7 pl-6 sm:pl-8 space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#016180]/10 text-[#016180] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em]">
            <Compass size={13} />
            <span>{language === "fil" ? "Paunang Salita" : "Preface"}</span>
          </div>

          <p className="text-[15px] sm:text-base text-[#3B2112] leading-[1.75]">
            <RichText text={pick(lesson.introduction)} />
          </p>

          {highlights && (
            <>
              <div className="space-y-2.5 pt-0.5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#016180]">
                  {pick(highlights.lead)}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {highlights.points.map((pt, i) => (
                    <li
                      key={i}
                      className="group relative overflow-hidden flex items-start gap-2.5 rounded-xl bg-[#FDF9F6] border border-[#4C2C17]/10 px-3.5 py-2.5 text-sm text-[#3B2112]/90 leading-relaxed hover:-translate-y-0.5 hover:border-[#016180] hover:shadow-md hover:shadow-[#016180]/15 transition-all duration-300 cursor-default"
                    >
                      <span
                        aria-hidden="true"
                        className="ks-ink-bloom pointer-events-none absolute inset-0 bg-[#016180]"
                        style={{ "--ink-x": "18px", "--ink-y": "20px" } as React.CSSProperties}
                      />
                      <span className="relative z-10 w-1.5 h-1.5 rounded-full bg-[#016180] group-hover:bg-[#E3B261] shrink-0 mt-2 transition-all duration-300 group-hover:scale-125" />
                      <span className="relative z-10 group-hover:text-[#FBF4EE] transition-colors duration-300">
                        <RichText
                          text={pick(pt)}
                          strongClassName="font-semibold text-[#2A160B] group-hover:text-[#E3B261] transition-colors duration-300"
                        />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {highlights.closing && (
                <p className="text-sm sm:text-[15px] text-[#4C2C17]/85 italic pt-0.5">
                  <RichText text={pick(highlights.closing)} />
                </p>
              )}
            </>
          )}
        </div>
      </section>

      {/* 2. General Learning Objectives — Visual 3-Column Bento */}
      {lesson.objectives && lesson.objectives.length > 0 && (
        <section className="rounded-3xl bg-[#FDF9F6] border border-[#8C5C47]/20 p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#8C5C47]">
              <Target size={15} />
              <span>
                {language === "fil"
                  ? "Pangkalahatang Layunin sa Pagkatuto"
                  : "General Learning Objectives"}
              </span>
            </div>
            <span className="text-[11px] font-medium text-[#4C2C17]/60">
              {language === "fil"
                ? "Sa pagtatapos ng araling ito"
                : "By the end of this lesson"}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {lesson.objectives.map((obj, idx) => {
              const Icon = OBJECTIVE_ICONS[idx % OBJECTIVE_ICONS.length];
              return (
                <div
                  key={idx}
                  className="group relative overflow-hidden rounded-2xl bg-white border border-[#4C2C17]/10 p-4 flex flex-col gap-3 shadow-2xs hover:-translate-y-1 hover:border-[#8C5C47] hover:shadow-lg hover:shadow-[#4C2C17]/18 transition-all duration-300 cursor-default"
                >
                  {/* Radial ink-wash color inversion */}
                  <span
                    aria-hidden="true"
                    className="ks-ink-bloom pointer-events-none absolute inset-0 bg-[#8C5C47]"
                    style={{ "--ink-x": "34px", "--ink-y": "34px" } as React.CSSProperties}
                  />
                  <div className="relative z-10 flex items-center justify-between">
                    <div className="w-9 h-9 rounded-xl bg-[#8C5C47]/12 text-[#8C5C47] group-hover:bg-white/18 group-hover:text-[#FBF4EE] flex items-center justify-center transition-colors duration-300">
                      <Icon size={18} />
                    </div>
                    <span className="font-mono text-xs font-bold text-[#8C5C47]/65 group-hover:text-[#F3DEC5] transition-colors duration-300">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="relative z-10 text-sm text-[#3B2112] group-hover:text-[#FBF4EE] leading-relaxed font-medium transition-colors duration-300">
                    <RichText
                      text={pick(obj)}
                      strongClassName="font-semibold text-[#2A160B] group-hover:text-[#E3B261] transition-colors duration-300"
                    />
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 3. Concept Duo: Meaning of Civilization & Role of Geography */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Card A: The Meaning of Civilization (civitas) */}
        {meaningSection && (
          <article className="ks-card rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div className="space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#016180]/12 text-[#016180] flex items-center justify-center shrink-0">
                  <Landmark size={18} />
                </div>
                <h2 className="font-display text-lg sm:text-xl font-bold text-[#4C2C17] leading-snug">
                  {pick(meaningSection.heading)}
                </h2>
              </div>

              {/* Etymology Spotlight */}
              <div
                className="rounded-2xl px-4 py-3 text-[#F8EDE5] border border-transparent hover:border-[#E3B261]/45 hover:shadow-md hover:shadow-[#4C2C17]/15 flex flex-wrap items-center justify-between gap-2 transition-all duration-250 cursor-default"
                style={{
                  background: "linear-gradient(125deg, #2A160B 0%, #4C2C17 100%)",
                }}
              >
                <div className="flex items-baseline gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#E3B261]">
                    Latin
                  </span>
                  <span className="font-display italic text-lg font-bold text-[#FBF4EE]">
                    civitas
                  </span>
                </div>
                <span className="text-xs font-medium text-[#F3DEC5]">
                  {language === "fil"
                    ? "\"paninirahan sa lungsod\""
                    : "\"residence in a city\""}
                </span>
              </div>

              {meaningSection.paragraphs.map((p, i) => (
                <p
                  key={i}
                  className="text-sm sm:text-[15px] text-[#3B2112] leading-relaxed"
                >
                  <RichText text={pick(p)} />
                </p>
              ))}

              {meaningSection.bullets && meaningSection.bullets.length > 0 && (
                <ul className="space-y-2.5">
                  {meaningSection.bullets.map((pt, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm sm:text-[15px] text-[#3B2112]/90 leading-relaxed"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#016180] shrink-0 mt-2" />
                      <span>
                        <RichText text={pick(pt)} />
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Social Life Aspect Pills */}
            <div className="pt-3 border-t border-[#4C2C17]/10">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#4C2C17]/55 mb-2">
                {language === "fil"
                  ? "Mga Aspekto ng Kabihasnan"
                  : "Shared Pillars of Social Life"}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {CIVILIZATION_ASPECTS.map((item) => {
                  const AspectIcon = item.icon;
                  return (
                    <span
                      key={item.en}
                      tabIndex={0}
                      onMouseEnter={() => setActiveEgg(item.id)}
                      onMouseLeave={() => setActiveEgg(null)}
                      onFocus={() => setActiveEgg(item.id)}
                      onBlur={() => setActiveEgg(null)}
                      className="group inline-flex items-center gap-1.5 rounded-full bg-[#F8EDE5] border border-[#8C5C47]/18 px-3 py-1 text-xs font-semibold text-[#4C2C17] hover:-translate-y-0.5 hover:bg-[#016180] hover:border-[#016180] hover:text-[#F8EDE5] hover:shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#016180] transition-all duration-200 cursor-pointer"
                    >
                      <AspectIcon
                        size={12}
                        className="text-[#016180] group-hover:text-[#E3B261] transition-colors duration-200"
                      />
                      {language === "fil" ? item.fil : item.en}
                    </span>
                  );
                })}
              </div>
            </div>
          </article>
        )}

        {/* Card B: The Role of Geography & Rivers */}
        {geographySection && (
          <article className="ks-card rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div className="space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#016180]/12 text-[#016180] flex items-center justify-center shrink-0">
                  <Droplets size={18} />
                </div>
                <h2 className="font-display text-lg sm:text-xl font-bold text-[#4C2C17] leading-snug">
                  {pick(geographySection.heading)}
                </h2>
              </div>

              {geographySection.paragraphs.map((p, i) => (
                <p
                  key={i}
                  className="text-sm sm:text-[15px] text-[#3B2112] leading-relaxed"
                >
                  <RichText text={pick(p)} />
                </p>
              ))}

              {geographySection.bullets && geographySection.bullets.length > 0 && (
                <ul className="space-y-2.5">
                  {geographySection.bullets.map((pt, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm sm:text-[15px] text-[#3B2112]/90 leading-relaxed"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#016180] shrink-0 mt-2" />
                      <span>
                        <RichText text={pick(pt)} />
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* 3 River Benefits Micro-Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
              {RIVER_BENEFITS.map((b) => {
                const BenefitIcon = b.icon;
                return (
                  <div
                    key={b.title.en}
                    tabIndex={0}
                    onMouseEnter={() => setActiveEgg(b.id)}
                    onMouseLeave={() => setActiveEgg(null)}
                    onFocus={() => setActiveEgg(b.id)}
                    onBlur={() => setActiveEgg(null)}
                    className="group relative overflow-hidden rounded-2xl bg-[#FDF9F6] border border-[#4C2C17]/10 p-3 flex sm:flex-col items-center sm:items-start gap-2.5 sm:gap-1.5 hover:-translate-y-0.5 hover:border-[#016180] hover:shadow-md hover:shadow-[#016180]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#016180] transition-all duration-300 cursor-pointer"
                  >
                    <span
                      aria-hidden="true"
                      className="ks-ink-bloom pointer-events-none absolute inset-0 bg-[#016180]"
                      style={{ "--ink-x": "28px", "--ink-y": "28px" } as React.CSSProperties}
                    />
                    <div className="relative z-10 w-8 h-8 rounded-lg bg-[#016180]/10 text-[#016180] group-hover:bg-white/18 group-hover:text-[#E3B261] flex items-center justify-center shrink-0 transition-colors duration-300">
                      <BenefitIcon size={16} />
                    </div>
                    <div className="relative z-10 min-w-0">
                      <p className="text-xs font-bold text-[#4C2C17] group-hover:text-[#FBF4EE] leading-tight transition-colors duration-300">
                        {pick(b.title)}
                      </p>
                      <p className="text-[11px] text-[#4C2C17]/65 group-hover:text-[#F8EDE5]/85 leading-snug mt-0.5 transition-colors duration-300">
                        {pick(b.desc)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </article>
        )}
      </div>

      {/* 4. Four River-Valley Civilizations Journey Preview */}
      {roadmapSection && (
        <section className="ks-card rounded-3xl p-5 sm:p-6 space-y-5">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#016180]">
              <MapPin size={14} />
              <span>
                {language === "fil" ? "Mapa ng Paglalakbay" : "Journey Ahead"}
              </span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#4C2C17]">
              {pick(roadmapSection.heading)}
            </h2>
            {roadmapSection.paragraphs.map((p, i) => (
              <p
                key={i}
                className="text-sm sm:text-[15px] text-[#3B2112]/90 leading-[1.7]"
              >
                <RichText text={pick(p)} />
              </p>
            ))}
          </div>

          {/* 4 Civilization Destination Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {FOUR_DESTINATIONS.map((dest) => (
              <div
                key={dest.num}
                className="group relative overflow-hidden rounded-2xl border border-[#4C2C17]/10 p-4 flex flex-col justify-between gap-2.5 hover:-translate-y-1 hover:border-transparent hover:shadow-lg hover:shadow-[#4C2C17]/20 transition-all duration-300 cursor-default"
                style={{ backgroundColor: dest.bgTint }}
              >
                {/* Radial ink-wash bloom in chapter accent */}
                <span
                  aria-hidden="true"
                  className="ks-ink-bloom pointer-events-none absolute inset-0"
                  style={
                    {
                      backgroundColor: dest.accent,
                      "--ink-x": "28px",
                      "--ink-y": "24px",
                    } as React.CSSProperties
                  }
                />
                <div
                  className="absolute inset-x-0 top-0 h-1 z-10"
                  style={{ backgroundColor: dest.accent }}
                />
                <div className="relative z-10 flex items-center justify-between gap-2 pt-0.5">
                  <span
                    className="font-mono text-[11px] font-bold px-2 py-0.5 rounded-full text-white group-hover:bg-white/20 transition-colors duration-300"
                    style={{ backgroundColor: dest.accent }}
                  >
                    {dest.num}
                  </span>
                  <span className="text-[11px] font-medium text-[#4C2C17]/65 group-hover:text-[#F8EDE5]/85 truncate transition-colors duration-300">
                    {pick(dest.region)}
                  </span>
                </div>
                <div className="relative z-10">
                  <h3 className="font-display text-base font-bold text-[#4C2C17] group-hover:text-[#FBF4EE] leading-snug transition-colors duration-300">
                    {pick(dest.name)}
                  </h3>
                  <p className="text-xs font-medium text-[#4C2C17]/75 group-hover:text-[#F3DEC5] mt-0.5 flex items-center gap-1 transition-colors duration-300">
                    <Droplets
                      size={11}
                      style={{ color: dest.accent }}
                      className="shrink-0 group-hover:!text-[#E3B261] transition-colors duration-300"
                    />
                    <span className="truncate">{pick(dest.river)}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Closing Callout Hook */}
          {roadmapSection.keyTakeaway && (
            <div
              className="group rounded-2xl px-4 sm:px-5 py-4 text-[#F8EDE5] flex items-start gap-3 hover:shadow-md hover:shadow-[#4C2C17]/18 transition-shadow duration-250 cursor-default"
              style={{
                background: "linear-gradient(125deg, #2A160B 0%, #4C2C17 65%, #5B3521 100%)",
              }}
            >
              <div className="w-8 h-8 rounded-xl bg-[#E3B261]/20 border border-[#E3B261]/35 text-[#E3B261] flex items-center justify-center shrink-0 mt-0.5 transition-transform duration-500 group-hover:rotate-45">
                <Compass size={16} />
              </div>
              <p className="text-xs sm:text-sm font-medium text-[#FBF4EE]/95 leading-relaxed">
                <RichText
                  text={pick(roadmapSection.keyTakeaway)}
                  strongClassName="font-semibold text-[#E3B261]"
                />
              </p>
            </div>
          )}
        </section>
      )}
    </div>
  );
}

export default IntroLessonContent;
