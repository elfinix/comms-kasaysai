export const dashboardStyles = {
  greetingBanner:
    "relative overflow-hidden rounded-3xl text-[#F8EDE5] p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5 border border-[#4C2C17]/15",
  learningBtn:
    "group inline-flex h-[48px] items-center justify-center gap-2 rounded-full bg-[#016180] hover:bg-[#0E7A9C] text-[#F8EDE5] font-bold px-6 text-sm hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/25 active:scale-[0.98] transition-all duration-200 shrink-0",
  kpiGrid: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4",
  widgetCard:
    "rounded-3xl p-6 sm:p-7 text-[#F8EDE5] relative overflow-hidden border border-[#4C2C17]/15 hover:shadow-xl hover:shadow-[#4C2C17]/15 transition-all duration-300",
  widgetCta:
    "group inline-flex h-[50px] items-center justify-center gap-2.5 rounded-full bg-[#F8EDE5] text-[#2A160B] hover:bg-[#E3B261] font-bold px-6 text-sm hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/20 active:scale-[0.98] transition-all duration-200 shrink-0 whitespace-nowrap",
  awardsCard: "ks-card rounded-2xl p-5 sm:p-6",
  awardTile:
    "rounded-2xl bg-[#F8EDE5]/75 border border-[#8C5C47]/25 p-4 flex items-start gap-3 hover:border-[#016180]/40 hover:shadow-md transition-all duration-200",
} as const;
