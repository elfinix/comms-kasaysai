export const dashboardStyles = {
  greetingBanner:
    "rounded-3xl bg-[#016180] text-[#F8EDE5] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl",
  learningBtn:
    "inline-flex items-center justify-center gap-2 rounded-xl bg-[#F8EDE5] text-[#016180] hover:bg-white font-bold px-5 py-3 text-sm shadow-md transition shrink-0",
  kpiGrid: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4",
  widgetCard:
    "rounded-3xl p-6 text-[#F8EDE5] shadow-xl relative overflow-hidden transition-all",
  widgetCta:
    "inline-flex items-center justify-center gap-2 rounded-2xl bg-[#F8EDE5] text-[#4C2C17] hover:bg-white font-bold px-6 py-3.5 text-sm shadow-lg transition shrink-0",
  awardsCard: "ks-card rounded-2xl p-5 sm:p-6",
  awardTile:
    "rounded-2xl bg-[#F8EDE5]/75 border border-[#8C5C47]/25 p-4 flex items-start gap-3",
} as const;
