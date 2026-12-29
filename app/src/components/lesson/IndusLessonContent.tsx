import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  BookOpen,
  Building2,
  CheckCircle2,
  Compass,
  Droplets,
  Globe2,
  Grid2x2,
  Landmark,
  Lightbulb,
  MapPin,
  Target,
  Waves,
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import type { LessonContent } from "../../services/types";
import RichText from "../common/RichText";
import PanoramaViewer from "./PanoramaViewer";

interface IndusLessonContentProps {
  lesson: LessonContent;
}

const SECTOR_ICONS = [Compass, Droplets, Building2, Grid2x2, Waves];
const OBJECTIVE_ICONS = [MapPin, Droplets, Building2, Grid2x2];

function IndusLessonContent({ lesson }: IndusLessonContentProps) {
  const { pick, t, language } = useLanguage();
  const accent = lesson.accentColor;

  const [activeSector, setActiveSector] = useState(0);
  const [inspectedSectors, setInspectedSectors] = useState<number[]>([0]);

  useEffect(() => {
    setActiveSector(0);
    setInspectedSectors([0]);
  }, [lesson.slug]);

  const totalSectors = lesson.sections.length;
  const currentSec = lesson.sections[activeSector] ?? lesson.sections[0];
  const inspectedCount = inspectedSectors.length;
  const inspectedPct =
    totalSectors > 0 ? Math.round((inspectedCount / totalSectors) * 100) : 0;
  const allInspected = totalSectors > 0 && inspectedCount >= totalSectors;

  const selectSector = (idx: number) => {
    if (idx < 0 || idx >= totalSectors) return;
    setActiveSector(idx);
    setInspectedSectors((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
  };

  return (
    <div className="space-y-6 sm:space-y-7">
      {/* 1. Chapter Overview */}
      <section className="relative overflow-hidden rounded-3xl bg-white border border-[#4C2C17]/12 shadow-sm">
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-1.5"
          style={{
            background: "linear-gradient(180deg, #1E4660 0%, #4A8CB0 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 -bottom-8 text-[#4A8CB0]/[0.06]"
        >
          <Grid2x2 size={170} strokeWidth={1.2} />
        </div>

        <div className="relative z-10 p-5 sm:p-7 pl-6 sm:pl-8 space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#4A8CB0]/15 text-[#1E4660] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em]">
            <Compass size={13} />
            <span>{t.student.introduction}</span>
          </div>
          <p className="text-[15px] sm:text-base text-[#3B2112] leading-[1.75]">
            <RichText text={pick(lesson.introduction)} />
          </p>
        </div>
      </section>

      {/* 2. Specific Learning Objectives — 2x2 Steel-Blue Ink-Bloom Bento */}
      {lesson.objectives && lesson.objectives.length > 0 && (
        <section className="rounded-3xl bg-[#FDF9F6] border border-[#4A8CB0]/25 p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#1E4660]">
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
                  className="group relative overflow-hidden rounded-2xl bg-white border border-[#4C2C17]/10 p-4 flex items-start gap-3.5 shadow-2xs hover:-translate-y-0.5 hover:border-transparent hover:shadow-lg hover:shadow-[#1E4660]/20 transition-all duration-300 cursor-default"
                >
                  <span
                    aria-hidden="true"
                    className="ks-ink-bloom pointer-events-none absolute inset-0"
                    style={
                      {
                        backgroundColor: "#2D6485",
                        "--ink-x": "34px",
                        "--ink-y": "34px",
                      } as React.CSSProperties
                    }
                  />
                  <div className="relative z-10 w-9 h-9 rounded-xl bg-[#4A8CB0]/15 text-[#1E4660] group-hover:bg-white/18 group-hover:text-[#FBF4EE] flex items-center justify-center shrink-0 transition-colors duration-300">
                    <Icon size={18} />
                  </div>
                  <div className="relative z-10 min-w-0 flex-1 space-y-1">
                    <span className="font-mono text-[11px] font-bold text-[#4A8CB0] group-hover:text-[#E3B261] transition-colors duration-300">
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

      {/* 3. Mohenjo-Daro Architectural Blueprint Split Explorer (Distinct from Flashcards) */}
      {totalSectors > 0 && currentSec && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-2xl font-bold text-[#4C2C17]">
              {t.student.mainContent}
            </h2>

            <div className="flex items-center gap-2.5">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                  allInspected
                    ? "bg-[#1E7A56]/12 text-[#1E7A56]"
                    : "bg-[#4A8CB0]/15 text-[#1E4660]"
                }`}
              >
                {allInspected && <CheckCircle2 size={13} />}
                <span>
                  {inspectedCount}/{totalSectors}{" "}
                  {language === "fil" ? "sektor nasuri" : "sectors inspected"}
                </span>
              </span>
              <span className="font-mono text-xs font-bold text-[#1E4660]/70">
                {inspectedPct}%
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            {/* Left Blueprint District Directory */}
            <aside
              className="lg:col-span-4 rounded-3xl p-4 sm:p-5 text-[#F8EDE5] relative overflow-hidden flex flex-col justify-between gap-4 shadow-lg"
              style={{
                backgroundColor: "#1B3F56",
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.16em] text-[#9BD1EC]">
                  <span>
                    {language === "fil" ? "Mapa ng Sektor" : "District Index"}
                  </span>
                  <span>2600 BCE</span>
                </div>

                {/* Vertical Blueprint Steps */}
                <div className="relative space-y-2">
                  {lesson.sections.map((sec, idx) => {
                    const SecIcon = SECTOR_ICONS[idx % SECTOR_ICONS.length];
                    const isActive = idx === activeSector;
                    const isDone = inspectedSectors.includes(idx);

                    return (
                      <button
                        key={sec.id}
                        type="button"
                        onClick={() => selectSector(idx)}
                        className={`w-full text-left rounded-2xl px-3.5 py-3 border transition-all duration-200 flex items-center gap-3 cursor-pointer ${
                          isActive
                            ? "bg-[#F8EDE5] text-[#1E4660] border-white shadow-md"
                            : isDone
                              ? "bg-white/10 text-[#F8EDE5] border-[#9BD1EC]/30 hover:bg-white/16"
                              : "bg-black/15 text-[#F8EDE5]/78 border-white/10 hover:bg-white/10"
                        }`}
                      >
                        <div
                          className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                            isActive
                              ? "bg-[#1E4660] text-[#E3B261]"
                              : isDone
                                ? "bg-[#1E7A56]/80 text-white"
                                : "bg-white/10 text-[#9BD1EC]"
                          }`}
                        >
                          {isDone && !isActive ? (
                            <CheckCircle2 size={15} />
                          ) : (
                            <SecIcon size={15} />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <span
                            className={`block font-mono text-[10px] font-bold uppercase tracking-wider ${
                              isActive ? "text-[#4A8CB0]" : "text-[#9BD1EC]/80"
                            }`}
                          >
                            {language === "fil" ? `Sektor 0${idx + 1}` : `Sector 0${idx + 1}`}
                          </span>
                          <span className="block text-xs font-bold leading-snug truncate">
                            {pick(sec.heading)}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Blueprint Water-Channel Progress Track */}
              <div className="pt-2 border-t border-white/12 space-y-1.5">
                <div className="flex items-center justify-between text-[10px] font-mono text-[#9BD1EC]">
                  <span>
                    {language === "fil" ? "Progreso ng Mapa" : "Blueprint Progress"}
                  </span>
                  <span>{inspectedPct}%</span>
                </div>
                <div className="h-2 rounded-full bg-black/30 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${inspectedPct}%`,
                      background: allInspected
                        ? "#34D399"
                        : "linear-gradient(90deg, #4A8CB0 0%, #E3B261 100%)",
                    }}
                  />
                </div>
              </div>
            </aside>

            {/* Right Architectural Reading Sheet */}
            {(() => {
              const ActiveIcon = SECTOR_ICONS[activeSector % SECTOR_ICONS.length];
              return (
                <article
                  key={currentSec.id}
                  className="lg:col-span-8 ks-card ks-card-reveal rounded-3xl overflow-hidden border border-[#4A8CB0]/25 flex flex-col justify-between"
                >
                  <div>
                    {/* Drafting Sheet Top Bar */}
                    <div className="px-5 sm:px-6 py-3.5 bg-[#F2F7FA] border-b border-[#4A8CB0]/18 flex flex-wrap items-center justify-between gap-2">
                      <div className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#1E4660]">
                        <ActiveIcon size={14} className="text-[#4A8CB0]" />
                        <span>
                          {language === "fil"
                            ? `Sektor 0${activeSector + 1} ng 0${totalSectors}`
                            : `Sector 0${activeSector + 1} of 0${totalSectors}`}
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#1E7A56]/12 text-[#1E7A56] px-2.5 py-0.5 text-[11px] font-bold">
                        <CheckCircle2 size={12} />
                        {language === "fil" ? "Nasuri" : "Inspected"}
                      </span>
                    </div>

                    {/* Reading Sheet Body */}
                    <div className="p-5 sm:p-7 space-y-4">
                      <h3 className="font-display text-2xl sm:text-[1.65rem] font-bold text-[#1E4660] leading-snug">
                        {pick(currentSec.heading)}
                      </h3>

                      {currentSec.paragraphs.map((para, pIdx) => (
                        <p
                          key={pIdx}
                          className="text-sm sm:text-base text-[#3B2112] leading-relaxed"
                        >
                          <RichText text={pick(para)} />
                        </p>
                      ))}

                      {currentSec.bullets && currentSec.bullets.length > 0 && (
                        <ul className="space-y-2.5 pt-1">
                          {currentSec.bullets.map((pt, bIdx) => (
                            <li
                              key={bIdx}
                              className="flex items-start gap-3 rounded-2xl bg-[#F6FAFC] border border-[#4A8CB0]/18 px-4 py-3 text-sm sm:text-[15px] text-[#3B2112]/90 leading-relaxed"
                            >
                              <span className="w-2 h-2 rounded-xs bg-[#4A8CB0] shrink-0 mt-2 rotate-45" />
                              <span>
                                <RichText text={pick(pt)} />
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {currentSec.keyTakeaway && (
                        <div className="rounded-xl bg-[#1E4660]/8 border-l-4 border-[#2D6485] p-3.5 flex items-start gap-2.5">
                          <Lightbulb
                            size={17}
                            className="text-[#2D6485] shrink-0 mt-0.5"
                          />
                          <p className="text-xs sm:text-sm font-medium text-[#1E4660] leading-relaxed">
                            <RichText text={pick(currentSec.keyTakeaway)} />
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Sheet Footer Navigation */}
                  <div className="px-5 sm:px-7 py-4 border-t border-[#4C2C17]/10 bg-[#FDF9F6] flex items-center justify-between gap-3">
                    <button
                      type="button"
                      disabled={activeSector === 0}
                      onClick={() => selectSector(activeSector - 1)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#4C2C17]/20 bg-white px-4 py-2 text-xs sm:text-sm font-bold text-[#4C2C17] hover:border-[#2D6485] hover:text-[#1E4660] disabled:opacity-35 disabled:cursor-not-allowed transition cursor-pointer"
                    >
                      <ArrowLeft size={15} />
                      <span>{language === "fil" ? "Nakaraan" : "Previous"}</span>
                    </button>

                    {activeSector < totalSectors - 1 ? (
                      <button
                        type="button"
                        onClick={() => selectSector(activeSector + 1)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#1E4660] hover:bg-[#2D6485] text-[#F8EDE5] px-5 py-2 text-xs sm:text-sm font-bold shadow-sm transition cursor-pointer"
                      >
                        <span>
                          {language === "fil" ? "Susunod na Sektor" : "Next Sector"}
                        </span>
                        <ArrowRight size={15} />
                      </button>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1E7A56] text-[#FBF4EE] px-4 py-2 text-xs sm:text-sm font-bold">
                        <CheckCircle2 size={15} />
                        <span>
                          {language === "fil" ? "Kumpleto ang Mapa!" : "Blueprint Complete!"}
                        </span>
                      </span>
                    )}
                  </div>
                </article>
              );
            })()}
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
        <section className="relative overflow-hidden rounded-3xl bg-[#FDF9F6] border border-[#4A8CB0]/25 p-5 sm:p-7 space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#1E4660] text-[#F8EDE5] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em]">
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
                <span className="w-6 h-6 rounded-full bg-[#2D6485] text-white font-mono text-[11px] font-bold inline-flex items-center justify-center shrink-0 mt-0.5">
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

      {/* 6. Key Terms — Steel-Blue Ink-Bloom Cards */}
      {lesson.keyTerms && lesson.keyTerms.length > 0 && (
        <section className="ks-card rounded-3xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#1E4660]">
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
                className="group relative overflow-hidden rounded-2xl bg-[#F6FAFC] border border-[#4A8CB0]/20 p-4 flex flex-col gap-1.5 hover:-translate-y-0.5 hover:border-transparent hover:shadow-lg hover:shadow-[#1E4660]/20 transition-all duration-300 cursor-default"
              >
                <span
                  aria-hidden="true"
                  className="ks-ink-bloom pointer-events-none absolute inset-0"
                  style={
                    {
                      backgroundColor: "#1E4660",
                      "--ink-x": "24px",
                      "--ink-y": "24px",
                    } as React.CSSProperties
                  }
                />
                <div className="relative z-10 flex items-center justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-[#1E4660] group-hover:text-[#E3B261] transition-colors duration-300">
                    {pick(item.term)}
                  </h3>
                  <Landmark
                    size={13}
                    className="text-[#4A8CB0]/40 group-hover:text-[#9BD1EC] shrink-0 transition-colors duration-300"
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

export default IndusLessonContent;
