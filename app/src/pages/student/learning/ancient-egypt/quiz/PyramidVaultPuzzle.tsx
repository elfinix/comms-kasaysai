import { useMemo, useState } from "react";
import { CheckCircle2, KeyRound, RotateCw, Sparkles, Sun } from "lucide-react";
import { useLanguage } from "../../../../../context/LanguageContext";

interface PyramidVaultPuzzleProps {
  tierLabel: string;
  onUnlocked: () => void;
}

type EgyptPuzzleKind = "hieroglyph-pairs" | "rosetta-sequence" | "solar-dials";

const GLYPH_NAMES = [
  { en: "Ankh", fil: "Ankh" },
  { en: "Solar Disk", fil: "Araw" },
  { en: "Pyramid", fil: "Piramide" },
  { en: "Eye of Horus", fil: "Mata ni Horus" },
];

function EgyptianGlyph({ id, className = "w-6 h-6" }: { id: number; className?: string }) {
  if (id === 0) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" className={className} aria-hidden="true">
        <ellipse cx="12" cy="7" rx="3.5" ry="4.5" />
        <line x1="12" y1="11.5" x2="12" y2="22" />
        <line x1="7" y1="14.5" x2="17" y2="14.5" />
      </svg>
    );
  }
  if (id === 1) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M2 12 C5 9 7 9 8 12 M22 12 C19 9 17 9 16 12" />
        <path d="M4 15 C6 13.5 7.5 13.5 8.5 14.5 M20 15 C18 13.5 16.5 13.5 15.5 14.5" />
      </svg>
    );
  }
  if (id === 2) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" className={className} aria-hidden="true">
        <polygon points="12,4 3,20 21,20" />
        <line x1="12" y1="4" x2="15" y2="20" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" className={className} aria-hidden="true">
      <path d="M2 12 C5.5 7 18.5 7 22 12 C18.5 16.5 5.5 16.5 2 12 Z" />
      <circle cx="12" cy="12" r="2.5" fill="currentColor" />
      <path d="M12 16 V21 M15 15.5 L18 20" />
    </svg>
  );
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function createPuzzleConfig() {
  const kinds: EgyptPuzzleKind[] = [
    "hieroglyph-pairs",
    "rosetta-sequence",
    "solar-dials",
  ];
  const kind = kinds[Math.floor(Math.random() * kinds.length)];

  // 6 tiles (3 pairs of glyphs 0, 1, 3)
  const pairDeck = shuffle([0, 0, 1, 1, 3, 3]);

  // 3-glyph unique sequence from [0, 1, 2, 3]
  const sequenceTarget = shuffle([0, 1, 2, 3]).slice(0, 3);
  const sequenceButtons = shuffle([0, 1, 2, 3]);

  // 3 solar dials starting off-north (90, 180, or 270)
  const off = [90, 180, 270];
  const dialInit = [
    off[Math.floor(Math.random() * off.length)],
    off[Math.floor(Math.random() * off.length)],
    off[Math.floor(Math.random() * off.length)],
  ];

  return { kind, pairDeck, sequenceTarget, sequenceButtons, dialInit };
}

