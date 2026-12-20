import type { Gender } from "../../../services/types";

export const REPORT_GENDERS: Gender[] = ["male", "female", "non-binary"];

export const REPORT_TIER_COLORS = {
  perfect: "#1E7A56",
  proficient: "#016180",
  developing: "#8C5C47",
  unassessed: "#C9B9AC",
} as const;
