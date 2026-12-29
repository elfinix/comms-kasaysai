import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  BookOpen,
  CheckCircle2,
  Compass,
  Droplets,
  Globe2,
  Landmark,
  Layers,
  LayoutGrid,
  Lightbulb,
  MapPin,
  ScrollText,
  Sparkles,
  Target,
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import type { LessonContent } from "../../services/types";
import RichText from "../common/RichText";
import PanoramaViewer from "./PanoramaViewer";

interface ChapterLessonContentProps {
  lesson: LessonContent;
}

const SECTION_ICONS = [Compass, MapPin, Droplets, ScrollText, Landmark, Globe2];
const OBJECTIVE_ICONS = [MapPin, Droplets, ScrollText, Sparkles];

function ChapterLessonContent({ lesson }: ChapterLessonContentProps) {
  const { pick, t, language } = useLanguage();
  const accent = lesson.accentColor;

  const [activeIdx, setActiveIdx] = useState(0);
  const [visitedIndices, setVisitedIndices] = useState<number[]>([0]);
  const [viewMode, setViewMode] = useState<"deck" | "all">("deck");

  useEffect(() => {
    setActiveIdx(0);
    setVisitedIndices([0]);
  }, [lesson.slug]);

  const totalTopics = lesson.sections.length;
  const activeSec = lesson.sections[activeIdx] ?? lesson.sections[0];
  const exploredCount = visitedIndices.length;
  const exploredPct =
    totalTopics > 0 ? Math.round((exploredCount / totalTopics) * 100) : 0;
  const allExplored = totalTopics > 0 && exploredCount >= totalTopics;

  const goToTopic = (idx: number) => {
    if (idx < 0 || idx >= totalTopics) return;
    setActiveIdx(idx);
    setVisitedIndices((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
  };

  const handleViewAll = () => {
    setViewMode("all");
    setVisitedIndices(lesson.sections.map((_, i) => i));
  };

  return (
    <div className="space-y-6 sm:space-y-7">
      {/* 1. Chapter Overview / Introduction */}
      <section className="relative overflow-hidden rounded-3xl bg-white border border-[#4C2C17]/12 shadow-sm">
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-1.5"
          style={{ backgroundColor: accent }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 -bottom-8 opacity-[0.045]"
          style={{ color: accent }}
        >
          <Landmark size={170} strokeWidth={1.2} />
        </div>

        <div className="relative z-10 p-5 sm:p-7 pl-6 sm:pl-8 space-y-3">
          <div
            className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em]"
            style={{
              backgroundColor: `${accent}18`,
              color: accent,
            }}
          >
            <Compass size={13} />
            <span>{t.student.introduction}</span>
          </div>
          <p className="text-[15px] sm:text-base text-[#3B2112] leading-[1.75]">
            <RichText text={pick(lesson.introduction)} />
          </p>
        </div>
      </section>

      {/* 2. Specific Learning Objectives — 2x2 Bento Grid with Ink-Bloom Inversion */}
      {lesson.objectives && lesson.objectives.length > 0 && (
        <section className="rounded-3xl bg-[#FDF9F6] border border-[#8C5C47]/20 p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#8C5C47]">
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
                  className="group relative overflow-hidden rounded-2xl bg-white border border-[#4C2C17]/10 p-4 flex items-start gap-3.5 shadow-2xs hover:-translate-y-0.5 hover:border-transparent hover:shadow-lg hover:shadow-[#4C2C17]/18 transition-all duration-300 cursor-default"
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
                  <div
                    className="relative z-10 w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-300 group-hover:!bg-white/18 group-hover:!text-[#FBF4EE]"
                    style={{
                      backgroundColor: `${accent}18`,
                      color: accent,
                    }}
                  >
                    <Icon size={18} />
                  </div>
                  <div className="relative z-10 min-w-0 flex-1 space-y-1">
                    <span className="font-mono text-[11px] font-bold text-[#8C5C47]/70 group-hover:text-[#F3DEC5] transition-colors duration-300">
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

      {/* 3. Lesson Explorer — Interactive Flashcard Deck with Progress */}
      {totalTopics > 0 && (
        <section className="space-y-4">
          {/* Header + Progress Bar + Deck/All Toggle */}
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="space-y-1">
              <h2 className="font-display text-2xl font-bold text-[#4C2C17]">
                {t.student.mainContent}
              </h2>
              <div className="flex items-center gap-2.5">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                    allExplored
                      ? "bg-[#1E7A56]/12 text-[#1E7A56]"
                      : "bg-[#8C5C47]/12 text-[#8C5C47]"
                  }`}
                >
                  {allExplored && <CheckCircle2 size={12} />}
                  <span>
                    {exploredCount}/{totalTopics}{" "}
                    {language === "fil" ? "paksang nabasa" : "topics explored"}
                  </span>
                </span>
                <span className="font-mono text-xs font-bold text-[#4C2C17]/60">
                  {exploredPct}%
                </span>
              </div>
            </div>

            {/* Deck vs All toggle */}
            <div className="inline-flex items-center rounded-full bg-white border border-[#4C2C17]/15 p-1 shadow-2xs">
              <button
                type="button"
                onClick={() => setViewMode("deck")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold transition cursor-pointer ${
                  viewMode === "deck"
                    ? "bg-[#016180] text-[#F8EDE5] shadow-xs"
                    : "text-[#4C2C17]/70 hover:text-[#4C2C17]"
                }`}
              >
                <Layers size={13} />
                <span>{language === "fil" ? "Flashcards" : "Flashcards"}</span>
              </button>
              <button
                type="button"
                onClick={handleViewAll}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold transition cursor-pointer ${
                  viewMode === "all"
                    ? "bg-[#016180] text-[#F8EDE5] shadow-xs"
                    : "text-[#4C2C17]/70 hover:text-[#4C2C17]"
                }`}
              >
                <LayoutGrid size={13} />
                <span>{language === "fil" ? "Lahat" : "View All"}</span>
              </button>
            </div>
          </div>

          {/* Smooth Progress Track */}
          <div className="h-2 w-full rounded-full bg-[#4C2C17]/10 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                width: `${exploredPct}%`,
                backgroundColor: allExplored ? "#1E7A56" : accent,
              }}
            />
          </div>

          {viewMode === "deck" && activeSec ? (
            <div className="space-y-4">
              {/* Interactive Topic Stepper Pills */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {lesson.sections.map((sec, idx) => {
                  const isActive = idx === activeIdx;
                  const isVisited = visitedIndices.includes(idx);
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => goToTopic(idx)}
                      className={`text-left rounded-2xl px-3.5 py-2.5 border transition-all duration-200 cursor-pointer flex items-center gap-2.5 ${
                        isActive
                          ? "text-[#FBF4EE] border-transparent shadow-md"
                          : isVisited
                            ? "bg-white border-[#1E7A56]/30 text-[#4C2C17] hover:border-[#016180]/40"
                            : "bg-[#FDF9F6] border-[#4C2C17]/12 text-[#4C2C17]/75 hover:bg-white hover:border-[#4C2C17]/25"
                      }`}
                      style={isActive ? { backgroundColor: accent } : undefined}
                    >
                      <span
                        className={`w-6 h-6 rounded-full text-[11px] font-mono font-bold inline-flex items-center justify-center shrink-0 ${
                          isActive
                            ? "bg-white/20 text-[#FBF4EE]"
                            : isVisited
                              ? "bg-[#1E7A56]/15 text-[#1E7A56]"
                              : "bg-[#4C2C17]/10 text-[#4C2C17]/70"
                        }`}
                      >
                        {isVisited && !isActive ? (
                          <CheckCircle2 size={13} />
                        ) : (
                          `0${idx + 1}`
                        )}
                      </span>
                      <span className="text-xs font-bold leading-tight line-clamp-2">
                        {pick(sec.heading)}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Flashcard Stage */}
              {(() => {
                const SecIcon = SECTION_ICONS[activeIdx % SECTION_ICONS.length];
                return (
                  <article
                    key={activeSec.id}
                    className="ks-card ks-card-reveal rounded-3xl overflow-hidden border border-[#4C2C17]/12 shadow-md"
                  >
                    <div className="h-1.5 w-full" style={{ backgroundColor: accent }} />

                    <div className="p-5 sm:p-7 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                            style={{
                              backgroundColor: `${accent}18`,
                              color: accent,
                            }}
                          >
                            <SecIcon size={20} />
                          </div>
                          <div>
                            <span
                              className="font-mono text-[11px] font-bold uppercase tracking-wider"
                              style={{ color: accent }}
                            >
                              {language === "fil"
                                ? `Kard 0${activeIdx + 1} ng 0${totalTopics}`
                                : `Card 0${activeIdx + 1} of 0${totalTopics}`}
                            </span>
                            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#4C2C17] leading-snug">
                              {pick(activeSec.heading)}
                            </h3>
                          </div>
                        </div>

                        <span className="inline-flex items-center gap-1 rounded-full bg-[#1E7A56]/12 text-[#1E7A56] px-2.5 py-0.5 text-[11px] font-bold">
                          <CheckCircle2 size={12} />
                          {language === "fil" ? "Nabasa" : "Explored"}
                        </span>
                      </div>

                      {activeSec.spotlight && (
                        <div
                          className="rounded-2xl px-4 py-3 text-[#F8EDE5] border border-transparent hover:border-[#E3B261]/45 flex flex-wrap items-center justify-between gap-2 transition-all duration-250"
                          style={{
                            background:
                              "linear-gradient(125deg, #2A160B 0%, #4C2C17 100%)",
                          }}
                        >
                          <div className="flex items-baseline gap-2">
                            <span className="text-[10px] font-mono uppercase tracking-widest text-[#E3B261]">
                              {pick(activeSec.spotlight.label)}
                            </span>
                            <span className="font-display italic text-base sm:text-lg font-bold text-[#FBF4EE]">
                              {activeSec.spotlight.term}
                            </span>
                          </div>
                          <span className="text-xs font-medium text-[#F3DEC5]">
                            {pick(activeSec.spotlight.meaning)}
                          </span>
                        </div>
                      )}

                      {activeSec.paragraphs.map((para, pIdx) => (
                        <p
                          key={pIdx}
                          className="text-sm sm:text-base text-[#3B2112] leading-relaxed"
                        >
                          <RichText text={pick(para)} />
                        </p>
                      ))}

                      {activeSec.bullets && activeSec.bullets.length > 0 && (
                        <ul className="space-y-2.5">
                          {activeSec.bullets.map((pt, bIdx) => (
                            <li
                              key={bIdx}
                              className="flex items-start gap-2.5 rounded-2xl bg-[#FDF9F6] border border-[#4C2C17]/8 px-4 py-3 text-sm sm:text-[15px] text-[#3B2112]/90 leading-relaxed"
                            >
                              <span
                                className="w-1.5 h-1.5 rounded-full shrink-0 mt-2"
                                style={{ backgroundColor: accent }}
                              />
                              <span>
                                <RichText text={pick(pt)} />
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {activeSec.keyTakeaway && (
                        <div
                          className="rounded-xl p-3.5 flex items-start gap-2.5 border-l-4"
                          style={{
                            backgroundColor: `${accent}10`,
                            borderLeftColor: accent,
                          }}
                        >
                          <Lightbulb
                            size={17}
                            className="shrink-0 mt-0.5"
                            style={{ color: accent }}
                          />
                          <p className="text-xs sm:text-sm font-medium text-[#3B2112] leading-relaxed">
                            <RichText text={pick(activeSec.keyTakeaway)} />
                          </p>
                        </div>
                      )}

                      {/* Flashcard Controls Footer */}
                      <div className="pt-4 border-t border-[#4C2C17]/10 flex items-center justify-between gap-3">
                        <button
                          type="button"
                          disabled={activeIdx === 0}
                          onClick={() => goToTopic(activeIdx - 1)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#4C2C17]/20 bg-white px-4 py-2 text-xs sm:text-sm font-bold text-[#4C2C17] hover:border-[#016180] hover:text-[#016180] disabled:opacity-35 disabled:cursor-not-allowed transition cursor-pointer"
                        >
                          <ArrowLeft size={15} />
                          <span>{language === "fil" ? "Nakaraan" : "Previous"}</span>
                        </button>

                        <div className="hidden sm:flex items-center gap-1.5">
                          {lesson.sections.map((s, idx) => (
                            <button
                              key={s.id}
                              type="button"
                              onClick={() => goToTopic(idx)}
                              aria-label={`Go to card ${idx + 1}`}
                              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                                idx === activeIdx
                                  ? "w-6"
                                  : visitedIndices.includes(idx)
                                    ? "w-2 bg-[#1E7A56]/60"
                                    : "w-2 bg-[#4C2C17]/20"
                              }`}
                              style={
                                idx === activeIdx
                                  ? { backgroundColor: accent }
                                  : undefined
                              }
                            />
                          ))}
                        </div>

                        {activeIdx < totalTopics - 1 ? (
                          <button
                            type="button"
                            onClick={() => goToTopic(activeIdx + 1)}
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#016180] hover:bg-[#014C65] text-[#F8EDE5] px-5 py-2 text-xs sm:text-sm font-bold shadow-sm transition cursor-pointer"
                          >
                            <span>{language === "fil" ? "Susunod" : "Next Card"}</span>
                            <ArrowRight size={15} />
                          </button>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1E7A56] text-[#FBF4EE] px-4 py-2 text-xs sm:text-sm font-bold shadow-xs">
                            <CheckCircle2 size={15} />
                            <span>
                              {language === "fil" ? "Kumpleto!" : "Deck Complete!"}
                            </span>
                          </span>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })()}
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {lesson.sections.map((sec, idx) => {
                const SecIcon = SECTION_ICONS[idx % SECTION_ICONS.length];
                const isOddLast =
                  lesson.sections.length % 2 === 1 &&
                  idx === lesson.sections.length - 1;

                return (
                  <article
                    key={sec.id}
                    className={`ks-card rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-4 hover:shadow-md hover:shadow-[#4C2C17]/8 transition-shadow duration-250 ${
                      isOddLast ? "lg:col-span-2" : ""
                    }`}
                  >
                    <div className="space-y-3.5">
                      <div className="flex items-center gap-2.5">
                        <div
                          className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                          style={{
                            backgroundColor: `${accent}18`,
                            color: accent,
                          }}
                        >
                          <SecIcon size={18} />
                        </div>
                        <h3 className="font-display text-lg sm:text-xl font-bold text-[#4C2C17] leading-snug">
                          {pick(sec.heading)}
                        </h3>
                      </div>

                      {sec.spotlight && (
                        <div
                          className="rounded-2xl px-4 py-3 text-[#F8EDE5] border border-transparent hover:border-[#E3B261]/45 flex flex-wrap items-center justify-between gap-2 transition-all duration-250"
                          style={{
                            background:
                              "linear-gradient(125deg, #2A160B 0%, #4C2C17 100%)",
                          }}
                        >
                          <div className="flex items-baseline gap-2">
                            <span className="text-[10px] font-mono uppercase tracking-widest text-[#E3B261]">
                              {pick(sec.spotlight.label)}
                            </span>
                            <span className="font-display italic text-base sm:text-lg font-bold text-[#FBF4EE]">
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
                          className="text-sm sm:text-[15px] text-[#3B2112] leading-relaxed"
                        >
                          <RichText text={pick(para)} />
                        </p>
                      ))}

                      {sec.bullets && sec.bullets.length > 0 && (
                        <ul className="space-y-2">
                          {sec.bullets.map((pt, bIdx) => (
                            <li
                              key={bIdx}
                              className="flex items-start gap-2.5 text-sm sm:text-[15px] text-[#3B2112]/90 leading-relaxed"
                            >
                              <span
                                className="w-1.5 h-1.5 rounded-full shrink-0 mt-2"
                                style={{ backgroundColor: accent }}
                              />
                              <span>
                                <RichText text={pick(pt)} />
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    {sec.keyTakeaway && (
                      <div
                        className="rounded-xl p-3.5 flex items-start gap-2.5 border-l-4"
                        style={{
                          backgroundColor: `${accent}10`,
                          borderLeftColor: accent,
                        }}
                      >
                        <Lightbulb
                          size={17}
                          className="shrink-0 mt-0.5"
                          style={{ color: accent }}
                        />
                        <p className="text-xs sm:text-sm font-medium text-[#3B2112] leading-relaxed">
                          <RichText text={pick(sec.keyTakeaway)} />
                        </p>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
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

      {/* 5. Summary: What Have We Discovered? */}
      {lesson.summary && lesson.summary.length > 0 && (
        <section className="relative overflow-hidden rounded-3xl bg-[#FDF9F6] border border-[#8C5C47]/22 p-5 sm:p-7 space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#4C2C17] text-[#F8EDE5] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em]">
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
                <span
                  className="w-6 h-6 rounded-full text-white font-mono text-[11px] font-bold inline-flex items-center justify-center shrink-0 mt-0.5"
                  style={{ backgroundColor: accent }}
                >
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

      {/* 6. Key Terms to Remember — Interactive Ink-Bloom Flashcards */}
      {lesson.keyTerms && lesson.keyTerms.length > 0 && (
        <section className="ks-card rounded-3xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#016180]">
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
                className="group relative overflow-hidden rounded-2xl bg-[#FDF9F6] border border-[#4C2C17]/12 p-4 flex flex-col gap-1.5 hover:-translate-y-0.5 hover:border-transparent hover:shadow-lg hover:shadow-[#4C2C17]/18 transition-all duration-300 cursor-default"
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
                <h3 className="relative z-10 font-display text-base font-bold text-[#4C2C17] group-hover:text-[#E3B261] transition-colors duration-300">
                  {pick(item.term)}
                </h3>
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

export default ChapterLessonContent;
