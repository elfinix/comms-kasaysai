import { useEffect, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";

export type IntroEasterEggId =
  | "language"
  | "customs"
  | "beliefs"
  | "arts"
  | "leadership"
  | "fresh-water"
  | "fertile-soil"
  | "routes-growth";

interface IntroEasterEggOverlayProps {
  activeEgg: IntroEasterEggId | null;
}

const LANGUAGE_GLYPHS = [
  { char: "𒀀", x: "22%", y: "76%", delay: "0s", dur: "3.2s", rot: "-8deg", size: "2.2rem" },
  { char: "civitas", x: "32%", y: "84%", delay: "0.35s", dur: "3.5s", rot: "-4deg", size: "1.15rem" },
  { char: "☥", x: "44%", y: "78%", delay: "0.18s", dur: "3.0s", rot: "7deg", size: "2.05rem" },
  { char: "文", x: "58%", y: "84%", delay: "0.55s", dur: "3.4s", rot: "-6deg", size: "2.25rem" },
  { char: "𒂗", x: "72%", y: "78%", delay: "0.25s", dur: "3.1s", rot: "10deg", size: "2.1rem" },
  { char: "ΑΩ", x: "86%", y: "80%", delay: "0.48s", dur: "3.3s", rot: "-8deg", size: "1.6rem" },
  { char: "史", x: "28%", y: "48%", delay: "0.7s", dur: "3.6s", rot: "6deg", size: "1.9rem" },
  { char: "𒈗", x: "80%", y: "45%", delay: "0.12s", dur: "3.2s", rot: "-10deg", size: "2rem" },
];

const CUSTOMS_LANTERNS = [
  { x: "20%", y: "86%", delay: "0s", dur: "3.1s", dx: "12px", r: 16 },
  { x: "32%", y: "90%", delay: "0.4s", dur: "2.8s", dx: "-14px", r: 12 },
  { x: "46%", y: "88%", delay: "0.15s", dur: "3.3s", dx: "10px", r: 18 },
  { x: "62%", y: "92%", delay: "0.55s", dur: "2.9s", dx: "-10px", r: 14 },
  { x: "76%", y: "87%", delay: "0.25s", dur: "3.2s", dx: "16px", r: 17 },
  { x: "89%", y: "90%", delay: "0.5s", dur: "2.7s", dx: "-12px", r: 13 },
];

const BELIEFS_STARS = [
  { x: "24%", y: "14%", delay: "0s", dur: "2.2s", size: 22 },
  { x: "36%", y: "9%", delay: "0.35s", dur: "2.5s", size: 28 },
  { x: "49%", y: "17%", delay: "0.15s", dur: "2.0s", size: 20 },
  { x: "60%", y: "8%", delay: "0.5s", dur: "2.4s", size: 32 },
  { x: "73%", y: "16%", delay: "0.1s", dur: "2.3s", size: 24 },
  { x: "85%", y: "11%", delay: "0.45s", dur: "2.6s", size: 26 },
  { x: "92%", y: "23%", delay: "0.25s", dur: "2.1s", size: 18 },
  { x: "30%", y: "30%", delay: "0.6s", dur: "2.4s", size: 18 },
  { x: "78%", y: "29%", delay: "0.2s", dur: "2.2s", size: 20 },
];

const WATER_DROPLETS = [
  { x: "22%", y: "72%", delay: "0s", dur: "2.2s", dx: "36px" },
  { x: "35%", y: "66%", delay: "0.3s", dur: "2.5s", dx: "44px" },
  { x: "50%", y: "75%", delay: "0.15s", dur: "2.3s", dx: "40px" },
  { x: "66%", y: "68%", delay: "0.45s", dur: "2.4s", dx: "38px" },
  { x: "81%", y: "73%", delay: "0.2s", dur: "2.1s", dx: "42px" },
];

const SOIL_SPROUTS = [
  { x: "20%", scale: 1.05, delay: "0ms" },
  { x: "32%", scale: 0.88, delay: "90ms" },
  { x: "45%", scale: 1.15, delay: "160ms" },
  { x: "58%", scale: 0.96, delay: "60ms" },
  { x: "71%", scale: 1.1, delay: "140ms" },
  { x: "83%", scale: 0.92, delay: "200ms" },
  { x: "93%", scale: 1.0, delay: "110ms" },
];

function IntroEasterEggOverlay({ activeEgg }: IntroEasterEggOverlayProps) {
  const [shownEgg, setShownEgg] = useState<IntroEasterEggId | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (activeEgg) {
      setVisible(false);
      setShownEgg(activeEgg);
      let raf2 = 0;
      const raf1 = window.requestAnimationFrame(() => {
        raf2 = window.requestAnimationFrame(() => setVisible(true));
      });
      return () => {
        window.cancelAnimationFrame(raf1);
        window.cancelAnimationFrame(raf2);
      };
    }

    setVisible(false);
    const timer = window.setTimeout(() => {
      setShownEgg(null);
    }, 520);
    return () => window.clearTimeout(timer);
  }, [activeEgg]);

  if (typeof document === "undefined" || !shownEgg) return null;

  return createPortal(
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-20 pointer-events-none overflow-hidden transition-opacity duration-500 ease-out ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* 1. LANGUAGE: Drifting ancient scripts & ink glyphs */}
      {shownEgg === "language" && (
        <div key="language" className="absolute inset-0">
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 55% 75%, rgba(140,92,71,0.12) 0%, transparent 65%)",
            }}
          />
          {LANGUAGE_GLYPHS.map((g, idx) => (
            <span
              key={idx}
              className="ks-egg-float-up absolute font-display font-bold select-none"
              style={
                {
                  left: g.x,
                  top: g.y,
                  fontSize: g.size,
                  color: idx % 2 === 0 ? "#4C2C17" : "#016180",
                  animationDelay: g.delay,
                  "--egg-dur": g.dur,
                  "--egg-rot": g.rot,
                  "--egg-op": 0.36,
                } as CSSProperties
              }
            >
              {g.char}
            </span>
          ))}
        </div>
      )}

      {/* 2. CUSTOMS: Warm rising festival lanterns */}
      {shownEgg === "customs" && (
        <div key="customs" className="absolute inset-0">
          <div
            className="absolute inset-x-0 bottom-0 h-56"
            style={{
              background:
                "linear-gradient(to top, rgba(227,178,97,0.24) 0%, rgba(140,92,71,0.06) 55%, transparent 100%)",
            }}
          />
          {CUSTOMS_LANTERNS.map((l, idx) => (
            <div
              key={idx}
              className="ks-egg-float-up absolute rounded-full"
              style={
                {
                  left: l.x,
                  top: l.y,
                  width: l.r * 2,
                  height: l.r * 2.35,
                  background:
                    "radial-gradient(circle at 50% 45%, rgba(254,240,138,0.88) 0%, rgba(227,178,97,0.58) 55%, rgba(184,107,25,0.16) 100%)",
                  boxShadow: "0 0 22px rgba(227,178,97,0.52)",
                  animationDelay: l.delay,
                  "--egg-dur": l.dur,
                  "--egg-dx": l.dx,
                  "--egg-op": 0.74,
                } as CSSProperties
              }
            />
          ))}
        </div>
      )}

      {/* 3. BELIEFS: Sacred dusk celestial dome, golden sunbeams & bold constellation */}
      {shownEgg === "beliefs" && (
        <div
          key="beliefs"
          className={`absolute inset-0 transition-transform duration-500 ease-out ${
            visible ? "translate-y-0" : "-translate-y-6"
          }`}
        >
          {/* Deep celestial dusk veil at top for crisp starlight contrast */}
          <div
            className="absolute inset-x-0 top-0 h-[55vh]"
            style={{
              background:
                "linear-gradient(to bottom, rgba(16, 44, 62, 0.36) 0%, rgba(1, 97, 128, 0.2) 42%, rgba(227, 178, 97, 0.08) 72%, transparent 100%)",
            }}
          />
          {/* Radiant temple sunbeams fanning downward from upper sky (softly masked to avoid hard edge) */}
          <div
            className="ks-egg-ray-pulse absolute inset-x-0 top-0 h-[68vh]"
            style={{
              background:
                "conic-gradient(from 140deg at 58% -8%, transparent 0deg, rgba(227,178,97,0.28) 12deg, transparent 26deg, rgba(254,240,138,0.22) 40deg, transparent 54deg, rgba(227,178,97,0.28) 68deg, transparent 82deg)",
              maskImage:
                "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 38%, rgba(0,0,0,0) 100%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 38%, rgba(0,0,0,0) 100%)",
            }}
          />
          {/* Bold golden constellation arc */}
          <svg
            viewBox="0 0 1200 360"
            preserveAspectRatio="none"
            className="absolute inset-x-0 top-0 w-full h-[38vh] opacity-80"
          >
            <path
              d="M288 56 L432 34 L588 66 L720 30 L876 60 L1020 40 L1104 86"
              fill="none"
              stroke="#E3B261"
              strokeWidth="2.2"
              strokeDasharray="8 6"
            />
            <path
              d="M360 112 L432 34 M588 66 L936 106"
              fill="none"
              stroke="#FEF08A"
              strokeWidth="1.5"
              strokeDasharray="5 6"
              opacity="0.7"
            />
          </svg>
          {BELIEFS_STARS.map((s, idx) => (
            <svg
              key={idx}
              viewBox="0 0 24 24"
              className="ks-egg-twinkle absolute text-[#FEF08A] drop-shadow-[0_0_12px_rgba(227,178,97,0.95)]"
              style={
                {
                  left: s.x,
                  top: s.y,
                  width: s.size,
                  height: s.size,
                  animationDelay: s.delay,
                  "--egg-dur": s.dur,
                } as CSSProperties
              }
            >
              <path
                fill="currentColor"
                d="M12 1.5 L14.5 9.5 L22.5 12 L14.5 14.5 L12 22.5 L9.5 14.5 L1.5 12 L9.5 9.5 Z"
              />
            </svg>
          ))}
        </div>
      )}

      {/* 4. ARTS: Smoothly painted terracotta, teal & ochre watercolor ribbons */}
      {shownEgg === "arts" && (
        <div key="arts" className="absolute inset-0">
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 28% 30%, rgba(140,92,71,0.10) 0%, transparent 45%), radial-gradient(circle at 78% 70%, rgba(1,97,128,0.10) 0%, transparent 45%)",
            }}
          />
          <svg
            viewBox="0 0 1440 800"
            preserveAspectRatio="none"
            className="w-full h-full"
          >
            <path
              d="M -40 160 C 260 60, 480 260, 780 140 C 1060 30, 1260 220, 1500 120"
              fill="none"
              stroke="#8C5C47"
              strokeWidth="26"
              strokeLinecap="round"
              className="ks-egg-brush-draw"
            />
            <path
              d="M -40 660 C 300 540, 560 760, 920 620 C 1180 520, 1320 680, 1500 590"
              fill="none"
              stroke="#016180"
              strokeWidth="22"
              strokeLinecap="round"
              className="ks-egg-brush-draw"
              style={{ animationDelay: "160ms" }}
            />
            <path
              d="M -40 420 C 340 310, 620 490, 980 370 C 1220 290, 1360 440, 1500 360"
              fill="none"
              stroke="#E3B261"
              strokeWidth="18"
              strokeLinecap="round"
              className="ks-egg-brush-draw"
              style={{ animationDelay: "300ms" }}
            />
          </svg>
        </div>
      )}

      {/* 5. LEADERSHIP: Royal golden horizon crown glow & dignified rising dust */}
      {shownEgg === "leadership" && (
        <div key="leadership" className="absolute inset-0">
          <div
            className="absolute inset-x-0 top-0 h-52"
            style={{
              background:
                "radial-gradient(ellipse 65% 100% at 55% 0%, rgba(227,178,97,0.30) 0%, rgba(184,132,60,0.09) 55%, transparent 100%)",
            }}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-32"
            style={{
              background:
                "linear-gradient(to top, rgba(76,44,23,0.12) 0%, transparent 100%)",
            }}
          />
          {[24, 38, 52, 66, 78, 88].map((pct, idx) => (
            <span
              key={pct}
              className="ks-egg-float-up absolute w-2 h-2 rounded-full bg-[#E3B261]"
              style={
                {
                  left: `${pct}%`,
                  top: "82%",
                  boxShadow: "0 0 12px rgba(227,178,97,0.85)",
                  animationDelay: `${idx * 0.22}s`,
                  "--egg-dur": "2.6s",
                  "--egg-dx": "0px",
                  "--egg-op": 0.78,
                } as CSSProperties
              }
            />
          ))}
        </div>
      )}

      {/* 6. FRESH WATER: Seamless continuous layered teal-aqua waves flowing left -> right */}
      {shownEgg === "fresh-water" && (
        <div
          key="fresh-water"
          className={`absolute inset-0 transition-transform duration-500 ease-out ${
            visible ? "translate-y-0" : "translate-y-8"
          }`}
        >
          {/* Soft aquatic horizon mist */}
          <div
            className="absolute inset-x-0 bottom-0 h-64"
            style={{
              background:
                "linear-gradient(to top, rgba(1,97,128,0.16) 0%, rgba(74,140,176,0.08) 55%, transparent 100%)",
            }}
          />

          {/* Back seamless 200%-width wave (exact 1440px period repeated twice) */}
          <svg
            viewBox="0 0 2880 240"
            preserveAspectRatio="none"
            className="ks-egg-wave-flow absolute bottom-0 left-0 w-[200%] h-44 sm:h-56"
            style={{ "--egg-dur": "6.4s" } as CSSProperties}
          >
            <path
              d="M0,120 C180,60 360,60 540,120 C720,180 900,180 1080,120 C1200,80 1320,80 1440,120 C1620,60 1800,60 1980,120 C2160,180 2340,180 2520,120 C2640,80 2760,80 2880,120 L2880,240 L0,240 Z"
              fill="rgba(74, 140, 176, 0.22)"
            />
          </svg>

          {/* Front seamless 200%-width wave flowing slightly faster */}
          <svg
            viewBox="0 0 2880 240"
            preserveAspectRatio="none"
            className="ks-egg-wave-flow absolute bottom-0 left-0 w-[200%] h-36 sm:h-48"
            style={{ "--egg-dur": "4.2s" } as CSSProperties}
          >
            <path
              d="M0,150 C240,95 480,205 720,150 C960,95 1200,205 1440,150 C1680,95 1920,205 2160,150 C2400,95 2640,205 2880,150 L2880,240 L0,240 Z"
              fill="rgba(1, 97, 128, 0.18)"
            />
          </svg>

          {WATER_DROPLETS.map((d, idx) => (
            <span
              key={idx}
              className="ks-egg-float-up absolute w-2.5 h-2.5 rounded-full bg-[#7DD3FC]/75 border border-white/60"
              style={
                {
                  left: d.x,
                  top: d.y,
                  animationDelay: d.delay,
                  "--egg-dur": d.dur,
                  "--egg-dx": d.dx,
                  "--egg-op": 0.68,
                } as CSSProperties
              }
            />
          ))}
        </div>
      )}

      {/* 7. FERTILE SOIL: Warm loam glow & gentle rising emerald sprouts along bottom */}
      {shownEgg === "fertile-soil" && (
        <div
          key="fertile-soil"
          className={`absolute inset-0 transition-transform duration-500 ease-out ${
            visible ? "translate-y-0" : "translate-y-8"
          }`}
        >
          <div
            className="absolute inset-x-0 bottom-0 h-44"
            style={{
              background:
                "linear-gradient(to top, rgba(47,122,82,0.22) 0%, rgba(140,92,71,0.10) 48%, transparent 100%)",
            }}
          />
          {SOIL_SPROUTS.map((sp, idx) => (
            <svg
              key={idx}
              viewBox="0 0 64 96"
              className="ks-egg-sprout-rise absolute bottom-0 text-[#2F7A52]"
              style={{
                left: sp.x,
                width: `${52 * sp.scale}px`,
                height: `${78 * sp.scale}px`,
                animationDelay: sp.delay,
              }}
            >
              <path
                d="M32 94 Q32 58 32 34"
                fill="none"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <path
                d="M32 54 C16 48 10 34 14 22 C24 24 32 36 32 54 Z"
                fill="currentColor"
                opacity="0.72"
              />
              <path
                d="M32 42 C48 36 54 22 50 10 C40 12 32 24 32 42 Z"
                fill="#1E7A56"
                opacity="0.78"
              />
            </svg>
          ))}
        </div>
      )}

      {/* 8. ROUTES & GROWTH: Flowing golden trade-route arcs & waypoint nodes */}
      {shownEgg === "routes-growth" && (
        <div key="routes-growth" className="absolute inset-0">
          <svg
            viewBox="0 0 1440 720"
            preserveAspectRatio="none"
            className="w-full h-full opacity-55"
          >
            <path
              d="M -30 560 Q 380 280, 760 440 T 1480 200"
              fill="none"
              stroke="#016180"
              strokeWidth="3"
              className="ks-egg-route-dash"
            />
            <path
              d="M -30 620 Q 440 420, 840 520 T 1480 320"
              fill="none"
              stroke="#E3B261"
              strokeWidth="2.5"
              className="ks-egg-route-dash"
              style={{ animationDuration: "4.4s" }}
            />
            <circle cx="380" cy="400" r="6" fill="#E3B261" opacity="0.85" />
            <circle cx="760" cy="440" r="7" fill="#016180" opacity="0.8" />
            <circle cx="1140" cy="320" r="6" fill="#E3B261" opacity="0.85" />
          </svg>
        </div>
      )}
    </div>,
    document.body
  );
}

export default IntroEasterEggOverlay;
