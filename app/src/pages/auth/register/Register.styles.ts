export const registerStyles = {
  shell:
    "min-h-screen bg-[#F8EDE5] ks-heritage-pattern py-8 px-4 sm:px-6 flex flex-col items-center justify-center",
  card: "ks-card rounded-3xl overflow-hidden",
  header: "bg-[#016180] text-[#F8EDE5] px-6 py-6",
  input:
    "w-full rounded-xl border border-[#4C2C17]/20 bg-white px-3.5 py-2.5 text-sm text-[#4C2C17] placeholder:text-[#4C2C17]/40 focus:border-[#016180] focus:outline-none focus:ring-2 focus:ring-[#4A8CB0]/35 transition",
  label: "block text-sm font-semibold text-[#4C2C17] mb-1.5",
  errorBanner:
    "rounded-xl bg-[#FCEAEA] border border-[#B83B3B]/30 px-4 py-3 text-xs sm:text-sm font-semibold text-[#B83B3B]",
  submitBtn:
    "w-full rounded-xl bg-[#016180] hover:bg-[#4A8CB0] text-[#F8EDE5] font-bold py-3 text-sm shadow-lg shadow-[#016180]/20 transition disabled:opacity-60",
} as const;
