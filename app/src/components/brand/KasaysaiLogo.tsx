interface KasaysaiLogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  compact?: boolean;
}

const SIZE_CLASSES = {
  sm: "text-lg tracking-wide",
  md: "text-2xl tracking-wider",
  lg: "text-3xl sm:text-4xl tracking-wider",
};

function KasaysaiLogo({
  variant = "light",
  size = "md",
  compact = false,
}: KasaysaiLogoProps) {
  const baseColor = variant === "dark" ? "text-[#F8EDE5]" : "text-[#016180]";
  const aiAccent =
    variant === "dark"
      ? "text-[#F8EDE5] bg-[#8C5C47] px-1.5 py-0.5 rounded-md ml-0.5"
      : "text-[#8C5C47] bg-[#8C5C47]/12 px-1.5 py-0.5 rounded-md ml-0.5";

  if (compact) {
    return (
      <span className="inline-flex items-baseline leading-none font-display font-bold text-base tracking-tight select-none">
        <span className={baseColor}>K</span>
        <span className={aiAccent}>AI</span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-baseline leading-none font-display font-bold select-none ${SIZE_CLASSES[size]}`}
    >
      <span className={baseColor}>KASAYS</span>
      <span className={aiAccent}>AI</span>
    </span>
  );
}

export default KasaysaiLogo;
