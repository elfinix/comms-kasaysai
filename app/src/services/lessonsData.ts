import { INTRO_LESSON, MESOPOTAMIA_LESSON } from "./lessons/introAndMesopotamia";
import { CHINA_LESSON, EGYPT_LESSON, INDUS_LESSON } from "./lessons/egyptIndusChina";
import type { LessonContent, LessonSlug } from "./types";

export const LESSONS_LIST: LessonContent[] = [
  INTRO_LESSON,
  MESOPOTAMIA_LESSON,
  INDUS_LESSON,
  CHINA_LESSON,
  EGYPT_LESSON,
];

export const LESSONS_BY_SLUG: Record<LessonSlug, LessonContent> = {
  introduction: INTRO_LESSON,
  mesopotamia: MESOPOTAMIA_LESSON,
  "indus-valley": INDUS_LESSON,
  "ancient-china": CHINA_LESSON,
  "ancient-egypt": EGYPT_LESSON,
};
