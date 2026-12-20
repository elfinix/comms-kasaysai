interface KasaysaiLogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  compact?: boolean;
  showMark?: boolean;
}

const SIZE_CLASSES = {
  sm: { text: "text-lg tracking-wide", mark: "w-7 h-7", gap: "gap-2" },
  md: { text: "text-2xl tracking-wider", mark: "w-8 h-8", gap: "gap-2.5" },
  lg: {
    text: "text-3xl sm:text-4xl tracking-wider",
    mark: "w-10 h-10 sm:w-11 sm:h-11",
    gap: "gap-3",
  },
};

export function KasaysaiMark({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <img
      src="/favicon.svg"
      alt=""
      aria-hidden="true"
      className={`${className} shrink-0 select-none`}
      draggable={false}
    />
  );
}

function KasaysaiLogo({
  variant = "light",
  size = "md",
  compact = false,
  showMark = true,
}: KasaysaiLogoProps) {
  const baseColor = variant === "dark" ? "text-[#F8EDE5]" : "text-[#4C2C17]";
  const aiAccent =
    variant === "dark"
      ? "text-[#E3B261] bg-[#E3B261]/18 px-1.5 py-0.5 rounded-md ml-0.5"
      : "text-[#016180] bg-[#016180]/12 px-1.5 py-0.5 rounded-md ml-0.5";

  if (compact) {
    return (
      <span className="inline-flex items-center justify-center select-none">
        <KasaysaiMark className="w-8 h-8" />
      </span>
    );
  }

  const sizing = SIZE_CLASSES[size];

  return (
    <span className={`inline-flex items-center ${sizing.gap} select-none`}>
      {showMark && <KasaysaiMark className={sizing.mark} />}
      <span
        className={`inline-flex items-baseline leading-none font-display font-bold ${sizing.text}`}
      >
        <span className={baseColor}>KASAYS</span>
        <span className={aiAccent}>AI</span>
      </span>
    </span>
  );
}

export default KasaysaiLogo;
