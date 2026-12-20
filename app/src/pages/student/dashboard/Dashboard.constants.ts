import type { Language, QuizLessonSlug } from "../../../services/types";

export const DASHBOARD_CHART_COLORS = {
  completed: "#016180",
  remaining: "#E5D6CB",
  perfect: "#1E7A56",
  proficient: "#016180",
  developing: "#8C5C47",
  untaken: "#E5D6CB",
  benchmarkLine: "#8C5C47",
} as const;

export function getShortCivLabel(slug: QuizLessonSlug, language: Language): string {
  switch (slug) {
    case "mesopotamia":
      return "Mesopotamia";
    case "ancient-egypt":
      return language === "fil" ? "Ehipto" : "Egypt";
    case "indus-valley":
      return "Indus";
    case "ancient-china":
      return language === "fil" ? "Tsina" : "China";
  }
}
