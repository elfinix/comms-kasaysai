export const SCORE_BANDS = [
  { key: "perfect", label: "100%", min: 100, max: 100 },
  { key: "proficient", label: "75–99%", min: 75, max: 99 },
  { key: "developing", label: "50–74%", min: 50, max: 74 },
  { key: "needsSupport", label: "<50%", min: 0, max: 49 },
] as const;
