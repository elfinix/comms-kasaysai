import type { ReactNode } from "react";

interface StatCardProps {
  label: string;
  value: string | number;
  sublabel?: string;
  icon: ReactNode;
  accent?: "teal" | "steel" | "terracotta" | "espresso";
}

const ACCENT_MAP = {
  teal: {
    bar: "bg-[#016180]",
    icon: "bg-[#016180]/10 text-[#016180] ring-1 ring-[#016180]/15",
    hoverBorder: "hover:border-[#016180]/35",
  },
  steel: {
    bar: "bg-[#4A8CB0]",
    icon: "bg-[#4A8CB0]/15 text-[#016180] ring-1 ring-[#4A8CB0]/25",
    hoverBorder: "hover:border-[#4A8CB0]/45",
  },
  terracotta: {
    bar: "bg-[#8C5C47]",
    icon: "bg-[#8C5C47]/12 text-[#8C5C47] ring-1 ring-[#8C5C47]/20",
    hoverBorder: "hover:border-[#8C5C47]/40",
  },
  espresso: {
    bar: "bg-[#4C2C17]",
    icon: "bg-[#4C2C17]/10 text-[#4C2C17] ring-1 ring-[#4C2C17]/15",
    hoverBorder: "hover:border-[#4C2C17]/35",
  },
};

function StatCard({
  label,
  value,
  sublabel,
  icon,
  accent = "teal",
}: StatCardProps) {
  const styles = ACCENT_MAP[accent];

  return (
    <div
      className={`group relative h-full overflow-hidden rounded-2xl bg-white border border-[#4C2C17]/12 p-5 flex flex-col justify-between gap-4 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#4C2C17]/8 ${styles.hoverBorder} transition-[transform,box-shadow,border-color] duration-300`}
    >
      {/* Crisp top accent hairline */}
      <span
        aria-hidden="true"
        className={`absolute top-0 inset-x-0 h-[3px] ${styles.bar} opacity-80 group-hover:opacity-100 transition-opacity`}
      />

      <div className="flex items-start justify-between gap-3">
        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#4C2C17]/65 leading-snug pt-0.5">
          {label}
        </p>
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 ${styles.icon}`}
        >
          {icon}
        </div>
      </div>

      <div>
        <p className="text-3xl font-display font-bold text-[#4C2C17] tabular-nums leading-none">
          {value}
        </p>
        {sublabel && (
          <p className="mt-2 text-xs font-medium text-[#4C2C17]/60 truncate">
            {sublabel}
          </p>
        )}
      </div>
    </div>
  );
}

export default StatCard;
