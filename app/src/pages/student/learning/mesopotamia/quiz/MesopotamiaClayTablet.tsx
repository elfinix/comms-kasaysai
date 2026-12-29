import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { createPortal } from "react-dom";
import { CheckCircle2, GripVertical, Hand, RotateCcw, Stamp } from "lucide-react";
import { useLanguage } from "../../../../../context/LanguageContext";
import type { LocalizedText } from "../../../../../services/types";

interface MesopotamiaClayTabletProps {
  questionId: string;
  choices: LocalizedText[];
  selectedIndex: number | undefined;
  onSelect: (choiceIdx: number) => void;
  onClear?: () => void;
}

interface RectBox {
  left: number;
  top: number;
  width: number;
  height: number;
}

interface FlyingShard {
  idx: number;
  label: string;
  direction: "to-tablet" | "to-tray";
  fromRect: RectBox;
  toRect: RectBox;
  active: boolean;
}

interface ActiveDrag {
  idx: number;
  label: string;
  left: number;
  top: number;
  width: number;
  height: number;
  tiltDeg: number;
  overTablet: boolean;
}

const MUD_DROPLETS = [
  { left: "14%", top: "30%", mx: "-38px", my: "-24px", size: 10, color: "#6B4230" },
  { left: "26%", top: "22%", mx: "-22px", my: "-34px", size: 7, color: "#8C5C47" },
  { left: "42%", top: "18%", mx: "-6px", my: "-32px", size: 9, color: "#5B3521" },
  { left: "60%", top: "20%", mx: "16px", my: "-34px", size: 8, color: "#7B4B36" },
  { left: "78%", top: "26%", mx: "34px", my: "-24px", size: 11, color: "#6B4230" },
  { left: "88%", top: "55%", mx: "42px", my: "6px", size: 8, color: "#5B3521" },
  { left: "76%", top: "82%", mx: "30px", my: "28px", size: 9, color: "#8C5C47" },
  { left: "52%", top: "86%", mx: "4px", my: "32px", size: 7, color: "#6B4230" },
  { left: "28%", top: "82%", mx: "-26px", my: "28px", size: 10, color: "#7B4B36" },
  { left: "12%", top: "58%", mx: "-40px", my: "8px", size: 8, color: "#5B3521" },
];

/** Crisp inline SVG cuneiform wedge mark (renders reliably on every OS) */
function CuneiformWedge({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M4 6 L9 8.5 L4 11 L5.5 8.5 Z" />
      <rect x="7" y="8" width="12" height="1.4" rx="0.7" />
      <path d="M12 12 L14.5 17 L12 15.5 L9.5 17 Z" />
      <path d="M6 15 L10 17 L6 19 L7.2 17 Z" />
    </svg>
  );
}

