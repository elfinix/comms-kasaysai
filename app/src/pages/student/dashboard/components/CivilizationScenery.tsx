import type { LessonSlug } from "../../../../services/types";

interface CivilizationSceneryProps {
  slug: LessonSlug | "complete";
}

export function getLessonBannerGradient(slug: LessonSlug | "complete"): string {
  switch (slug) {
    case "introduction":
      return "linear-gradient(120deg, #0E4A5E 0%, #016180 52%, #3B281B 100%)";
    case "mesopotamia":
      return "linear-gradient(120deg, #4C2C17 0%, #7B4B36 52%, #2A160B 100%)";
    case "indus-valley":
      return "linear-gradient(120deg, #1E4660 0%, #3A7191 54%, #2B241E 100%)";
    case "ancient-china":
      return "linear-gradient(120deg, #3D1F1F 0%, #6D3A2A 48%, #2A160B 100%)";
    case "ancient-egypt":
      return "linear-gradient(120deg, #5E3B16 0%, #A16F28 52%, #2A160B 100%)";
    case "complete":
    default:
      return "linear-gradient(120deg, #175C43 0%, #016180 56%, #4C2C17 100%)";
  }
}

function CivilizationScenery({ slug }: CivilizationSceneryProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 right-0 w-[68%] sm:w-[58%] overflow-hidden"
    >
      {/* Soft fade mask on the left so foreground copy stays ultra legible */}
      <div
        className="absolute inset-0 z-10"
        style={{
          background:
            "linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 100%)",
        }}
      />

      {slug === "introduction" && (
        <svg
          viewBox="0 0 560 240"
          preserveAspectRatio="xMaxYMax slice"
          className="w-full h-full opacity-45"
        >
          {/* Glowing sunrise & compass rings */}
          <circle cx="380" cy="112" r="56" fill="#E3B261" fillOpacity="0.28" />
          <circle cx="380" cy="112" r="34" fill="#F3DEC5" fillOpacity="0.45" />
          <circle
            cx="380"
            cy="112"
            r="84"
            fill="none"
            stroke="#F8EDE5"
            strokeOpacity="0.22"
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />
          {/* Distant hills */}
          <path
            d="M40 240 Q140 130 270 175 T560 140 L560 240 Z"
            fill="#0A2B36"
            fillOpacity="0.55"
          />
          <path
            d="M120 240 Q260 148 410 185 T560 155 L560 240 Z"
            fill="#2A160B"
            fillOpacity="0.5"
          />
          {/* Winding dawn river */}
          <path
            d="M368 148 C340 175 415 190 365 215 C325 232 290 236 250 240 L435 240 C410 220 455 198 395 170 C385 164 380 156 378 148 Z"
            fill="#7CC7DF"
            fillOpacity="0.55"
          />
          {/* Stylized sun reflection lines */}
          <path
            d="M350 182 h36 M340 198 h48 M325 216 h58"
            stroke="#F8EDE5"
            strokeOpacity="0.4"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      )}

      {slug === "mesopotamia" && (
        <svg
          viewBox="0 0 560 240"
          preserveAspectRatio="xMaxYMax slice"
          className="w-full h-full opacity-45"
        >
          {/* Crescent moon */}
          <circle cx="430" cy="64" r="24" fill="#F3DEC5" fillOpacity="0.45" />
          <circle cx="440" cy="58" r="22" fill="#4C2C17" />
          {/* Great Ziggurat of Ur */}
          <rect x="255" y="182" width="230" height="58" fill="#1E0E06" fillOpacity="0.72" />
          <rect x="290" y="142" width="160" height="40" fill="#2A160B" fillOpacity="0.78" />
          <rect x="325" y="106" width="90" height="36" fill="#3B2012" fillOpacity="0.82" />
          <rect x="348" y="82" width="44" height="24" fill="#522E1A" fillOpacity="0.88" />
          {/* Central stairway */}
          <polygon points="362,182 378,182 374,106 366,106" fill="#E3B261" fillOpacity="0.35" />
          {/* Palm tree silhouettes */}
          <path
            d="M210 240 Q216 196 205 162"
            stroke="#1E0E06"
            strokeWidth="6"
            fill="none"
            strokeOpacity="0.7"
          />
          <path
            d="M205 162 Q180 150 165 165 M205 162 Q188 136 172 142 M205 162 Q226 146 242 162 M205 162 Q220 138 238 140"
            stroke="#1E0E06"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
            strokeOpacity="0.7"
          />
          {/* Glowing river band */}
          <path d="M0 226 Q180 212 360 228 T560 222 L560 240 L0 240 Z" fill="#4A8CB0" fillOpacity="0.32" />
        </svg>
      )}

      {slug === "indus-valley" && (
        <svg
          viewBox="0 0 560 240"
          preserveAspectRatio="xMaxYMax slice"
          className="w-full h-full opacity-45"
        >
          {/* Warm dusk disc */}
          <circle cx="415" cy="96" r="46" fill="#F3DEC5" fillOpacity="0.32" />
          {/* Harappan citadel terrace & brick buildings */}
          <rect x="200" y="168" width="360" height="72" fill="#132B3B" fillOpacity="0.7" />
          <rect x="230" y="128" width="90" height="40" fill="#1A3A4F" fillOpacity="0.8" />
          <rect x="336" y="102" width="112" height="66" fill="#102534" fillOpacity="0.82" />
          <rect x="462" y="132" width="76" height="36" fill="#1A3A4F" fillOpacity="0.8" />
          {/* Architectural archway windows & grid channels */}
          <rect x="358" y="134" width="18" height="34" rx="9" fill="#E3B261" fillOpacity="0.3" />
          <rect x="404" y="134" width="18" height="34" rx="9" fill="#E3B261" fillOpacity="0.3" />
          {/* Stepped Great Bath pool */}
          <rect x="235" y="196" width="210" height="16" rx="3" fill="#7CC7DF" fillOpacity="0.45" />
          <rect x="255" y="216" width="170" height="6" rx="2" fill="#F8EDE5" fillOpacity="0.25" />
        </svg>
      )}

      {slug === "ancient-china" && (
        <svg
          viewBox="0 0 560 240"
          preserveAspectRatio="xMaxYMax slice"
          className="w-full h-full opacity-45"
        >
          {/* Pale full moon */}
          <circle cx="432" cy="70" r="34" fill="#F3DEC5" fillOpacity="0.36" />
          {/* Misty karst mountains */}
          <path
            d="M110 240 Q180 120 245 170 T370 112 T490 160 L560 125 L560 240 Z"
            fill="#1D0E0E"
            fillOpacity="0.58"
          />
          {/* Traditional pagoda silhouette */}
          <g fill="#2A160B" fillOpacity="0.88">
            <rect x="366" y="160" width="76" height="80" />
            <path d="M342 162 Q404 150 466 162 L448 144 L360 144 Z" />
            <rect x="378" y="122" width="52" height="24" />
            <path d="M356 126 Q404 114 452 126 L436 108 L372 108 Z" />
            <rect x="388" y="88" width="32" height="20" />
            <path d="M368 92 Q404 82 440 92 L404 64 Z" />
          </g>
          {/* Glowing lantern windows */}
          <rect x="398" y="176" width="12" height="18" rx="4" fill="#E3B261" fillOpacity="0.55" />
          <rect x="398" y="130" width="12" height="10" rx="3" fill="#E3B261" fillOpacity="0.45" />
        </svg>
      )}

      {slug === "ancient-egypt" && (
        <svg
          viewBox="0 0 560 240"
          preserveAspectRatio="xMaxYMax slice"
          className="w-full h-full opacity-50"
        >
          {/* Golden desert sun */}
          <circle cx="430" cy="84" r="44" fill="#E3B261" fillOpacity="0.48" />
          {/* Great Pyramids of Giza */}
          <polygon points="180,240 285,112 390,240" fill="#2A160B" fillOpacity="0.68" />
          <polygon points="285,112 390,240 315,240" fill="#E3B261" fillOpacity="0.22" />
          <polygon points="310,240 420,88 530,240" fill="#1D0F07" fillOpacity="0.78" />
          <polygon points="420,88 530,240 452,240" fill="#E3B261" fillOpacity="0.28" />
          {/* Small Queen's pyramid + Obelisk */}
          <polygon points="120,240 165,178 210,240" fill="#3B2012" fillOpacity="0.72" />
          <polygon points="496,240 502,126 508,112 514,126 520,240" fill="#140A05" fillOpacity="0.82" />
          {/* Nile strip */}
          <path d="M0 228 Q210 218 420 230 T560 224 L560 240 L0 240 Z" fill="#4A8CB0" fillOpacity="0.35" />
        </svg>
      )}

      {slug === "complete" && (
        <svg
          viewBox="0 0 560 240"
          preserveAspectRatio="xMaxYMax slice"
          className="w-full h-full opacity-40"
        >
          <circle cx="420" cy="120" r="90" fill="none" stroke="#E3B261" strokeWidth="2" strokeDasharray="8 8" />
          <circle cx="420" cy="120" r="64" fill="none" stroke="#F8EDE5" strokeWidth="1.5" strokeOpacity="0.5" />
          <circle cx="420" cy="120" r="32" fill="#E3B261" fillOpacity="0.45" />
          <circle cx="330" cy="64" r="5" fill="#F8EDE5" />
          <circle cx="496" cy="74" r="4" fill="#E3B261" />
          <circle cx="472" cy="186" r="5" fill="#F8EDE5" />
          <circle cx="352" cy="176" r="4" fill="#E3B261" />
        </svg>
      )}
    </div>
  );
}

export default CivilizationScenery;
