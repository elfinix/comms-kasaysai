import { useMemo, useState } from "react";
import {
  CheckCircle2,
  Droplets,
  Grid2x2,
  RotateCw,
  Scale,
  Waves,
} from "lucide-react";
import { useLanguage } from "../../../../../context/LanguageContext";

interface DrainageMiniChallengeProps {
  sectorIndex: number;
  sectorName: string;
  onSolved: () => void;
}

type PuzzleKind = "pipe-bend" | "brick-align" | "weight-balance";

const WEIGHT_OPTIONS = [1, 2, 4, 8];

function pickRandomPuzzle(): {
  kind: PuzzleKind;
  pipeInit: number[];
  brickInit: number[];
  targetWeight: number;
} {
  const kinds: PuzzleKind[] = ["pipe-bend", "brick-align", "weight-balance"];
  const kind = kinds[Math.floor(Math.random() * kinds.length)];

  // 2x2 L-bend + straight pipe route: top-left (R+D = 0°), bottom-left (U+R = 0°), bottom-right (L+R = 0°/180°)
  const randomOff = (allowed: number[]) =>
    allowed[Math.floor(Math.random() * allowed.length)];
  const pipeInit = [
    randomOff([90, 180, 270]),
    randomOff([90, 180, 270]),
    randomOff([90, 270]),
  ];

  // 3 brick rows shifted off center (0 = centered, -1 = left, +1 = right)
  const offsets = [-1, 1];
  const brickInit = [
    offsets[Math.floor(Math.random() * offsets.length)],
    offsets[Math.floor(Math.random() * offsets.length)],
    offsets[Math.floor(Math.random() * offsets.length)],
  ];

  // Target weight solvable with subset of [1, 2, 4, 8] (avoid trivial single weights)
  const targets = [5, 6, 7, 9, 10, 11, 12, 13];
  const targetWeight = targets[Math.floor(Math.random() * targets.length)];

  return { kind, pipeInit, brickInit, targetWeight };
}

