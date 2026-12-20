export const landingStyles = {
  page: "min-h-screen bg-[#F8EDE5] text-[#4C2C17]",
  heroSection:
    "relative overflow-x-clip ks-heritage-pattern pt-10 pb-14 sm:pt-14 sm:pb-18 px-4 sm:px-6 lg:min-h-[calc(100vh-4rem)] flex items-center",
  heroBubblesLayer:
    "pointer-events-none absolute inset-0 overflow-hidden z-0",
  heroGrid:
    "relative z-10 max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center",
  heroTitle:
    "text-[2rem] sm:text-[2.75rem] xl:text-5xl font-display font-bold text-[#4C2C17] leading-[1.16] tracking-tight",
  heroLine: "block",
  heroTypewriterLine: "block whitespace-nowrap",
  typewriterWord:
    "inline-flex items-baseline text-[#016180] decoration-[#8C5C47]/45 underline decoration-2 underline-offset-4",
  typewriterCursor:
    "inline-block w-[3px] h-[0.88em] bg-[#8C5C47] ml-0.5 align-baseline animate-pulse",
  heroSubtitle: "text-base sm:text-lg text-[#4C2C17]/80 leading-relaxed max-w-xl",
  primaryCta:
    "group relative overflow-hidden inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#016180] to-[#0E7A9C] pl-6 pr-3.5 py-2.5 text-sm font-bold text-[#F8EDE5] border border-[#016180]/20 hover:from-[#0E7A9C] hover:to-[#4A8CB0] hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#016180]/25 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A8CB0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8EDE5] transition-all duration-200",
  primaryCtaIcon:
    "w-8 h-8 rounded-xl bg-white/16 inline-flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5 group-hover:bg-white/24",
  secondaryCta:
    "group inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-br from-white to-[#F7ECE3] border border-[#8C5C47]/40 pl-3 pr-5 py-2.5 text-sm font-bold text-[#8C5C47] hover:bg-none hover:bg-[#8C5C47] hover:border-[#8C5C47] hover:text-[#F8EDE5] hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#8C5C47]/20 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5C47] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8EDE5] transition-all duration-200",
  secondaryCtaIcon:
    "w-8 h-8 rounded-xl bg-[#8C5C47]/12 text-[#8C5C47] inline-flex items-center justify-center transition-all duration-200 group-hover:bg-white/18 group-hover:text-[#F8EDE5] group-hover:-rotate-6",
  statTile:
    "group relative overflow-hidden rounded-2xl bg-gradient-to-br from-white via-[#FFFDFB] to-[#F7ECE3] border border-[#4C2C17]/12 border-t-[3px] px-3.5 py-3 text-left hover:-translate-y-0.5 hover:shadow-md transition-all duration-200",
  flatCard:
    "bg-white border border-[#4C2C17]/12 rounded-2xl hover:shadow-lg hover:border-[#016180]/35 transition",
  sectionLight: "py-16 sm:py-20 px-4 sm:px-6 bg-white/75 border-y border-[#4C2C17]/10",
  sectionCream: "py-16 sm:py-20 px-4 sm:px-6",
  sectionTeal:
    "py-16 sm:py-20 px-4 sm:px-6 bg-[#016180] text-[#F8EDE5] relative overflow-hidden",
  sectionHeading: "mt-2 text-3xl sm:text-4xl font-display font-bold text-[#4C2C17]",
} as const;
