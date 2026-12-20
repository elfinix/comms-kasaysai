export const awardsStyles = {
  progressBanner:
    "relative overflow-hidden rounded-3xl text-[#F8EDE5] p-6 sm:p-7 space-y-5 border border-[#4C2C17]/15",
  gridCard: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",
  gridRows: "flex flex-col gap-3",
  earnedTile:
    "group relative overflow-hidden rounded-2xl border border-white/15 p-4 sm:p-5 flex items-start gap-3.5 text-[#F8EDE5] hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#4C2C17]/22 transition-all duration-300",
  lockedTile:
    "relative overflow-hidden rounded-2xl bg-[#FDF9F6]/80 border border-dashed border-[#4C2C17]/18 p-4 sm:p-5 flex items-start gap-3.5 opacity-80 hover:opacity-100 hover:border-[#8C5C47]/40 transition-all duration-200",
} as const;
