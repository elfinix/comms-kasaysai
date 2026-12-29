import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  BookOpen,
  CheckCircle2,
  Droplets,
  Globe2,
  Landmark,
  Lightbulb,
  MapPin,
  Mountain,
  Navigation,
  Sun,
  Target,
  Waves,
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import type { LessonContent } from "../../services/types";
import RichText from "../common/RichText";
import NileVoyage3D from "../three/NileVoyage3D";
import PanoramaViewer from "./PanoramaViewer";

interface EgyptLessonContentProps {
  lesson: LessonContent;
}

const STOP_ICONS = [Sun, Waves, Droplets, MapPin, Mountain, Landmark];
const OBJECTIVE_ICONS = [MapPin, Waves, Mountain, Landmark];

function EgyptLessonContent({ lesson }: EgyptLessonContentProps) {
  const { pick, t, language } = useLanguage();
  const accent = lesson.accentColor;

  // Nile Voyage Stepper: South -> North (Stops 1..6)
  const [activeStop, setActiveStop] = useState(0);
  const [visitedStops, setVisitedStops] = useState<number[]>([0]);

  useEffect(() => {
    setActiveStop(0);
    setVisitedStops([0]);
  }, [lesson.slug]);

  const totalStops = lesson.sections.length;
  const currentSec = lesson.sections[activeStop] ?? lesson.sections[0];
  const visitedCount = visitedStops.length;
  const visitedPct =
    totalStops > 0 ? Math.round((visitedCount / totalStops) * 100) : 0;
  const allVisited = totalStops > 0 && visitedCount >= totalStops;

  const sailTo = (idx: number) => {
    if (idx < 0 || idx >= totalStops) return;
    setActiveStop(idx);
    setVisitedStops((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
  };

  return (
    <div className="space-y-6 sm:space-y-7">
      {/* 1. Chapter Overview — Sandstone & Gold */}
      <section className="relative overflow-hidden rounded-3xl bg-white border border-[#B8843C]/22 shadow-sm">
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-1.5"
          style={{
            background: "linear-gradient(180deg, #B8843C 0%, #E3B261 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 -bottom-8 text-[#B8843C]/[0.07]"
        >
          <Sun size={170} strokeWidth={1.2} />
        </div>

        <div className="relative z-10 p-5 sm:p-7 pl-6 sm:pl-8 space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#B8843C]/15 text-[#8C5E28] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em]">
            <Sun size={13} />
            <span>{t.student.introduction}</span>
          </div>
          <p className="text-[15px] sm:text-base text-[#3B2112] leading-[1.75]">
            <RichText text={pick(lesson.introduction)} />
          </p>
        </div>
      </section>

      {/* 2. Specific Learning Objectives — Antique Gold Ink-Bloom Bento */}
      {lesson.objectives && lesson.objectives.length > 0 && (
        <section className="rounded-3xl bg-[#FDF9F6] border border-[#B8843C]/25 p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#8C5E28]">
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
                  className="group relative overflow-hidden rounded-2xl bg-white border border-[#4C2C17]/10 p-4 flex items-start gap-3.5 shadow-2xs hover:-translate-y-0.5 hover:border-transparent hover:shadow-lg hover:shadow-[#8C5E28]/20 transition-all duration-300 cursor-default"
                >
                  <span
                    aria-hidden="true"
                    className="ks-ink-bloom pointer-events-none absolute inset-0"
                    style={
                      {
                        backgroundColor: "#8C5E28",
                        "--ink-x": "34px",
                        "--ink-y": "34px",
                      } as React.CSSProperties
                    }
                  />
                  <div className="relative z-10 w-9 h-9 rounded-xl bg-[#B8843C]/15 text-[#8C5E28] group-hover:bg-white/18 group-hover:text-[#FEF08A] flex items-center justify-center shrink-0 transition-colors duration-300">
                    <Icon size={18} />
                  </div>
                  <div className="relative z-10 min-w-0 flex-1 space-y-1">
                    <span className="font-mono text-[11px] font-bold text-[#B8843C] group-hover:text-[#FEF08A] transition-colors duration-300">
                      0{idx + 1}
                    </span>
                    <p className="text-sm text-[#3B2112] group-hover:text-[#FBF4EE] leading-relaxed font-medium transition-colors duration-300">
                      <RichText
                        text={pick(obj)}
                        strongClassName="font-semibold text-[#2A160B] group-hover:text-[#FEF08A] transition-colors duration-300"
                      />
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 3. Nile River South-to-North Expedition Timeline (Unique to Ancient Egypt) */}
      {totalStops > 0 && currentSec && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-2xl font-bold text-[#4C2C17]">
              {t.student.mainContent}
            </h2>

            <div className="flex items-center gap-2.5">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                  allVisited
                    ? "bg-[#1E7A56]/12 text-[#1E7A56]"
                    : "bg-[#B8843C]/15 text-[#8C5E28]"
                }`}
              >
                {allVisited && <CheckCircle2 size={13} />}
                <span>
                  {visitedCount}/{totalStops}{" "}
                  {language === "fil" ? "himpilan narating" : "stops explored"}
                </span>
              </span>
              <span className="font-mono text-xs font-bold text-[#8C5E28]/75">
                {visitedPct}%
              </span>
            </div>
          </div>

          {/* Horizontal Nile River Flow Stepper (South -> North) */}
          <div
            className="rounded-3xl p-4 sm:p-5 text-[#FBF4EE] shadow-md relative overflow-hidden"
            style={{
              background:
                "linear-gradient(125deg, #2A160B 0%, #5B3A18 52%, #8C5E28 100%)",
            }}
          >
            <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.16em] text-[#E3B261] mb-2.5">
              <span className="inline-flex items-center gap-1">
                <Navigation size={11} className="rotate-90" />
                {language === "fil" ? "Timog · Itaas ng Nile" : "South · Upper Nile"}
              </span>
              <span>
                {language === "fil"
                  ? "Hilaga · Mediterranean Sea"
                  : "North · Mediterranean Sea"}
              </span>
            </div>

            {/* Live 3D Felucca Sailboat gliding along the Nile as you navigate stops */}
            <div className="mb-3.5">
              <NileVoyage3D activeStop={activeStop} totalStops={totalStops} />
            </div>

            {/* Connected 6-Stop River Nodes */}
            <div className="relative">
              <div
                aria-hidden="true"
                className="hidden sm:block absolute top-6 h-1 rounded-full bg-white/15 overflow-hidden"
                style={{
                  left: `calc((100% - ${(totalStops - 1) * 8}px) / ${totalStops * 2})`,
                  right: `calc((100% - ${(totalStops - 1) * 8}px) / ${totalStops * 2})`,
                }}
              >
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${(activeStop / Math.max(1, totalStops - 1)) * 100}%`,
                    background: "linear-gradient(90deg, #4A8CB0 0%, #E3B261 100%)",
                  }}
                />
              </div>

              <div className="relative z-10 grid grid-cols-3 sm:grid-cols-6 gap-2">
                {lesson.sections.map((sec, idx) => {
                  const StopIcon = STOP_ICONS[idx % STOP_ICONS.length];
                  const isActive = idx === activeStop;
                  const isDone = visitedStops.includes(idx);

                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => sailTo(idx)}
                      className={`group flex flex-col items-center text-center gap-1.5 rounded-2xl p-2 transition-all cursor-pointer ${
                        isActive
                          ? "bg-white/15 ring-1 ring-[#E3B261]"
                          : "hover:bg-white/8"
                      }`}
                    >
                      <span
                        className={`w-9 h-9 rounded-full flex items-center justify-center border-2 transition-all ${
                          isActive
                            ? "bg-[#E3B261] border-[#FEF08A] text-[#2A160B] scale-110 shadow-md"
                            : isDone
                              ? "bg-[#1E7A56] border-[#34D399] text-white"
                              : "bg-[#2A160B]/70 border-white/25 text-[#F6D78F]"
                        }`}
                      >
                        {isDone && !isActive ? (
                          <CheckCircle2 size={15} />
                        ) : (
                          <StopIcon size={15} />
                        )}
                      </span>
                      <span
                        className={`text-[10px] sm:text-[11px] font-bold leading-tight line-clamp-2 ${
                          isActive ? "text-[#FEF08A]" : "text-[#F8EDE5]/85"
                        }`}
                      >
                        {pick(sec.heading)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Active Papyrus Expedition Sheet */}
          {(() => {
            const ActiveIcon = STOP_ICONS[activeStop % STOP_ICONS.length];
            return (
              <article
                key={currentSec.id}
                className="ks-card ks-card-reveal rounded-3xl overflow-hidden border border-[#B8843C]/25 shadow-md"
              >
                <div
                  className="h-1.5 w-full"
                  style={{
                    background: "linear-gradient(90deg, #4C2C17 0%, #B8843C 55%, #E3B261 100%)",
                  }}
                />

                <div className="p-5 sm:p-7 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#B8843C]/15 text-[#8C5E28] flex items-center justify-center shrink-0">
                        <ActiveIcon size={20} />
                      </div>
                      <div>
                        <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#8C5E28]">
                          {language === "fil"
                            ? `Himpilan 0${activeStop + 1} ng 0${totalStops}`
                            : `Voyage Stop 0${activeStop + 1} of 0${totalStops}`}
                        </span>
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-[#4C2C17] leading-snug">
                          {pick(currentSec.heading)}
                        </h3>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1 rounded-full bg-[#1E7A56]/12 text-[#1E7A56] px-2.5 py-0.5 text-[11px] font-bold">
                      <CheckCircle2 size={12} />
                      {language === "fil" ? "Narating" : "Explored"}
                    </span>
                  </div>

                  {currentSec.spotlight && (
                    <div
                      className="rounded-2xl px-4 py-3 text-[#F8EDE5] flex flex-wrap items-center justify-between gap-2"
                      style={{
                        background:
                          "linear-gradient(125deg, #2A160B 0%, #6D481B 100%)",
                      }}
                    >
                      <div className="flex items-baseline gap-2">
                        <span className="text-[10px] font-mono uppercase tracking-widest text-[#E3B261]">
                          {pick(currentSec.spotlight.label)}
                        </span>
                        <span className="font-display italic text-lg font-bold text-[#FEF08A]">
                          {currentSec.spotlight.term}
                        </span>
                      </div>
                      <span className="text-xs font-medium text-[#F3DEC5]">
                        {pick(currentSec.spotlight.meaning)}
                      </span>
                    </div>
                  )}

                  {currentSec.paragraphs.map((para, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-sm sm:text-base text-[#3B2112] leading-relaxed"
                    >
                      <RichText text={pick(para)} />
                    </p>
                  ))}

                  {currentSec.bullets && currentSec.bullets.length > 0 && (
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {currentSec.bullets.map((pt, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-2.5 rounded-2xl bg-[#FDF9F6] border border-[#B8843C]/18 px-4 py-3.5 text-sm sm:text-[15px] text-[#3B2112]/90 leading-relaxed"
                        >
                          <span className="w-2 h-2 rounded-full bg-[#B8843C] shrink-0 mt-2" />
                          <span>
                            <RichText text={pick(pt)} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {currentSec.keyTakeaway && (
                    <div className="rounded-xl bg-[#B8843C]/10 border-l-4 border-[#B8843C] p-3.5 flex items-start gap-2.5">
                      <Lightbulb
                        size={17}
                        className="text-[#8C5E28] shrink-0 mt-0.5"
                      />
                      <p className="text-xs sm:text-sm font-medium text-[#3B2112] leading-relaxed">
                        <RichText text={pick(currentSec.keyTakeaway)} />
                      </p>
                    </div>
                  )}

                  {/* Nile Voyage Footer Controls */}
                  <div className="pt-4 border-t border-[#4C2C17]/10 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      disabled={activeStop === 0}
                      onClick={() => sailTo(activeStop - 1)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#4C2C17]/20 bg-white px-4 py-2 text-xs sm:text-sm font-bold text-[#4C2C17] hover:border-[#8C5E28] hover:text-[#8C5E28] disabled:opacity-35 disabled:cursor-not-allowed transition cursor-pointer"
                    >
                      <ArrowLeft size={15} />
                      <span>{language === "fil" ? "Timog" : "Sail South"}</span>
                    </button>

                    {activeStop < totalStops - 1 ? (
                      <button
                        type="button"
                        onClick={() => sailTo(activeStop + 1)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#8C5E28] hover:bg-[#6D481B] text-[#FBF4EE] px-5 py-2 text-xs sm:text-sm font-bold shadow-sm transition cursor-pointer"
                      >
                        <span>
                          {language === "fil" ? "Maglayag Pahilaga" : "Sail North"}
                        </span>
                        <ArrowRight size={15} />
                      </button>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1E7A56] text-[#FBF4EE] px-4 py-2 text-xs sm:text-sm font-bold">
                        <CheckCircle2 size={15} />
                        <span>
                          {language === "fil" ? "Kumpleto ang Paglalayag!" : "Voyage Complete!"}
                        </span>
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })()}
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
        <section className="relative overflow-hidden rounded-3xl bg-[#FDF9F6] border border-[#B8843C]/25 p-5 sm:p-7 space-y-4">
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
                <span className="w-6 h-6 rounded-full bg-[#8C5E28] text-white font-mono text-[11px] font-bold inline-flex items-center justify-center shrink-0 mt-0.5">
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

      {/* 6. Key Terms — Antique Gold Ink-Bloom Cards */}
      {lesson.keyTerms && lesson.keyTerms.length > 0 && (
        <section className="ks-card rounded-3xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#8C5E28]">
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
                className="group relative overflow-hidden rounded-2xl bg-[#FDF9F6] border border-[#B8843C]/22 p-4 flex flex-col gap-1.5 hover:-translate-y-0.5 hover:border-transparent hover:shadow-lg hover:shadow-[#8C5E28]/20 transition-all duration-300 cursor-default"
              >
                <span
                  aria-hidden="true"
                  className="ks-ink-bloom pointer-events-none absolute inset-0"
                  style={
                    {
                      backgroundColor: "#8C5E28",
                      "--ink-x": "24px",
                      "--ink-y": "24px",
                    } as React.CSSProperties
                  }
                />
                <div className="relative z-10 flex items-center justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-[#4C2C17] group-hover:text-[#FEF08A] transition-colors duration-300">
                    {pick(item.term)}
                  </h3>
                  <Sun
                    size={13}
                    className="text-[#B8843C]/45 group-hover:text-[#FEF08A] shrink-0 transition-colors duration-300"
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

      {/* 7. Curriculum Outro / Pangwakas */}
      <section
        className="relative overflow-hidden rounded-3xl p-6 sm:p-8 text-[#FBF4EE] shadow-xl border border-[#E3B261]/30"
        style={{
          background:
            "linear-gradient(135deg, #2A160B 0%, #4C2C17 55%, #6D481B 100%)",
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 -right-10 w-56 h-56 rounded-full opacity-25 blur-3xl"
          style={{
            background: "radial-gradient(circle, #E3B261 0%, transparent 70%)",
          }}
        />
        <div className="relative z-10 space-y-3">
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#FBF4EE]">
            {language === "fil"
              ? "At dito nagtatapos ang ating paglalakbay sa mga sinaunang kabihasnan!"
              : "And that concludes our journey through the ancient civilizations!"}
          </h3>
          <p className="text-sm sm:text-[15px] text-[#F8EDE5]/90 leading-relaxed">
            {language === "fil"
              ? "Mula Mesopotamia hanggang Lambak Indus, Sinaunang Tsina, at Sinaunang Ehipto, natutuhan natin kung paano hinubog ng heograpiya, pagtutulungan, at kakayahan ng tao ang pag-unlad ng mga dakilang kabihasnan."
              : "From Mesopotamia to the Indus Valley, Ancient China, and Ancient Egypt, we have learned how geography, human cooperation, and resourcefulness shaped the development of great civilizations."}
          </p>
          <p className="text-sm sm:text-[15px] text-[#F8EDE5]/85 leading-relaxed">
            {language === "fil"
              ? "Tandaan, ang kasaysayan ay hindi lamang tungkol sa pag-unawa sa nakaraan. Ito rin ay tungkol sa pagkatuto mula rito. Kung paanong nakabuo ng mga pamayanan ang mga sinaunang tao sa pamamagitan ng kaalaman, pagtutulungan, at determinasyon, magagamit din natin ang ating mga natutuhan upang bumuo ng mas mabuting kasalukuyan at kinabukasan."
              : "Remember, history is not just about understanding the past. It is about learning from it. Just as ancient people built communities through knowledge, cooperation, and determination, we, too, can use what we learn to build a better present and future."}
          </p>
          <p className="text-sm font-semibold text-[#E3B261] italic pt-2 text-center">
            {language === "fil"
              ? "Patuloy na tumuklas, matuto, at hayaang maging inspirasyon ang nakaraan sa paghubog ng ating kinabukasan!"
              : "Keep exploring, keep learning, and let the lessons of the past inspire you to shape the future!"}
          </p>
        </div>
      </section>
    </div>
  );
}

export default EgyptLessonContent;