function MesopotamiaClayTablet({
  questionId,
  choices,
  selectedIndex,
  onSelect,
  onClear,
}: MesopotamiaClayTabletProps) {
  const { pick, language } = useLanguage();
  const [mudPulseKey, setMudPulseKey] = useState(0);
  const [flyingShard, setFlyingShard] = useState<FlyingShard | null>(null);
  const [activeDrag, setActiveDrag] = useState<ActiveDrag | null>(null);

  const tabletRef = useRef<HTMLDivElement | null>(null);
  const slotRef = useRef<HTMLDivElement | null>(null);
  const stampedRef = useRef<HTMLDivElement | null>(null);
  const shardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const flightTimerRef = useRef<number | null>(null);

  // Reset pulse & cancel any in-flight shard when switching questions
  useEffect(() => {
    setMudPulseKey(0);
    setFlyingShard(null);
    setActiveDrag(null);
    if (flightTimerRef.current) {
      window.clearTimeout(flightTimerRef.current);
      flightTimerRef.current = null;
    }
  }, [questionId]);

  useEffect(() => {
    return () => {
      if (flightTimerRef.current) {
        window.clearTimeout(flightTimerRef.current);
      }
    };
  }, []);

  const getInnerSlotRect = (direction: "to-tablet" | "to-tray"): RectBox | null => {
    const slotEl = slotRef.current;
    if (!slotEl) return null;
    const rawSlot = slotEl.getBoundingClientRect();
    const pad = window.innerWidth >= 640 ? 16 : 12;
    const stampedEl = stampedRef.current;
    const stampedRect = stampedEl ? stampedEl.getBoundingClientRect() : null;
    const targetHeight = 68;

    if (direction === "to-tray" && stampedRect) {
      return {
        left: stampedRect.left,
        top: stampedRect.top,
        width: stampedRect.width,
        height: stampedRect.height,
      };
    }

    return {
      left: rawSlot.left + pad,
      top: rawSlot.top + (rawSlot.height - targetHeight) / 2,
      width: Math.max(120, rawSlot.width - pad * 2),
      height: targetHeight,
    };
  };

  const launchFlight = (
    idx: number,
    direction: "to-tablet" | "to-tray",
    onLand: () => void,
    customFromRect?: RectBox
  ) => {
    const shardEl = shardRefs.current[idx];
    const innerSlotRect = getInnerSlotRect(direction);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!innerSlotRect || !shardEl || reducedMotion) {
      onLand();
      return;
    }

    if (flightTimerRef.current) {
      window.clearTimeout(flightTimerRef.current);
    }

    const rawShard = shardEl.getBoundingClientRect();
    const shardRect: RectBox = {
      left: rawShard.left,
      top: rawShard.top,
      width: rawShard.width,
      height: rawShard.height,
    };

    const fromRect =
      customFromRect ?? (direction === "to-tablet" ? shardRect : innerSlotRect);
    const toRect = direction === "to-tablet" ? innerSlotRect : shardRect;

    setFlyingShard({
      idx,
      label: pick(choices[idx]),
      direction,
      fromRect,
      toRect,
      active: false,
    });

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setFlyingShard((prev) => (prev ? { ...prev, active: true } : null));
      });
    });

    flightTimerRef.current = window.setTimeout(() => {
      setFlyingShard(null);
      flightTimerRef.current = null;
      onLand();
    }, 250);
  };

  const handleSwapOut = () => {
    if (flyingShard || activeDrag || selectedIndex === undefined || !onClear) return;
    const prevIdx = selectedIndex;
    launchFlight(prevIdx, "to-tray", () => {});
    onClear();
  };

  // Solid, zero-translucency custom pointer drag (with tap-to-fly fallback)
  const handleShardPointerDown = (
    e: ReactPointerEvent<HTMLButtonElement>,
    idx: number
  ) => {
    if (e.button !== 0 || flyingShard || activeDrag) return;
    if (idx === selectedIndex) return;

    const shardEl = shardRefs.current[idx];
    if (!shardEl) return;

    const startRect = shardEl.getBoundingClientRect();
    const startX = e.clientX;
    const startY = e.clientY;
    const offsetX = startX - startRect.left;
    const offsetY = startY - startRect.top;
    const label = pick(choices[idx]);

    let hasMoved = false;
    let lastX = startX;
    let latestDrag: ActiveDrag | null = null;

    const isPointOverTablet = (x: number, y: number) => {
      const el = tabletRef.current;
      if (!el) return false;
      const r = el.getBoundingClientRect();
      return x >= r.left - 12 && x <= r.right + 12 && y >= r.top - 12 && y <= r.bottom + 12;
    };

    const onPointerMove = (moveEvent: PointerEvent) => {
      const dx = moveEvent.clientX - startX;
      const dy = moveEvent.clientY - startY;

      if (!hasMoved && Math.hypot(dx, dy) < 6) return;
      hasMoved = true;

      const vx = moveEvent.clientX - lastX;
      lastX = moveEvent.clientX;
      const tiltDeg = Math.max(-5, Math.min(5, vx * 0.35));
      const left = moveEvent.clientX - offsetX;
      const top = moveEvent.clientY - offsetY;
      const overTablet = isPointOverTablet(moveEvent.clientX, moveEvent.clientY);

      latestDrag = {
        idx,
        label,
        left,
        top,
        width: startRect.width,
        height: startRect.height,
        tiltDeg,
        overTablet,
      };
      setActiveDrag(latestDrag);
    };

    const cleanup = () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerCancel);
      document.body.style.userSelect = "";
    };

    const onPointerUp = (upEvent: PointerEvent) => {
      cleanup();

      if (!hasMoved) {
        // Pure click / tap → smooth flight into clay slot
        launchFlight(idx, "to-tablet", () => {
          onSelect(idx);
          setMudPulseKey((k) => k + 1);
        });
        return;
      }

      const dropDrag = latestDrag;
      setActiveDrag(null);

      if (dropDrag && isPointOverTablet(upEvent.clientX, upEvent.clientY)) {
        // Landed on wet clay tablet → stamp immediately with muddy thud + droplets
        onSelect(idx);
        setMudPulseKey((k) => k + 1);
      } else if (dropDrag) {
        // Released outside → smoothly glide back to its tray slot
        launchFlight(idx, "to-tray", () => {}, {
          left: dropDrag.left,
          top: dropDrag.top,
          width: dropDrag.width,
          height: dropDrag.height,
        });
      }
    };

    const onPointerCancel = () => {
      cleanup();
      setActiveDrag(null);
    };

    document.body.style.userSelect = "none";
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerCancel);
  };

  const hasSelection = selectedIndex !== undefined && choices[selectedIndex];
  const isOverTablet = Boolean(activeDrag?.overTablet);

  return (
    <div className="space-y-5">
      {/* 3D Sun-Baked Wet Clay Tablet Pedestal */}
      <div
        ref={tabletRef}
        key={`tablet-${questionId}-${mudPulseKey}`}
        className={`relative overflow-hidden rounded-3xl p-4 sm:p-6 border-2 border-b-[6px] transition-all duration-300 ${
          mudPulseKey > 0 ? "ks-clay-thud" : ""
        } ${
          isOverTablet
            ? "border-[#4C2C17] border-b-[#2A160B] scale-[1.015] shadow-xl shadow-[#4C2C17]/25"
            : hasSelection
              ? "border-[#8C5C47] border-b-[#5B3521] shadow-lg shadow-[#4C2C17]/15"
              : "border-[#A67B53] border-b-[#7D5434] shadow-md shadow-[#4C2C17]/12"
        }`}
        style={{
          background: isOverTablet
            ? "linear-gradient(155deg, #D5AC7D 0%, #BD8D5B 55%, #A67546 100%)"
            : "linear-gradient(155deg, #E5CAA9 0%, #D4AE82 55%, #C39767 100%)",
          backgroundImage:
            "radial-gradient(rgba(76, 44, 23, 0.08) 1px, transparent 1px), linear-gradient(155deg, #E5CAA9 0%, #D4AE82 55%, #C39767 100%)",
          backgroundSize: "14px 14px, 100% 100%",
        }}
      >
        {/* Etched corner cuneiform glyphs */}
        <CuneiformWedge className="pointer-events-none absolute top-3 right-3.5 w-8 h-8 text-[#4C2C17]/18" />
        <CuneiformWedge className="pointer-events-none absolute bottom-2.5 left-3.5 w-6 h-6 text-[#4C2C17]/12 rotate-180" />

        {/* Tablet Header Bar */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 mb-3.5">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#4C2C17]/15 px-3 py-1 text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#3B2112]">
            <Stamp size={13} className="text-[#4C2C17]" />
            <span>
              {language === "fil"
                ? "Basang Tabletang Luwad"
                : "Sumerian Wet Clay Tablet"}
            </span>
          </div>

          {hasSelection && (
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider bg-[#2A160B] text-[#E3B261]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E3B261]" />
                {language === "fil" ? "Naitatak" : "Sealed"}
              </span>

              {onClear && (
                <button
                  type="button"
                  onClick={handleSwapOut}
                  className="inline-flex items-center gap-1 rounded-full bg-[#F8EDE5]/90 hover:bg-white border border-[#4C2C17]/25 px-2.5 py-0.5 text-[11px] font-bold text-[#4C2C17] shadow-2xs transition cursor-pointer"
                >
                  <RotateCcw size={11} />
                  <span>{language === "fil" ? "Palitan" : "Swap"}</span>
                </button>
              )}
            </div>
          )}
        </div>

        {/* Carved Recessed Clay Impression Well (fixed min-height prevents layout shift) */}
        <div
          ref={slotRef}
          className={`relative rounded-2xl p-3 sm:p-4 min-h-[128px] flex items-center transition-all duration-300 ${
            isOverTablet || flyingShard?.direction === "to-tablet"
              ? "bg-[#6B4230]/25 ring-2 ring-[#E3B261]"
              : "bg-[#7D5434]/22"
          }`}
          style={{
            boxShadow:
              "inset 0 4px 12px rgba(42, 22, 11, 0.34), inset 0 -1px 0 rgba(255, 245, 232, 0.35)",
          }}
        >
          {/* Muddy Impact Ripple + Clay Droplet Burst on Stamp */}
          {mudPulseKey > 0 && hasSelection && (
            <div
              key={`mud-fx-${mudPulseKey}`}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-visible z-20"
            >
              <div className="ks-mud-ripple absolute inset-1 rounded-2xl border-[#5B3521]/65" />
              {MUD_DROPLETS.map((d, idx) => (
                <span
                  key={idx}
                  className="ks-mud-splat absolute rounded-[45%_55%_60%_40%]"
                  style={
                    {
                      left: d.left,
                      top: d.top,
                      width: `${d.size}px`,
                      height: `${Math.round(d.size * 0.78)}px`,
                      backgroundColor: d.color,
                      "--mx": d.mx,
                      "--my": d.my,
                    } as React.CSSProperties
                  }
                />
              ))}
            </div>
          )}

          {hasSelection ? (
            /* Embossed Pressed Clay Shard locked deep inside the wet clay */
            <div
              ref={stampedRef}
              key={`${questionId}-stamp-${selectedIndex}-${mudPulseKey}`}
              className="ks-clay-stamp relative z-10 w-full overflow-hidden rounded-xl px-4 py-4 text-[#FBF4EE] flex items-center justify-between gap-3 border border-[#E3B261]/40 ring-4 ring-[#6B4230]/35"
              style={{
                background:
                  "linear-gradient(135deg, #3A2010 0%, #5B3521 55%, #7B4B36 100%)",
                boxShadow:
                  "inset 0 3px 10px rgba(18, 8, 2, 0.55), 0 2px 0 rgba(255, 240, 220, 0.25)",
              }}
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#F0C878] to-[#D49B42] text-[#2A160B] font-mono text-sm font-bold inline-flex items-center justify-center shrink-0 shadow-sm">
                  {String.fromCharCode(65 + selectedIndex)}
                </span>
                <span className="text-sm sm:text-base font-bold leading-snug text-[#FBF4EE]">
                  {pick(choices[selectedIndex])}
                </span>
              </div>

              <span className="shrink-0 inline-flex items-center gap-1 rounded-full bg-[#E3B261]/20 border border-[#E3B261]/50 px-3 py-1 text-[11px] font-bold text-[#E3B261]">
                <CheckCircle2 size={13} />
                <span>{language === "fil" ? "Naitatak" : "Stamped"}</span>
              </span>
            </div>
          ) : (
            /* Recessed Empty Clay Socket */
            <div
              className={`w-full rounded-xl px-4 py-4 text-center border-2 border-dashed transition-all duration-200 ks-fade-in ${
                isOverTablet
                  ? "border-[#E3B261] bg-[#4C2C17]/20 text-[#2A160B] scale-[1.01]"
                  : "border-[#5B3521]/35 bg-[#F8EDE5]/28 text-[#3B2112]"
              }`}
            >
              <div
                className={`inline-flex items-center justify-center w-10 h-10 rounded-full mb-2 transition-transform duration-200 ${
                  isOverTablet
                    ? "bg-[#4C2C17] text-[#E3B261] scale-110"
                    : "bg-[#4C2C17]/15 text-[#4C2C17]"
                }`}
              >
                <Hand size={18} />
              </div>
              <p className="text-xs sm:text-sm font-bold">
                {isOverTablet
                  ? language === "fil"
                    ? "Bitawan upang itatak sa basang luwad!"
                    : "Release to press into the wet clay!"
                  : language === "fil"
                    ? "I-drag ang pirasong luwad dito upang itatak ang iyong sagot"
                    : "Drag a clay shard here to press into the wet clay"}
              </p>
              <p className="text-[11px] text-[#3B2112]/75 mt-0.5">
                {language === "fil"
                  ? "O pindutin ang alinmang piraso sa ibaba"
                  : "Or select any carved clay shard below"}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* 3D Carved Clay Shards Tray */}
      <div className="space-y-2.5">
        <p className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#8C5C47]">
          {language === "fil" ? "Mga Pirasong Luwad" : "Carved Clay Shards"}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {choices.map((choice, cIdx) => {
            const letter = String.fromCharCode(65 + cIdx);
            const isSelected = selectedIndex === cIdx;
            const isBeingDragged = activeDrag?.idx === cIdx;
            const isInFlight = flyingShard?.idx === cIdx;

            return (
              <button
                key={cIdx}
                ref={(el) => {
                  shardRefs.current[cIdx] = el;
                }}
                type="button"
                onPointerDown={(e) => handleShardPointerDown(e, cIdx)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    if (!flyingShard && !activeDrag && cIdx !== selectedIndex) {
                      launchFlight(cIdx, "to-tablet", () => {
                        onSelect(cIdx);
                        setMudPulseKey((k) => k + 1);
                      });
                    }
                  }
                }}
                className={`group relative overflow-hidden text-left rounded-2xl p-3.5 sm:p-4 border-2 transition-all duration-200 flex items-center gap-3 select-none touch-none ${
                  isBeingDragged || isInFlight
                    ? "border-dashed border-[#8C5C47]/40 bg-[#E8D7C3]/45 text-transparent shadow-inner"
                    : isSelected
                      ? "border-dashed border-[#8C5C47]/45 bg-[#EFE2D2]/55 text-[#4C2C17]/55 cursor-default"
                      : "border-[#B58963]/55 border-b-[4px] border-b-[#8C5C47] bg-gradient-to-b from-[#FBF3E8] to-[#F1DFC9] text-[#2A160B] hover:-translate-y-0.5 hover:border-[#8C5C47] hover:shadow-md hover:shadow-[#4C2C17]/15 active:translate-y-[2px] active:border-b-[2px] cursor-grab"
                }`}
              >
                <GripVertical
                  size={16}
                  className={`shrink-0 transition-colors ${
                    isBeingDragged || isInFlight
                      ? "opacity-0"
                      : isSelected
                        ? "text-[#8C5C47]/35"
                        : "text-[#8C5C47]/65 group-hover:text-[#4C2C17]"
                  }`}
                />

                <span
                  className={`w-8 h-8 rounded-xl font-mono text-xs font-bold inline-flex items-center justify-center shrink-0 transition-all ${
                    isBeingDragged || isInFlight
                      ? "opacity-0"
                      : isSelected
                        ? "bg-[#8C5C47]/15 text-[#8C5C47]"
                        : "bg-[#4C2C17] text-[#E3B261] shadow-inner group-hover:scale-105"
                  }`}
                >
                  {letter}
                </span>

                <span
                  className={`flex-1 min-w-0 text-sm sm:text-[15px] font-bold leading-snug ${
                    isBeingDragged || isInFlight ? "opacity-0" : ""
                  }`}
                >
                  {pick(choice)}
                </span>

                {isSelected && !isBeingDragged && !isInFlight ? (
                  <span className="shrink-0 rounded-full bg-[#8C5C47]/15 text-[#6B4230] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                    {language === "fil" ? "Nasa Tableta" : "In Clay"}
                  </span>
                ) : !isBeingDragged && !isInFlight ? (
                  <CuneiformWedge className="w-4 h-4 shrink-0 text-[#8C5C47]/35 group-hover:text-[#4C2C17]/75 transition-colors" />
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      {/* 100% Solid, Tactile 3D Dragged Clay Shard */}
      {activeDrag &&
        createPortal(
          <div
            aria-hidden="true"
            className="pointer-events-none fixed z-[85] rounded-2xl p-3.5 sm:p-4 border-2 border-[#8C5C47] border-b-[5px] border-b-[#5B3521] flex items-center gap-3 select-none"
            style={{
              left: activeDrag.left,
              top: activeDrag.top,
              width: activeDrag.width,
              height: activeDrag.height,
              background: activeDrag.overTablet
                ? "linear-gradient(135deg, #5B3521 0%, #8C5C47 100%)"
                : "linear-gradient(180deg, #FDF6EC 0%, #EEDAC0 100%)",
              color: activeDrag.overTablet ? "#FBF4EE" : "#2A160B",
              transform: `scale(1.03) rotate(${activeDrag.tiltDeg}deg)`,
              boxShadow:
                "0 22px 38px -10px rgba(42, 22, 11, 0.42), 0 8px 16px -6px rgba(42, 22, 11, 0.28)",
              transition: "transform 80ms ease-out, background 150ms ease-out, color 150ms ease-out",
            }}
          >
            <GripVertical
              size={16}
              className={activeDrag.overTablet ? "text-[#E3B261]" : "text-[#8C5C47]"}
            />
            <span
              className={`w-8 h-8 rounded-xl font-mono text-xs font-bold inline-flex items-center justify-center shrink-0 ${
                activeDrag.overTablet
                  ? "bg-[#E3B261] text-[#2A160B]"
                  : "bg-[#4C2C17] text-[#E3B261]"
              }`}
            >
              {String.fromCharCode(65 + activeDrag.idx)}
            </span>
            <span className="flex-1 min-w-0 text-sm sm:text-[15px] font-bold leading-snug truncate">
              {activeDrag.label}
            </span>
            <CuneiformWedge
              className={`w-4 h-4 shrink-0 ${
                activeDrag.overTablet ? "text-[#E3B261]/80" : "text-[#8C5C47]/55"
              }`}
            />
          </div>,
          document.body
        )}

      {/* Smooth Portal Flying Shard for Move-In / Move-Out Transitions */}
      {flyingShard &&
        createPortal(
          <div
            aria-hidden="true"
            className="pointer-events-none fixed z-[80] rounded-2xl px-4 py-3 flex items-center gap-3 shadow-2xl border-2 border-[#8C5C47] overflow-hidden"
            style={{
              left: flyingShard.active ? flyingShard.toRect.left : flyingShard.fromRect.left,
              top: flyingShard.active ? flyingShard.toRect.top : flyingShard.fromRect.top,
              width: flyingShard.active ? flyingShard.toRect.width : flyingShard.fromRect.width,
              height: flyingShard.active ? flyingShard.toRect.height : flyingShard.fromRect.height,
              background:
                flyingShard.direction === "to-tablet"
                  ? "linear-gradient(135deg, #5B3521 0%, #8C5C47 100%)"
                  : "linear-gradient(180deg, #FBF3E8 0%, #F1DFC9 100%)",
              color: flyingShard.direction === "to-tablet" ? "#FBF4EE" : "#2A160B",
              opacity: 1,
              transition:
                "left 250ms cubic-bezier(0.22, 1, 0.36, 1), top 250ms cubic-bezier(0.22, 1, 0.36, 1), width 250ms cubic-bezier(0.22, 1, 0.36, 1), height 250ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <span className="w-8 h-8 rounded-xl bg-[#E3B261] text-[#2A160B] font-mono text-xs font-bold inline-flex items-center justify-center shrink-0">
              {String.fromCharCode(65 + flyingShard.idx)}
            </span>
            <span className="flex-1 min-w-0 text-sm sm:text-[15px] font-bold leading-snug truncate">
              {flyingShard.label}
            </span>
          </div>,
          document.body
        )}
    </div>
  );
}

export default MesopotamiaClayTablet;
