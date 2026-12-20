export const studentsStyles = {
  filterCard:
    "rounded-2xl bg-white border border-[#4C2C17]/12 p-4 flex flex-col lg:flex-row gap-3 items-stretch lg:items-center",
  searchInput:
    "w-full rounded-full border border-[#4C2C17]/18 bg-[#FDF9F6] pl-10 pr-4 py-2 text-sm text-[#4C2C17] placeholder:text-[#4C2C17]/40 focus:bg-white focus:border-[#016180] focus:outline-none focus:ring-2 focus:ring-[#4A8CB0]/25 transition",
  studentCard:
    "group rounded-2xl bg-white border border-[#4C2C17]/12 p-5 flex flex-col justify-between gap-4 hover:-translate-y-0.5 hover:border-[#016180]/35 hover:shadow-lg hover:shadow-[#4C2C17]/8 transition-all duration-200",
  metricTile: "rounded-xl bg-[#FDF9F6] border border-[#4C2C17]/8 p-2.5 text-center",
} as const;
