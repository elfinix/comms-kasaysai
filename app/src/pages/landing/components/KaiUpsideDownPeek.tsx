interface KaiUpsideDownPeekProps {
  visible: boolean;
}

/**
 * Playful upside-down KAI peeking down from the top ledge of the About KASAYSAI section
 * whenever the user's cursor enters the section.
 */
function KaiUpsideDownPeek({ visible }: KaiUpsideDownPeekProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none hidden md:block absolute top-0 right-[6%] lg:right-[10%] z-20 w-[210px] select-none"
    >
      {/* Hands gripping the top edge of the Hero/About seam */}
      <div
        className={`relative z-20 flex items-center justify-between px-1 -mt-3 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          visible
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-4"
        }`}
      >
        {/* Left gripping paw */}
        <svg width="42" height="28" viewBox="0 0 42 28" fill="none">
          <rect
            x="4"
            y="3"
            width="34"
            height="18"
            rx="9"
            fill="#FBF8F4"
            stroke="#4C2C17"
            strokeWidth="2.2"
          />
          <line x1="15" y1="6" x2="15" y2="18" stroke="#4C2C17" strokeWidth="2" strokeLinecap="round" opacity="0.45" />
          <line x1="25" y1="6" x2="25" y2="18" stroke="#4C2C17" strokeWidth="2" strokeLinecap="round" opacity="0.45" />
          <circle cx="34" cy="12" r="3" fill="#38BDF8" opacity="0.85" />
        </svg>

        {/* Right gripping paw */}
        <svg width="42" height="28" viewBox="0 0 42 28" fill="none">
          <rect
            x="4"
            y="3"
            width="34"
            height="18"
            rx="9"
            fill="#FBF8F4"
            stroke="#4C2C17"
            strokeWidth="2.2"
          />
          <line x1="17" y1="6" x2="17" y2="18" stroke="#4C2C17" strokeWidth="2" strokeLinecap="round" opacity="0.45" />
          <line x1="27" y1="6" x2="27" y2="18" stroke="#4C2C17" strokeWidth="2" strokeLinecap="round" opacity="0.45" />
          <circle cx="8" cy="12" r="3" fill="#38BDF8" opacity="0.85" />
        </svg>
      </div>

      {/* Masked container so KAI's upside-down head slides cleanly out from behind the ledge */}
      <div className="overflow-hidden -mt-4 pt-1 pb-8 px-4 flex justify-center">
        <div
          className={`transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            visible ? "translate-y-0" : "-translate-y-[135%]"
          }`}
        >
          <svg
            width="156"
            height="122"
            viewBox="0 0 156 122"
            fill="none"
            className="drop-shadow-[0_10px_14px_rgba(0,0,0,0.35)]"
          >
            {/* Crimson neckerchief collar peek at very top */}
            <path
              d="M42 0 C54 14, 102 14, 114 0 Z"
              fill="#B92B27"
            />

            {/* Side cyan-glow headphone ear cups */}
            <rect x="18" y="28" width="14" height="32" rx="7" fill="#1E293B" />
            <rect x="20" y="34" width="6" height="20" rx="3" fill="#38BDF8" />
            <rect x="124" y="28" width="14" height="32" rx="7" fill="#1E293B" />
            <rect x="130" y="34" width="6" height="20" rx="3" fill="#38BDF8" />

            {/* White rounded robot head (upside down) */}
            <ellipse
              cx="78"
              cy="44"
              rx="50"
              ry="42"
              fill="#FBF8F4"
              stroke="#4C2C17"
              strokeWidth="2.5"
            />

            {/* Dark glossy visor screen */}
            <rect
              x="38"
              y="18"
              width="80"
              height="52"
              rx="22"
              fill="#0F172A"
            />

            {/* Upside-down face: rosy smile near top, curious glowing cyan eyes below */}
            <path
              d="M68 33 Q78 22 88 33 Z"
              fill="#FB7185"
            />

            {/* Glowing cyan eyes */}
            <ellipse cx="59" cy="49" rx="8.5" ry="11" fill="#7DD3FC" />
            <ellipse cx="97" cy="49" rx="8.5" ry="11" fill="#7DD3FC" />
            {/* Cute eye sparkles */}
            <circle cx="56" cy="52" r="2.6" fill="#FFFFFF" />
            <circle cx="94" cy="52" r="2.6" fill="#FFFFFF" />

            {/* Cyan whisker accents */}
            <line x1="42" y1="36" x2="48" y2="38" stroke="#7DD3FC" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="108" y1="38" x2="114" y2="36" stroke="#7DD3FC" strokeWidth="2.2" strokeLinecap="round" />

            {/* Upside-down conical woven salakot hat hanging below head */}
            <path
              d="M6 74 L78 118 L150 74 Q78 86 6 74 Z"
              fill="#CE9345"
              stroke="#4C2C17"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            {/* Salakot rim band */}
            <path
              d="M6 74 Q78 86 150 74"
              stroke="#4C2C17"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            />
            {/* Golden sun emblem centered on the upside-down salakot */}
            <circle cx="78" cy="96" r="9" fill="#FEF08A" stroke="#D97706" strokeWidth="2" />
            <g stroke="#FDE047" strokeWidth="2" strokeLinecap="round">
              <line x1="78" y1="81" x2="78" y2="84" />
              <line x1="78" y1="108" x2="78" y2="111" />
              <line x1="63" y1="96" x2="66" y2="96" />
              <line x1="90" y1="96" x2="93" y2="96" />
              <line x1="68" y1="86" x2="70" y2="88" />
              <line x1="86" y1="104" x2="88" y2="106" />
              <line x1="88" y1="86" x2="86" y2="88" />
              <line x1="70" y1="104" x2="68" y2="106" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}

export default KaiUpsideDownPeek;
