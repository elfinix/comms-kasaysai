import type { ReactNode } from "react";

interface StatCardProps {
  label: string;
  value: string | number;
  sublabel?: string;
  icon: ReactNode;
  accent?: "teal" | "steel" | "terracotta" | "espresso";
}

const ACCENT_MAP = {
  teal: "bg-[#016180]/10 text-[#016180]",
  steel: "bg-[#4A8CB0]/15 text-[#016180]",
  terracotta: "bg-[#8C5C47]/15 text-[#8C5C47]",
  espresso: "bg-[#4C2C17]/10 text-[#4C2C17]",
};

function StatCard({
  label,
  value,
  sublabel,
  icon,
  accent = "teal",
}: StatCardProps) {
  return (
    <div
      data-anime
      className="ks-card rounded-2xl p-4 sm:p-5 flex items-start justify-between gap-3 hover:border-[#4A8CB0]/50 transition"
    >
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#4C2C17]/65">
          {label}
        </p>
        <p className="mt-1.5 text-2xl sm:text-3xl font-display font-bold text-[#4C2C17] tabular-nums">
          {value}
        </p>
        {sublabel && (
          <p className="mt-1 text-xs text-[#4C2C17]/65 truncate">{sublabel}</p>
        )}
      </div>
      <div
        className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${ACCENT_MAP[accent]}`}
      >
        {icon}
      </div>
    </div>
  );
}

export default StatCard;
