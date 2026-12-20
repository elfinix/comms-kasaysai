export const landingStyles = {
  page: "min-h-screen bg-[#F8EDE5] text-[#4C2C17]",
  heroSection:
    "relative overflow-hidden ks-heritage-pattern pt-10 pb-16 sm:pt-14 sm:pb-20 px-4 sm:px-6",
  heroGrid: "max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center",
  heroBadge:
    "inline-flex items-center gap-2 rounded-full bg-[#016180]/10 border border-[#016180]/20 px-3.5 py-1.5 text-xs font-bold text-[#016180]",
  heroTitle: "text-4xl sm:text-5xl font-display font-bold text-[#4C2C17] leading-[1.12]",
  heroSubtitle: "text-base sm:text-lg text-[#4C2C17]/80 leading-relaxed",
  primaryCta:
    "inline-flex items-center gap-2 rounded-xl bg-[#016180] px-6 py-3 text-sm font-bold text-[#F8EDE5] shadow-lg shadow-[#016180]/25 hover:bg-[#4A8CB0] transition",
  secondaryCta:
    "inline-flex items-center gap-2 rounded-xl border-2 border-[#8C5C47] bg-white px-5 py-2.5 text-sm font-bold text-[#8C5C47] hover:bg-[#8C5C47] hover:text-[#F8EDE5] transition",
  statTile: "rounded-xl bg-white/80 border border-[#4C2C17]/10 p-3 text-center",
  sectionLight: "py-16 sm:py-20 px-4 sm:px-6 bg-white/75 border-y border-[#4C2C17]/10",
  sectionCream: "py-16 sm:py-20 px-4 sm:px-6",
  sectionTeal:
    "py-16 sm:py-20 px-4 sm:px-6 bg-[#016180] text-[#F8EDE5] relative overflow-hidden",
  sectionHeading: "mt-2 text-3xl sm:text-4xl font-display font-bold text-[#4C2C17]",
} as const;
