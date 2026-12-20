export const registerStyles = {
  card: "bg-white border border-[#4C2C17]/12 rounded-3xl overflow-hidden hover:shadow-xl hover:shadow-[#4C2C17]/8 transition-shadow duration-300",
  headerStudent: "relative overflow-hidden text-[#F8EDE5] px-6 sm:px-7 py-6 sm:py-7",
  headerInstructor: "relative overflow-hidden text-[#F8EDE5] px-6 sm:px-7 py-6 sm:py-7",
  input:
    "w-full rounded-xl border border-[#4C2C17]/18 bg-[#FDF9F6]/60 px-3.5 py-2.5 text-sm text-[#4C2C17] placeholder:text-[#4C2C17]/38 focus:bg-white focus:border-[#016180] focus:outline-none focus:ring-2 focus:ring-[#4A8CB0]/30 transition-all duration-200",
  inputInstructor:
    "w-full rounded-xl border border-[#4C2C17]/18 bg-[#FDF9F6]/60 px-3.5 py-2.5 text-sm text-[#4C2C17] placeholder:text-[#4C2C17]/38 focus:bg-white focus:border-[#8C5C47] focus:outline-none focus:ring-2 focus:ring-[#8C5C47]/25 transition-all duration-200",
  label: "block text-xs sm:text-sm font-semibold text-[#4C2C17] mb-1.5",
  errorBanner:
    "rounded-xl bg-[#FCEAEA] border border-[#B83B3B]/30 px-4 py-3 text-xs sm:text-sm font-semibold text-[#B83B3B] ks-fade-in",
  submitStudent:
    "group w-full h-[50px] rounded-full bg-gradient-to-r from-[#016180] to-[#0E7A9C] hover:from-[#0E7A9C] hover:to-[#4A8CB0] text-[#F8EDE5] font-bold text-sm inline-flex items-center justify-center gap-2.5 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#016180]/25 active:scale-[0.98] transition-all duration-200 disabled:opacity-60",
  submitInstructor:
    "group w-full h-[50px] rounded-full bg-[#E3B261] hover:bg-[#F3DEC5] text-[#2A160B] font-bold text-sm inline-flex items-center justify-center gap-2.5 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/15 active:scale-[0.98] transition-all duration-200 disabled:opacity-60",
} as const;
