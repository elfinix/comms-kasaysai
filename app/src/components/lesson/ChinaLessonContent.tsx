import { useEffect, useState } from "react";
import {
  BookMarked,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Compass,
  Droplets,
  Globe2,
  Lightbulb,
  MapPin,
  ScrollText,
  Shield,
  Sprout,
  Target,
  Waves,
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import type { LessonContent } from "../../services/types";
import RichText from "../common/RichText";
import PanoramaViewer from "./PanoramaViewer";

interface ChinaLessonContentProps {
  lesson: LessonContent;
}

const SCROLL_NUMERALS = ["I", "II", "III", "IV", "V"];
const TOPIC_ICONS = [Compass, Sprout, MapPin, Shield, Waves];
const OBJECTIVE_ICONS = [MapPin, Sprout, Waves, Shield];

function ChinaLessonContent({ lesson }: ChinaLessonContentProps) {
  const { pick, t, language } = useLanguage();
  const accent = lesson.accentColor;

  // Accordion Handscroll: starts with Scroll I unrolled; users can unroll any chapter(s)
  const [openIndices, setOpenIndices] = useState<number[]>([0]);
  const [unrolledSet, setUnrolledSet] = useState<number[]>([0]);

  useEffect(() => {
    setOpenIndices([0]);
    setUnrolledSet([0]);
  }, [lesson.slug]);

  const totalScrolls = lesson.sections.length;
  const unrolledCount = unrolledSet.length;
  const unrolledPct =
    totalScrolls > 0 ? Math.round((unrolledCount / totalScrolls) * 100) : 0;
  const allUnrolled = totalScrolls > 0 && unrolledCount >= totalScrolls;

  const toggleScroll = (idx: number) => {
    setOpenIndices((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
    setUnrolledSet((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
  };

  const unrollAll = () => {
    const all = lesson.sections.map((_, i) => i);
    setOpenIndices(all);
    setUnrolledSet(all);
  };

  return (
    <div className="space-y-6 sm:space-y-7">
      {/* 1. Chapter Overview — Imperial Silk Frame */}
      <section className="relative overflow-hidden rounded-3xl bg-white border border-[#6D3A2A]/18 shadow-sm">
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-1.5"
          style={{
            background: "linear-gradient(180deg, #6D3A2A 0%, #B8823A 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 -bottom-8 text-[#6D3A2A]/[0.05]"
        >
          <ScrollText size={170} strokeWidth={1.2} />
        </div>

        <div className="relative z-10 p-5 sm:p-7 pl-6 sm:pl-8 space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#6D3A2A]/12 text-[#6D3A2A] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em]">
            <Compass size={13} />
            <span>{t.student.introduction}</span>
          </div>
          <p className="text-[15px] sm:text-base text-[#3B2112] leading-[1.75]">
            <RichText text={pick(lesson.introduction)} />
          </p>
        </div>
      </section>

      {/* 2. Specific Learning Objectives — Crimson-Umber Ink-Bloom Bento */}
      {lesson.objectives && lesson.objectives.length > 0 && (
        <section className="rounded-3xl bg-[#FDF9F6] border border-[#6D3A2A]/20 p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#6D3A2A]">
              <Target size={15} />
              <span>
                {language === "fil"
                  ? "Mga Tiyak na Layunin sa Pagkatuto"
                  : "Specific Learning Objectives"}
              </span>
            </div>
            <span className="text-[11px] font-medium text-[#4C2C17]/60">
              {language === "fil"
                ? "Sa pagtatapos ng araling ito"
                : "By the end of this lesson"}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {lesson.objectives.map((obj, idx) => {
              const Icon = OBJECTIVE_ICONS[idx % OBJECTIVE_ICONS.length];
              return (
                <div
                  key={idx}
                  className="group relative overflow-hidden rounded-2xl bg-white border border-[#4C2C17]/10 p-4 flex items-start gap-3.5 shadow-2xs hover:-translate-y-0.5 hover:border-transparent hover:shadow-lg hover:shadow-[#6D3A2A]/20 transition-all duration-300 cursor-default"
                >
                  <span
                    aria-hidden="true"
                    className="ks-ink-bloom pointer-events-none absolute inset-0"
                    style={
                      {
                        backgroundColor: accent,
                        "--ink-x": "34px",
                        "--ink-y": "34px",
                      } as React.CSSProperties
                    }
                  />
                  <div className="relative z-10 w-9 h-9 rounded-xl bg-[#6D3A2A]/12 text-[#6D3A2A] group-hover:bg-white/18 group-hover:text-[#E3B261] flex items-center justify-center shrink-0 transition-colors duration-300">
                    <Icon size={18} />
                  </div>
                  <div className="relative z-10 min-w-0 flex-1 space-y-1">
                    <span className="font-mono text-[11px] font-bold text-[#6D3A2A]/70 group-hover:text-[#E3B261] transition-colors duration-300">
                      0{idx + 1}
                    </span>
                    <p className="text-sm text-[#3B2112] group-hover:text-[#FBF4EE] leading-relaxed font-medium transition-colors duration-300">
                      <RichText
                        text={pick(obj)}
                        strongClassName="font-semibold text-[#2A160B] group-hover:text-[#E3B261] transition-colors duration-300"
                      />
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 3. Unfurling Imperial Handscroll Accordion (Unique to Ancient China) */}
      {totalScrolls > 0 && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-2xl font-bold text-[#4C2C17]">
              {t.student.mainContent}
            </h2>

            <div className="flex items-center gap-2.5">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                  allUnrolled
                    ? "bg-[#1E7A56]/12 text-[#1E7A56]"
                    : "bg-[#6D3A2A]/12 text-[#6D3A2A]"
                }`}
              >
                {allUnrolled && <CheckCircle2 size={13} />}
                <span>
                  {unrolledCount}/{totalScrolls}{" "}
                  {language === "fil" ? "balumbon nabuksan" : "scrolls unrolled"}
                </span>
              </span>
              {!allUnrolled && (
                <button
                  type="button"
                  onClick={unrollAll}
                  className="rounded-full border border-[#6D3A2A]/30 bg-white hover:bg-[#6D3A2A] text-[#6D3A2A] hover:text-[#F8EDE5] px-3 py-1 text-xs font-bold transition cursor-pointer"
                >
                  {language === "fil" ? "Buksan Lahat" : "Unroll All"}
                </button>
              )}
            </div>
          </div>

          {/* Silk Thread Progress Ribbon */}
          <div className="h-1.5 w-full rounded-full bg-[#6D3A2A]/12 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${unrolledPct}%`,
                background: allUnrolled
                  ? "#1E7A56"
                  : "linear-gradient(90deg, #6D3A2A 0%, #E3B261 100%)",
              }}
            />
          </div>

          {/* Wooden Scroll Roller Top Cap */}
          <div className="relative rounded-3xl bg-[#FBF4E9] border-2 border-[#6D3A2A]/22 shadow-md overflow-hidden">
            <div
              aria-hidden="true"
              className="h-3 w-full"
              style={{
                background:
                  "linear-gradient(90deg, #2A160B 0%, #6D3A2A 30%, #B8823A 50%, #6D3A2A 70%, #2A160B 100%)",
              }}
            />

            <div className="p-3.5 sm:p-4 space-y-3.5 bg-[#EFE1CE]/55">
              {lesson.sections.map((sec, idx) => {
                const isOpen = openIndices.includes(idx);
                const isRead = unrolledSet.includes(idx);
                const SecIcon = TOPIC_ICONS[idx % TOPIC_ICONS.length];

                return (
                  <div
                    key={sec.id}
                    className={`rounded-2xl overflow-hidden border transition-all duration-250 ${
                      isOpen
                        ? "bg-white border-[#6D3A2A]/25 shadow-sm"
                        : "bg-[#FBF4E9] border-[#6D3A2A]/15 hover:border-[#6D3A2A]/30"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleScroll(idx)}
                      aria-expanded={isOpen}
                      className={`w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                        isOpen
                          ? "bg-[#F5E8D6]/85"
                          : "hover:bg-[#F5E8D6]/55"
                      }`}
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span
                          className={`w-9 h-9 rounded-xl font-display text-sm font-bold inline-flex items-center justify-center shrink-0 transition-colors ${
                            isOpen
                              ? "bg-[#6D3A2A] text-[#E3B261] shadow-xs"
                              : isRead
                                ? "bg-[#1E7A56]/15 text-[#1E7A56]"
                                : "bg-[#6D3A2A]/12 text-[#6D3A2A]"
                          }`}
                        >
                          {SCROLL_NUMERALS[idx] ?? idx + 1}
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-display text-lg sm:text-xl font-bold text-[#3B1E17] leading-snug">
                            {pick(sec.heading)}
                          </h3>
                          {!isOpen && sec.paragraphs[0] && (
                            <p className="text-xs text-[#4C2C17]/65 truncate mt-0.5">
                              {pick(sec.paragraphs[0]).replace(/\*\*/g, "")}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {isRead && (
                          <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-[#1E7A56]/12 text-[#1E7A56] px-2.5 py-0.5 text-[10px] font-bold">
                            <CheckCircle2 size={11} />
                            {language === "fil" ? "Nabuksan" : "Unrolled"}
                          </span>
                        )}
                        <span
                          className={`w-8 h-8 rounded-full border inline-flex items-center justify-center transition-all duration-300 ${
                            isOpen
                              ? "rotate-180 bg-[#6D3A2A] border-[#6D3A2A] text-[#FBF4EE]"
                              : "bg-white border-[#6D3A2A]/25 text-[#6D3A2A]"
                          }`}
                        >
                          <ChevronDown size={16} />
                        </span>
                      </div>
                    </button>

                    {isOpen && (
                      <div className="px-5 sm:px-6 py-5 space-y-3.5 bg-white/85 border-t border-[#6D3A2A]/10 ks-fade-in">
                        {sec.spotlight && (
                          <div
                            className="rounded-2xl px-4 py-3 text-[#F8EDE5] flex flex-wrap items-center justify-between gap-2"
                            style={{
                              background:
                                "linear-gradient(125deg, #2A160B 0%, #6D3A2A 100%)",
                            }}
                          >
                            <div className="flex items-baseline gap-2">
                              <span className="text-[10px] font-mono uppercase tracking-widest text-[#E3B261]">
                                {pick(sec.spotlight.label)}
                              </span>
                              <span className="font-display italic text-lg font-bold text-[#FBF4EE]">
                                {sec.spotlight.term}
                              </span>
                            </div>
                            <span className="text-xs font-medium text-[#F3DEC5]">
                              {pick(sec.spotlight.meaning)}
                            </span>
                          </div>
                        )}

                        {sec.paragraphs.map((para, pIdx) => (
                          <p
                            key={pIdx}
                            className="text-sm sm:text-base text-[#3B2112] leading-relaxed"
                          >
                            <RichText text={pick(para)} />
                          </p>
                        ))}

                        {sec.bullets && sec.bullets.length > 0 && (
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {sec.bullets.map((pt, bIdx) => (
                              <li
                                key={bIdx}
                                className="flex items-start gap-2.5 rounded-2xl bg-[#FDF9F6] border border-[#6D3A2A]/14 px-4 py-3 text-sm sm:text-[15px] text-[#3B2112]/90 leading-relaxed"
                              >
                                <SecIcon
                                  size={15}
                                  className="text-[#6D3A2A] shrink-0 mt-1"
                                />
                                <span>
                                  <RichText text={pick(pt)} />
                                </span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {sec.keyTakeaway && (
                          <div className="rounded-xl bg-[#6D3A2A]/8 border-l-4 border-[#6D3A2A] p-3.5 flex items-start gap-2.5">
                            <Lightbulb
                              size={17}
                              className="text-[#6D3A2A] shrink-0 mt-0.5"
                            />
                            <p className="text-xs sm:text-sm font-medium text-[#3B1E17] leading-relaxed">
                              <RichText text={pick(sec.keyTakeaway)} />
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Wooden Scroll Roller Bottom Cap */}
            <div
              aria-hidden="true"
              className="h-3 w-full"
              style={{
                background:
                  "linear-gradient(90deg, #2A160B 0%, #6D3A2A 30%, #B8823A 50%, #6D3A2A 70%, #2A160B 100%)",
              }}
            />
          </div>
        </section>
      )}

      {/* 4. 360° Historical Exploration */}
      {lesson.panoramas.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <Globe2 size={20} style={{ color: accent }} />
            <h2 className="font-display text-2xl font-bold text-[#4C2C17]">
              {language === "fil"
                ? "360° Makasaysayang Paggalugad"
                : "360° Historical Exploration"}
            </h2>
          </div>
          {lesson.panoramas.map((pano) => (
            <PanoramaViewer key={pano.id} panorama={pano} />
          ))}
        </section>
      )}

      {/* 5. Summary */}
      {lesson.summary && lesson.summary.length > 0 && (
        <section className="relative overflow-hidden rounded-3xl bg-[#FDF9F6] border border-[#6D3A2A]/22 p-5 sm:p-7 space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#3D1E1B] text-[#F8EDE5] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em]">
            <BookOpen size={13} className="text-[#E3B261]" />
            <span>
              {language === "fil"
                ? "Pagbubuod: Ano ang Ating Natuklasan?"
                : "Summary: What Have We Discovered?"}
            </span>
          </div>

          <ul className="space-y-2.5">
            {lesson.summary.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 rounded-2xl bg-white border border-[#4C2C17]/10 px-4 py-3 text-sm sm:text-[15px] text-[#3B2112]/90 leading-relaxed"
              >
                <span className="w-6 h-6 rounded-full bg-[#6D3A2A] text-white font-mono text-[11px] font-bold inline-flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span>
                  <RichText text={pick(item)} />
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* 6. Key Terms — Crimson-Umber Ink-Bloom Cards */}
      {lesson.keyTerms && lesson.keyTerms.length > 0 && (
        <section className="ks-card rounded-3xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#6D3A2A]">
              <BookMarked size={15} />
              <span>
                {language === "fil"
                  ? "Mahahalagang Terminong Dapat Tandaan"
                  : "Key Terms to Remember"}
              </span>
            </div>
            <span className="text-[11px] font-medium text-[#4C2C17]/60">
              {lesson.keyTerms.length}{" "}
              {language === "fil" ? "termino" : "terms"}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {lesson.keyTerms.map((item, idx) => (
              <div
                key={idx}
                className="group relative overflow-hidden rounded-2xl bg-[#FDF9F6] border border-[#6D3A2A]/18 p-4 flex flex-col gap-1.5 hover:-translate-y-0.5 hover:border-transparent hover:shadow-lg hover:shadow-[#6D3A2A]/20 transition-all duration-300 cursor-default"
              >
                <span
                  aria-hidden="true"
                  className="ks-ink-bloom pointer-events-none absolute inset-0"
                  style={
                    {
                      backgroundColor: accent,
                      "--ink-x": "24px",
                      "--ink-y": "24px",
                    } as React.CSSProperties
                  }
                />
                <div className="relative z-10 flex items-center justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-[#4C2C17] group-hover:text-[#E3B261] transition-colors duration-300">
                    {pick(item.term)}
                  </h3>
                  <Droplets
                    size={13}
                    className="text-[#6D3A2A]/35 group-hover:text-[#E3B261] shrink-0 transition-colors duration-300"
                  />
                </div>
                <p className="relative z-10 text-xs sm:text-sm text-[#3B2112]/80 group-hover:text-[#FBF4EE] leading-relaxed transition-colors duration-300">
                  {pick(item.definition)}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default ChinaLessonContent;