function DrainageMiniChallenge({
  sectorName,
  onSolved,
}: DrainageMiniChallengeProps) {
  const { language } = useLanguage();
  const config = useMemo(() => pickRandomPuzzle(), []);

  const [cleared, setCleared] = useState(false);

  // Puzzle 1: Pipe-bend conduit (2 elbows + 1 straight channel)
  const [pipeAngles, setPipeAngles] = useState<number[]>(config.pipeInit);

  // Puzzle 2: Brick grid alignment (3 rows, target = 0)
  const [brickShifts, setBrickShifts] = useState<number[]>(config.brickInit);

  // Puzzle 3: Standardized stone weights
  const [selectedWeights, setSelectedWeights] = useState<number[]>([]);

  const completeChallenge = () => {
    setCleared(true);
    window.setTimeout(() => {
      onSolved();
    }, 620);
  };

  // Handler 1: Rotate pipe tiles monotonically (+90° clockwise, no 270°→0° snap-back)
  const handleRotatePipe = (idx: number) => {
    if (cleared) return;
    const next = pipeAngles.map((deg, i) => (i === idx ? deg + 90 : deg));
    setPipeAngles(next);
    // Tile 0 (elbow L→D): solved at 0° mod 360, Tile 1 (elbow U→R): solved at 0° mod 360, Tile 2 (straight H): solved at 0° mod 180
    if (next[0] % 360 === 0 && next[1] % 360 === 0 && next[2] % 180 === 0) {
      completeChallenge();
    }
  };

  // Handler 2: Cycle brick row shift (-1 -> 0 -> 1 -> -1)
  const handleShiftBrick = (idx: number) => {
    if (cleared) return;
    const next = brickShifts.map((val, i) => {
      if (i !== idx) return val;
      if (val === -1) return 0;
      if (val === 0) return 1;
      return -1;
    });
    setBrickShifts(next);
    if (next.every((v) => v === 0)) {
      completeChallenge();
    }
  };

  // Handler 3: Toggle standardized Harappan stone weights
  const handleToggleWeight = (w: number) => {
    if (cleared) return;
    const next = selectedWeights.includes(w)
      ? selectedWeights.filter((x) => x !== w)
      : [...selectedWeights, w];
    setSelectedWeights(next);
    const total = next.reduce((acc, v) => acc + v, 0);
    if (total === config.targetWeight) {
      completeChallenge();
    }
  };

  if (config.kind === "brick-align") {
    return (
      <div className="space-y-5">
        <div className="space-y-1.5 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#4A8CB0]/15 text-[#1E4660] px-3 py-1 text-[11px] font-mono font-bold uppercase tracking-[0.14em]">
            <Grid2x2 size={13} />
            <span>
              {language === "fil"
                ? `Planadong Pader · ${sectorName}`
                : `Urban Grid Alignment · ${sectorName}`}
            </span>
          </span>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-[#142F42]">
            {language === "fil"
              ? "Ihanay ang mga Ladrilyo sa Gitna"
              : "Align the Baked-Brick Street Grid"}
          </h3>
          <p className="text-xs sm:text-sm text-[#1E4660]/75">
            {language === "fil"
              ? "Pindutin ang bawat hanay ng ladrilyo upang ihanay ang guhit sa gitna."
              : "Tap each brick row to slide its survey marker onto the center line."}
          </p>
        </div>

        <div
          className={`relative rounded-2xl p-5 border-2 transition-colors duration-300 space-y-3 ${
            cleared
              ? "bg-[#E6F7F2] border-[#1E7A56]/50"
              : "bg-[#142F42] border-[#4A8CB0]/40"
          }`}
        >
          {/* Center vertical target axis */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-y-3 left-1/2 -translate-x-1/2 w-0.5 border-l-2 border-dashed ${
              cleared ? "border-[#1E7A56]" : "border-[#E3B261]/65"
            }`}
          />

          {brickShifts.map((shift, idx) => {
            const aligned = shift === 0;
            const translatePx = shift * 44;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleShiftBrick(idx)}
                disabled={cleared}
                className="relative z-10 w-full py-1 flex items-center justify-center cursor-pointer"
              >
                <div
                  className={`w-40 sm:w-48 h-11 rounded-xl border-2 flex items-center justify-center gap-2 transition-all duration-250 shadow-md ${
                    cleared
                      ? "bg-[#1E7A56] border-[#34D399] text-white"
                      : aligned
                        ? "bg-[#016180] border-[#7CC7DF] text-white"
                        : "bg-[#B58963] border-[#DFBA92] text-[#2A160B] hover:border-[#E3B261]"
                  }`}
                  style={{ transform: `translateX(${translatePx}px)` }}
                >
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${
                      aligned ? "bg-[#E3B261]" : "bg-[#2A160B]/40"
                    }`}
                  />
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider">
                    {language === "fil" ? `Hanay 0${idx + 1}` : `Row 0${idx + 1}`}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {cleared && (
          <div className="flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-[#1E7A56] ks-fade-in">
            <CheckCircle2 size={16} />
            <span>
              {language === "fil"
                ? "Nahanay ang grid! Binubuksan ang tanong..."
                : "City grid aligned! Opening sector question..."}
            </span>
          </div>
        )}
      </div>
    );
  }

  if (config.kind === "weight-balance") {
    const currentSum = selectedWeights.reduce((a, b) => a + b, 0);
    return (
      <div className="space-y-5">
        <div className="space-y-1.5 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#4A8CB0]/15 text-[#1E4660] px-3 py-1 text-[11px] font-mono font-bold uppercase tracking-[0.14em]">
            <Scale size={13} />
            <span>
              {language === "fil"
                ? `Timbangan ng Harappa · ${sectorName}`
                : `Harappan Trade Scale · ${sectorName}`}
            </span>
          </span>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-[#142F42]">
            {language === "fil"
              ? `Balansehin ang Timbangan sa ${config.targetWeight} Yunit`
              : `Balance the Stone Scale to ${config.targetWeight} Units`}
          </h3>
          <p className="text-xs sm:text-sm text-[#1E4660]/75">
            {language === "fil"
              ? "Piliin ang tamang kombinasyon ng mga batong panimbang ng Indus."
              : "Tap the standardized Indus stone weights to match the target weight."}
          </p>
        </div>

        <div
          className={`rounded-2xl p-5 border-2 transition-colors duration-300 space-y-4 ${
            cleared
              ? "bg-[#E6F7F2] border-[#1E7A56]/50"
              : "bg-[#142F42] border-[#4A8CB0]/40"
          }`}
        >
          {/* Scale Readout */}
          <div className="flex items-center justify-center gap-4">
            <div className="rounded-xl bg-white/10 border border-white/15 px-4 py-2 text-center">
              <span
                className={`block font-mono text-[10px] uppercase ${
                  cleared ? "text-[#1E7A56]" : "text-[#9BD1EC]"
                }`}
              >
                {language === "fil" ? "Kasalukuyan" : "Current"}
              </span>
              <span
                className={`font-display text-2xl font-bold ${
                  cleared
                    ? "text-[#1E7A56]"
                    : currentSum > config.targetWeight
                      ? "text-[#F6D78F]"
                      : "text-white"
                }`}
              >
                {currentSum}
              </span>
            </div>

            <span className="font-mono text-sm font-bold text-[#E3B261]">/</span>

            <div className="rounded-xl bg-[#E3B261]/20 border border-[#E3B261]/45 px-4 py-2 text-center">
              <span
                className={`block font-mono text-[10px] uppercase ${
                  cleared ? "text-[#1E7A56]" : "text-[#E3B261]"
                }`}
              >
                {language === "fil" ? "Target" : "Target"}
              </span>
              <span
                className={`font-display text-2xl font-bold ${
                  cleared ? "text-[#1E7A56]" : "text-[#FEF08A]"
                }`}
              >
                {config.targetWeight}
              </span>
            </div>
          </div>

          {/* 4 Cubic Stone Weights */}
          <div className="grid grid-cols-4 gap-2.5">
            {WEIGHT_OPTIONS.map((w) => {
              const active = selectedWeights.includes(w);
              return (
                <button
                  key={w}
                  type="button"
                  onClick={() => handleToggleWeight(w)}
                  disabled={cleared}
                  className={`rounded-2xl py-3 border-2 font-mono font-bold text-base transition-all cursor-pointer ${
                    active
                      ? "bg-[#E3B261] border-[#FEF08A] text-[#2A160B] scale-105 shadow-md"
                      : "bg-[#223B4E] border-[#4A8CB0]/40 text-[#F0F8FC] hover:border-[#E3B261]"
                  }`}
                >
                  +{w}
                </button>
              );
            })}
          </div>
        </div>

        {cleared && (
          <div className="flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-[#1E7A56] ks-fade-in">
            <CheckCircle2 size={16} />
            <span>
              {language === "fil"
                ? "Balanse ang timbangan! Binubuksan ang tanong..."
                : "Scale balanced! Opening sector question..."}
            </span>
          </div>
        )}
      </div>
    );
  }

  // Default / Puzzle 1: Stepped Elbow + Straight Conduit Routing
  return (
    <div className="space-y-5">
      <div className="space-y-1.5 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#4A8CB0]/15 text-[#1E4660] px-3 py-1 text-[11px] font-mono font-bold uppercase tracking-[0.14em]">
          <Waves size={13} />
          <span>
            {language === "fil"
              ? `Hamon sa Paagusan · ${sectorName}`
              : `Drainage Routing · ${sectorName}`}
          </span>
        </span>
        <h3 className="font-display text-xl sm:text-2xl font-bold text-[#142F42]">
          {language === "fil"
            ? "Ikonekta ang Daluyan ng Tubig"
            : "Connect the Stepped Drainage Conduit"}
        </h3>
        <p className="text-xs sm:text-sm text-[#1E4660]/75">
          {language === "fil"
            ? "Ikutin ang bawat bloke ng kanal nang 90° hanggang umabot ang tubig mula Ilog patungong Balon."
            : "Rotate each conduit block 90° so water flows from the Indus intake down and across to the well."}
        </p>
      </div>

      <div
        className={`rounded-2xl p-4 sm:p-5 border-2 transition-all duration-300 ${
          cleared
            ? "bg-[#E6F7F2] border-[#1E7A56]/50"
            : "bg-[#142F42] border-[#4A8CB0]/40"
        }`}
      >
        {/* 2-Row Stepped Conduit Layout:
            Row 1: [Indus →] [Tile 0: Elbow Left-to-Down]
            Row 2:           [Tile 1: Elbow Up-to-Right] [Tile 2: Straight H] [→ Well] */}
        <div className="flex flex-col items-center gap-2.5">
          <div className="flex items-center gap-2.5">
            <div className="flex flex-col items-center gap-1 w-14">
              <div className="w-10 h-10 rounded-xl bg-[#016180] text-[#7CC7DF] flex items-center justify-center shadow-md">
                <Droplets size={18} />
              </div>
              <span
                className={`font-mono text-[9px] font-bold uppercase ${
                  cleared ? "text-[#1E7A56]" : "text-[#7CC7DF]"
                }`}
              >
                {language === "fil" ? "Ilog" : "Indus"}
              </span>
            </div>

            {/* Tile 0: Elbow (Left → Down at 0° mod 360) */}
            <button
              type="button"
              onClick={() => handleRotatePipe(0)}
              disabled={cleared}
              aria-label="Rotate elbow tile 1"
              className={`group relative w-18 h-18 rounded-2xl border-2 flex items-center justify-center transition-all cursor-pointer ${
                cleared
                  ? "bg-[#1E7A56]/15 border-[#1E7A56]"
                  : pipeAngles[0] % 360 === 0
                    ? "bg-[#1E4660] border-[#7CC7DF]"
                    : "bg-[#243B4D] border-[#8C5C47]/65 hover:border-[#E3B261]"
              }`}
            >
              <svg
                viewBox="0 0 64 64"
                className="w-full h-full transition-transform duration-250"
                style={{ transform: `rotate(${pipeAngles[0]}deg)` }}
              >
                <path
                  d="M0 32 H32 V64"
                  fill="none"
                  stroke={
                    cleared ? "#10B981" : pipeAngles[0] % 360 === 0 ? "#38BDF8" : "#B58963"
                  }
                  strokeWidth="14"
                  strokeLinejoin="round"
                />
              </svg>
              {!cleared && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-black/35 text-white/80 flex items-center justify-center">
                  <RotateCw size={9} />
                </span>
              )}
            </button>

            <div className="w-18 h-18" aria-hidden="true" />
            <div className="w-14" aria-hidden="true" />
          </div>

          <div className="flex items-center gap-2.5">
            <div className="w-14" aria-hidden="true" />

            {/* Tile 1: Elbow (Up → Right at 0° mod 360) */}
            <button
              type="button"
              onClick={() => handleRotatePipe(1)}
              disabled={cleared}
              aria-label="Rotate elbow tile 2"
              className={`group relative w-18 h-18 rounded-2xl border-2 flex items-center justify-center transition-all cursor-pointer ${
                cleared
                  ? "bg-[#1E7A56]/15 border-[#1E7A56]"
                  : pipeAngles[1] % 360 === 0
                    ? "bg-[#1E4660] border-[#7CC7DF]"
                    : "bg-[#243B4D] border-[#8C5C47]/65 hover:border-[#E3B261]"
              }`}
            >
              <svg
                viewBox="0 0 64 64"
                className="w-full h-full transition-transform duration-250"
                style={{ transform: `rotate(${pipeAngles[1]}deg)` }}
              >
                <path
                  d="M32 0 V32 H64"
                  fill="none"
                  stroke={
                    cleared ? "#10B981" : pipeAngles[1] % 360 === 0 ? "#38BDF8" : "#B58963"
                  }
                  strokeWidth="14"
                  strokeLinejoin="round"
                />
              </svg>
              {!cleared && (
                <span className="absolute bottom-1 left-1 w-4 h-4 rounded-full bg-black/35 text-white/80 flex items-center justify-center">
                  <RotateCw size={9} />
                </span>
              )}
            </button>

            {/* Tile 2: Straight Horizontal at 0° / 180° */}
            <button
              type="button"
              onClick={() => handleRotatePipe(2)}
              disabled={cleared}
              aria-label="Rotate straight conduit tile"
              className={`group relative w-18 h-18 rounded-2xl border-2 flex items-center justify-center transition-all cursor-pointer ${
                cleared
                  ? "bg-[#1E7A56]/15 border-[#1E7A56]"
                  : pipeAngles[2] % 180 === 0
                    ? "bg-[#1E4660] border-[#7CC7DF]"
                    : "bg-[#243B4D] border-[#8C5C47]/65 hover:border-[#E3B261]"
              }`}
            >
              <svg
                viewBox="0 0 64 64"
                className="w-full h-full transition-transform duration-250"
                style={{ transform: `rotate(${pipeAngles[2]}deg)` }}
              >
                <path
                  d="M0 32 H64"
                  fill="none"
                  stroke={
                    cleared ? "#10B981" : pipeAngles[2] % 180 === 0 ? "#38BDF8" : "#B58963"
                  }
                  strokeWidth="14"
                />
              </svg>
              {!cleared && (
                <span className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-black/35 text-white/80 flex items-center justify-center">
                  <RotateCw size={9} />
                </span>
              )}
            </button>

            <div className="flex flex-col items-center gap-1 w-14">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-md transition-colors duration-300 ${
                  cleared
                    ? "bg-[#1E7A56] text-white"
                    : "bg-white/10 text-[#CBEBF7]/60 border border-white/15"
                }`}
              >
                {cleared ? <CheckCircle2 size={18} /> : <Waves size={18} />}
              </div>
              <span
                className={`font-mono text-[9px] font-bold uppercase ${
                  cleared ? "text-[#1E7A56]" : "text-[#CBEBF7]/70"
                }`}
              >
                {language === "fil" ? "Balon" : "Well"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {cleared && (
        <div className="flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-[#1E7A56] ks-fade-in">
          <CheckCircle2 size={16} />
          <span>
            {language === "fil"
              ? "Nahanay ang kanal! Binubuksan ang tanong..."
              : "Conduit connected! Opening sector question..."}
          </span>
        </div>
      )}
    </div>
  );
}

export default DrainageMiniChallenge;
