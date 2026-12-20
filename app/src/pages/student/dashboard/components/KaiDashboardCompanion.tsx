interface KaiDashboardCompanionProps {
  message: string;
}

/**
 * Lightweight animated SVG portrait of KAI matching the 3D mascot
 * (salakot with golden sun badge, dark curved visor, cyan eyes,
 * red bandana with golden medallion, woven cream poncho).
 */
function KaiDashboardCompanion({ message }: KaiDashboardCompanionProps) {
  return (
    <div className="flex items-center gap-3.5 rounded-2xl bg-[#F8EDE5]/[0.08] border border-[#F8EDE5]/15 backdrop-blur-xs px-4 py-3 max-w-sm">
      <div className="w-16 h-16 shrink-0 relative animate-[ks-float_3.6s_ease-in-out_infinite]">
        <svg viewBox="0 0 100 108" className="w-full h-full drop-shadow-md">
          {/* Glow shadow ring */}
          <ellipse cx="50" cy="99" rx="18" ry="4" fill="#7CC7DF" fillOpacity="0.45" />
          {/* Woven cream poncho */}
          <path
            d="M32 72 Q50 66 68 72 L74 92 Q50 97 26 92 Z"
            fill="#F4E7DA"
            stroke="#8C5C47"
            strokeWidth="2"
          />
          <path
            d="M28 86 Q50 91 72 86"
            fill="none"
            stroke="#8C5C47"
            strokeWidth="2.5"
            strokeDasharray="4 4"
          />
          {/* Red bandana & tails */}
          <path
            d="M32 64 Q50 74 68 64 L66 74 Q50 82 34 74 Z"
            fill="#B5382B"
          />
          <path d="M46 72 L40 85 L49 82 Z" fill="#9E2D22" />
          <path d="M54 72 L60 85 L51 82 Z" fill="#9E2D22" />
          {/* Golden sun medallion */}
          <circle cx="50" cy="72" r="6" fill="#E3B261" stroke="#8C5C47" strokeWidth="1.2" />
          <circle cx="50" cy="72" r="3.2" fill="#F8DE94" />
          {/* Head */}
          <ellipse cx="50" cy="48" rx="22" ry="20" fill="#F8EDE5" />
          {/* Cyan ear rings */}
          <ellipse cx="27" cy="49" rx="3.5" ry="6.5" fill="#1F2A38" stroke="#5EE4FF" strokeWidth="2" />
          <ellipse cx="73" cy="49" rx="3.5" ry="6.5" fill="#1F2A38" stroke="#5EE4FF" strokeWidth="2" />
          {/* Dark curved visor */}
          <rect x="31" y="38" width="38" height="21" rx="9" fill="#182230" />
          {/* Happy cyan arc eyes */}
          <path
            d="M38 49 Q42.5 43.5 47 49"
            fill="none"
            stroke="#5EE4FF"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M53 49 Q57.5 43.5 62 49"
            fill="none"
            stroke="#5EE4FF"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          {/* Rosy happy smile */}
          <path d="M47 53 Q50 56.5 53 53 Z" fill="#F28B82" />
          {/* Conical Salakot hat */}
          <path
            d="M12 38 Q50 28 88 38 L50 8 Z"
            fill="#5B3521"
            stroke="#2A160B"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {/* Front golden sun emblem on hat */}
          <circle cx="50" cy="24" r="6" fill="#E3B261" />
          <circle cx="50" cy="24" r="3.4" fill="#FBF4EE" fillOpacity="0.4" />
        </svg>
      </div>

      <div className="min-w-0">
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#E3B261]">
          KAI
        </p>
        <p className="text-xs leading-relaxed text-[#F8EDE5]/90 mt-0.5">
          {message}
        </p>
      </div>
    </div>
  );
}

export default KaiDashboardCompanion;