function PyramidVaultPuzzle({ tierLabel, onUnlocked }: PyramidVaultPuzzleProps) {
  const { language } = useLanguage();
  const config = useMemo(() => createPuzzleConfig(), []);

  const [solved, setSolved] = useState(false);

  // Puzzle 1: Hieroglyph Pair-Match
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [busyFlip, setBusyFlip] = useState(false);

  // Puzzle 2: Rosetta Sequence
  const [seqProgress, setSeqProgress] = useState<number[]>([]);
  const [seqError, setSeqError] = useState(false);

  // Puzzle 3: Solar Dials (monotonic +90° clockwise)
  const [dialAngles, setDialAngles] = useState<number[]>(config.dialInit);

  const finishPuzzle = () => {
    setSolved(true);
    window.setTimeout(() => {
      onUnlocked();
    }, 580);
  };

  // Handler 1: Flip sandstone pair tile
  const handleFlipTile = (idx: number) => {
    if (solved || busyFlip || flipped.includes(idx) || matched.includes(idx)) return;
    const nextFlipped = [...flipped, idx];
    setFlipped(nextFlipped);

    if (nextFlipped.length === 2) {
      const [a, b] = nextFlipped;
      if (config.pairDeck[a] === config.pairDeck[b]) {
        const nextMatched = [...matched, a, b];
        setMatched(nextMatched);
        setFlipped([]);
        if (nextMatched.length === config.pairDeck.length) {
          finishPuzzle();
        }
      } else {
        setBusyFlip(true);
        window.setTimeout(() => {
          setFlipped([]);
          setBusyFlip(false);
        }, 560);
      }
    }
  };

  // Handler 2: Tap Rosetta glyph in order
  const handleSequenceTap = (glyphId: number) => {
    if (solved) return;
    const expected = config.sequenceTarget[seqProgress.length];
    if (glyphId === expected) {
      const next = [...seqProgress, glyphId];
      setSeqProgress(next);
      setSeqError(false);
      if (next.length === config.sequenceTarget.length) {
        finishPuzzle();
      }
    } else {
      setSeqError(true);
      setSeqProgress([]);
      window.setTimeout(() => setSeqError(false), 450);
    }
  };

  // Handler 3: Rotate Solar Dial monotonically (+90°)
  const handleRotateDial = (idx: number) => {
    if (solved) return;
    const next = dialAngles.map((deg, i) => (i === idx ? deg + 90 : deg));
    setDialAngles(next);
    if (next.every((deg) => deg % 360 === 0)) {
      finishPuzzle();
    }
  };

  return (
    <div className="rounded-2xl bg-[#2E1C0E] border border-[#E3B261]/35 p-5 sm:p-7 space-y-5 text-[#FBF4EE] shadow-xl ks-fade-in">
      {/* Header */}
      <div className="text-center space-y-1.5">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E3B261]/20 border border-[#E3B261]/40 px-3 py-1 text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#FEF08A]">
          <KeyRound size={12} />
          <span>
            {language === "fil"
              ? `Selyo ng Silid · Antas ${tierLabel}`
              : `Chamber Seal · Tier ${tierLabel}`}
          </span>
        </span>

        <h3 className="font-display text-xl sm:text-2xl font-bold text-[#FBF4EE]">
          {config.kind === "hieroglyph-pairs"
            ? language === "fil"
              ? "Itugma ang 3 Pares ng Hieroglyphics"
              : "Match the 3 Sacred Hieroglyph Pairs"
            : config.kind === "rosetta-sequence"
              ? language === "fil"
                ? "I-tap ang Tamang Pagkakasunod ng Simbolo"
                : "Tap the Inscribed Rosetta Glyph Sequence"
              : language === "fil"
                ? "Itutok Lahat ng Araw Pataas sa Tuktok"
                : "Align All Solar Dials Toward the Apex"}
        </h3>

        <p className="text-xs sm:text-sm text-[#F3DEC5]/75">
          {config.kind === "hieroglyph-pairs"
            ? language === "fil"
              ? "Buksan ang mga batong tile upang mahanap ang magkaparehong sagisag ng Ehipto."
              : "Flip the carved sandstone tiles to pair each ancient Egyptian emblem."
            : config.kind === "rosetta-sequence"
              ? language === "fil"
                ? "Sundan ang 3 simbolo sa itaas mula kaliwa pakanan."
                : "Select the 3 sacred symbols below in the exact left-to-right order shown."
              : language === "fil"
                ? "Pindutin ang bawat gintong dial upang itutok ang sinag pataas (Hilaga)."
                : "Click each golden dial to rotate its sun pointer straight upward."}
        </p>
      </div>

      {/* Puzzle 1: Hieroglyph Pair-Match */}
      {config.kind === "hieroglyph-pairs" && (
        <div className="grid grid-cols-3 gap-3 max-w-sm mx-auto">
          {config.pairDeck.map((glyphId, idx) => {
            const isRevealed = flipped.includes(idx) || matched.includes(idx);
            const isMatched = matched.includes(idx);
            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleFlipTile(idx)}
                className={`h-22 sm:h-24 rounded-2xl border-2 flex flex-col items-center justify-center gap-1 transition-all duration-200 cursor-pointer ${
                  isMatched
                    ? "bg-gradient-to-b from-[#FEF08A] to-[#D49B42] border-white text-[#2A160B] scale-[1.03] shadow-md"
                    : isRevealed
                      ? "bg-[#5B3A18] border-[#E3B261] text-[#FEF08A]"
                      : "bg-[#22140A] border-[#B8823A]/45 text-[#E3B261]/55 hover:border-[#E3B261] hover:bg-[#3A2413]"
                }`}
              >
                {isRevealed ? (
                  <>
                    <EgyptianGlyph id={glyphId} className="w-7 h-7" />
                    <span className="text-[10px] font-bold">
                      {language === "fil"
                        ? GLYPH_NAMES[glyphId].fil
                        : GLYPH_NAMES[glyphId].en}
                    </span>
                  </>
                ) : (
                  <Sparkles size={18} />
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Puzzle 2: Rosetta Sequence */}
      {config.kind === "rosetta-sequence" && (
        <div className="space-y-4 max-w-md mx-auto">
          {/* Target Etched Sequence */}
          <div
            className={`rounded-2xl p-3.5 border flex items-center justify-center gap-3 transition-colors ${
              seqError
                ? "bg-[#991B1B]/25 border-[#EF4444]/60"
                : "bg-black/35 border-[#E3B261]/35"
            }`}
          >
            {config.sequenceTarget.map((gId, idx) => {
              const done = idx < seqProgress.length;
              return (
                <div
                  key={idx}
                  className={`w-14 h-14 rounded-xl border-2 flex items-center justify-center transition-all ${
                    done
                      ? "bg-[#E3B261] border-[#FEF08A] text-[#2A160B] scale-105"
                      : "bg-[#3A2413] border-[#B8823A]/50 text-[#E3B261]"
                  }`}
                >
                  <EgyptianGlyph id={gId} className="w-6 h-6" />
                </div>
              );
            })}
          </div>

          {/* 4 Selectable Royal Seal Buttons */}
          <div className="grid grid-cols-4 gap-2.5">
            {config.sequenceButtons.map((gId) => {
              const alreadyPicked = seqProgress.includes(gId);
              return (
                <button
                  key={gId}
                  type="button"
                  onClick={() => handleSequenceTap(gId)}
                  disabled={solved}
                  className={`rounded-2xl py-3.5 border-2 flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    alreadyPicked
                      ? "bg-[#1E7A56]/35 border-[#34D399] text-[#E7F5EE]"
                      : "bg-[#3A2413] border-[#B8823A]/45 text-[#FEF08A] hover:border-[#FEF08A] hover:bg-[#5B3A18]"
                  }`}
                >
                  <EgyptianGlyph id={gId} className="w-6 h-6" />
                  <span className="text-[10px] font-bold">
                    {language === "fil" ? GLYPH_NAMES[gId].fil : GLYPH_NAMES[gId].en}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Puzzle 3: Solar Dials (Align Upward) */}
      {config.kind === "solar-dials" && (
        <div className="flex items-center justify-center gap-4 sm:gap-5 py-2">
          {dialAngles.map((deg, idx) => {
            const aligned = deg % 360 === 0;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleRotateDial(idx)}
                disabled={solved}
                aria-label={`Rotate solar dial ${idx + 1}`}
                className={`group relative w-22 h-22 sm:w-24 sm:h-24 rounded-full border-2 flex items-center justify-center transition-all cursor-pointer ${
                  solved
                    ? "bg-[#1E7A56]/30 border-[#34D399] shadow-lg"
                    : aligned
                      ? "bg-[#5B3A18] border-[#FEF08A] shadow-md shadow-[#FDE047]/20"
                      : "bg-[#22140A] border-[#B8823A]/55 hover:border-[#E3B261]"
                }`}
              >
                {/* Top target notch */}
                <span
                  aria-hidden="true"
                  className={`absolute -top-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full ${
                    aligned ? "bg-[#FEF08A]" : "bg-[#E3B261]/45"
                  }`}
                />
                {/* Rotating Sun Pointer */}
                <div
                  className="w-full h-full flex flex-col items-center justify-start pt-3 transition-transform duration-250 ease-out"
                  style={{ transform: `rotate(${deg}deg)` }}
                >
                  <div
                    className={`w-2 h-7 rounded-full ${
                      solved
                        ? "bg-[#34D399]"
                        : aligned
                          ? "bg-[#FEF08A]"
                          : "bg-[#B8823A]"
                    }`}
                  />
                  <Sun
                    size={18}
                    className={
                      solved
                        ? "text-[#34D399]"
                        : aligned
                          ? "text-[#FEF08A]"
                          : "text-[#E3B261]/70"
                    }
                  />
                </div>
                {!solved && (
                  <span className="absolute bottom-1.5 right-1.5 w-4 h-4 rounded-full bg-black/45 text-[#E3B261] flex items-center justify-center">
                    <RotateCw size={9} />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}

      {solved && (
        <div className="flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-[#FEF08A] ks-fade-in">
          <CheckCircle2 size={16} className="text-[#34D399]" />
          <span>
            {language === "fil"
              ? "Nabuksan ang selyo ng silid! Ipinapakita ang tanong..."
              : "Chamber seal broken! Revealing the inscription..."}
          </span>
        </div>
      )}
    </div>
  );
}

export default PyramidVaultPuzzle;
