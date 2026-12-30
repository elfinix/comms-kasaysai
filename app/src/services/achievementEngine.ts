import type {
  AchievementDefinition,
  AchievementId,
  LessonSlug,
  QuizLessonSlug,
  StudentProgressRecord,
} from "./types";

export const LESSON_ORDER: LessonSlug[] = [
  "introduction",
  "mesopotamia",
  "indus-valley",
  "ancient-china",
  "ancient-egypt",
];

export const QUIZ_LESSONS: QuizLessonSlug[] = [
  "mesopotamia",
  "indus-valley",
  "ancient-china",
  "ancient-egypt",
];

export const ACHIEVEMENTS: AchievementDefinition[] = [
  {
    id: "complete-intro",
    category: "completion",
    title: { en: "First Footstep", fil: "Unang Hakbang" },
    description: {
      en: "Completed A Civil Introduction and unlocked the ancient world.",
      fil: "Natapos ang A Civil Introduction at nabuksan ang sinaunang mundo.",
    },
    criteria: {
      en: "Complete A Civil Introduction",
      fil: "Tapusin ang A Civil Introduction",
    },
    iconName: "Compass",
  },
  {
    id: "complete-mesopotamia",
    category: "completion",
    title: { en: "Scribe of Sumer", fil: "Eskriba ng Sumer" },
    description: {
      en: "Explored the Fertile Crescent and finished the Mesopotamia quiz.",
      fil: "Nagalugad ang Fertile Crescent at natapos ang pagsusulit sa Mesopotamia.",
    },
    criteria: {
      en: "Complete Marvels in Mesopotamia",
      fil: "Tapusin ang Marvels in Mesopotamia",
    },
    iconName: "ScrollText",
  },
  {
    id: "complete-indus",
    category: "completion",
    title: { en: "Architect of Harappa", fil: "Arkitekto ng Harappa" },
    description: {
      en: "Uncovered Harappan city grids and finished the Indus Valley quiz.",
      fil: "Natuklasan ang mga lungsod ng Harappa at natapos ang pagsusulit sa Lambak Indus.",
    },
    criteria: {
      en: "Complete Revolutionary Indus Valley",
      fil: "Tapusin ang Revolutionary Indus Valley",
    },
    iconName: "Landmark",
  },
  {
    id: "complete-china",
    category: "completion",
    title: { en: "Steward of Yellow Flow", fil: "Tagapangalaga ng Huang He" },
    description: {
      en: "Explored the Huang He river valley and finished the Ancient China quiz.",
      fil: "Nagalugad ang lambak ng Ilog Huang He at natapos ang pagsusulit sa Sinaunang Tsina.",
    },
    criteria: {
      en: "Complete Across Ancient China",
      fil: "Tapusin ang Across Ancient China",
    },
    iconName: "Crown",
  },
  {
    id: "complete-egypt",
    category: "completion",
    title: { en: "Navigator of the Nile", fil: "Manlalakbay ng Nilo" },
    description: {
      en: "Journeyed across the pyramids and finished the Ancient Egypt quiz.",
      fil: "Naglakbay sa mga piramide at natapos ang pagsusulit sa Sinaunang Ehipto.",
    },
    criteria: {
      en: "Complete Ancient Egypt and Beyond",
      fil: "Tapusin ang Ancient Egypt and Beyond",
    },
    iconName: "Sun",
  },
  {
    id: "perfect-mesopotamia",
    category: "mastery",
    title: { en: "Cuneiform Master", fil: "Dalubhasa sa Cuneiform" },
    description: {
      en: "Achieved a 100% perfect score on the Mesopotamia quiz.",
      fil: "Nakakuha ng perpektong 100% na marka sa pagsusulit ng Mesopotamia.",
    },
    criteria: {
      en: "Score 100% on Mesopotamia quiz",
      fil: "Makakuha ng 100% sa pagsusulit ng Mesopotamia",
    },
    iconName: "Award",
  },
  {
    id: "perfect-indus",
    category: "mastery",
    title: { en: "Citadel Virtuoso", fil: "Pantas ng Citadel" },
    description: {
      en: "Achieved a 100% perfect score on the Indus Valley quiz.",
      fil: "Nakakuha ng perpektong 100% na marka sa pagsusulit ng Lambak Indus.",
    },
    criteria: {
      en: "Score 100% on Indus Valley quiz",
      fil: "Makakuha ng 100% sa pagsusulit ng Lambak Indus",
    },
    iconName: "ShieldCheck",
  },
  {
    id: "perfect-china",
    category: "mastery",
    title: { en: "Loess Warden", fil: "Bantay ng Loess" },
    description: {
      en: "Achieved a 100% perfect score on the Ancient China quiz.",
      fil: "Nakakuha ng perpektong 100% na marka sa pagsusulit ng Sinaunang Tsina.",
    },
    criteria: {
      en: "Score 100% on Ancient China quiz",
      fil: "Makakuha ng 100% sa pagsusulit ng Sinaunang Tsina",
    },
    iconName: "Sparkles",
  },
  {
    id: "perfect-egypt",
    category: "mastery",
    title: { en: "Pharaoh's Scholar", fil: "Iskolar ng Paraon" },
    description: {
      en: "Achieved a 100% perfect score on the Ancient Egypt quiz.",
      fil: "Nakakuha ng perpektong 100% na marka sa pagsusulit ng Sinaunang Ehipto.",
    },
    criteria: {
      en: "Score 100% on Ancient Egypt quiz",
      fil: "Makakuha ng 100% sa pagsusulit ng Sinaunang Ehipto",
    },
    iconName: "Star",
  },
  {
    id: "complete-all-lessons",
    category: "milestone",
    title: { en: "Chronicle Conqueror", fil: "Manlulupig ng Kasaysayan" },
    description: {
      en: "Completed all 5 KASAYSAI lessons from Introduction to Ancient Egypt.",
      fil: "Natapos ang lahat ng 5 aralin sa KASAYSAI mula Panimula hanggang Sinaunang Ehipto.",
    },
    criteria: {
      en: "Complete all 5 lessons",
      fil: "Tapusin ang lahat ng 5 aralin",
    },
    iconName: "Trophy",
  },
  {
    id: "high-achiever-all",
    category: "milestone",
    title: { en: "Honored Historian", fil: "Marangal na Mananalaysay" },
    description: {
      en: "Scored at least 75% or above on every civilization quiz.",
      fil: "Nakakuha ng hindi bababa sa 75% o higit pa sa lahat ng pagsusulit.",
    },
    criteria: {
      en: "Score 75%+ on all 4 quizzes",
      fil: "Makakuha ng 75%+ sa lahat ng 4 na pagsusulit",
    },
    iconName: "Medal",
  },
  {
    id: "perfect-all-quizzes",
    category: "milestone",
    title: { en: "Grand Master of KASAYSAI", fil: "Dakilang Pantas ng KASAYSAI" },
    description: {
      en: "Achieved a flawless 100% score across all four ancient civilization quizzes.",
      fil: "Nakakuha ng walang kapintasang 100% sa lahat ng apat na pagsusulit ng sinaunang kabihasnan.",
    },
    criteria: {
      en: "Score 100% on all 4 quizzes (also awards Honored Historian)",
      fil: "Makakuha ng 100% sa lahat ng 4 na pagsusulit (kasama ang Honored Historian)",
    },
    iconName: "Gem",
  },
];

export function evaluateAchievements(progress: StudentProgressRecord): {
  unlockedIds: AchievementId[];
  newlyUnlockedIds: AchievementId[];
} {
  const earned = new Set<AchievementId>(progress.unlockedAchievements);
  const previous = new Set<AchievementId>(progress.unlockedAchievements);

  const hasLesson = (slug: LessonSlug) => progress.completedLessons.includes(slug);
  const getPct = (slug: QuizLessonSlug) => progress.quizAttempts[slug]?.percentage;

  if (hasLesson("introduction")) earned.add("complete-intro");
  if (hasLesson("mesopotamia")) earned.add("complete-mesopotamia");
  if (hasLesson("ancient-egypt")) earned.add("complete-egypt");
  if (hasLesson("indus-valley")) earned.add("complete-indus");
  if (hasLesson("ancient-china")) earned.add("complete-china");

  if (getPct("mesopotamia") === 100) earned.add("perfect-mesopotamia");
  if (getPct("ancient-egypt") === 100) earned.add("perfect-egypt");
  if (getPct("indus-valley") === 100) earned.add("perfect-indus");
  if (getPct("ancient-china") === 100) earned.add("perfect-china");

  if (LESSON_ORDER.every((slug) => hasLesson(slug))) {
    earned.add("complete-all-lessons");
  }

  const allQuizzesDone = QUIZ_LESSONS.every((slug) => getPct(slug) !== undefined);
  if (allQuizzesDone) {
    const allPerfect = QUIZ_LESSONS.every((slug) => getPct(slug) === 100);
    const allAtLeast75 = QUIZ_LESSONS.every((slug) => (getPct(slug) ?? 0) >= 75);

    if (allPerfect) {
      earned.add("perfect-all-quizzes");
      earned.add("high-achiever-all");
    } else if (allAtLeast75) {
      earned.add("high-achiever-all");
    }
  }

  const unlockedIds = ACHIEVEMENTS.map((a) => a.id).filter((id) => earned.has(id));
  const newlyUnlockedIds = unlockedIds.filter((id) => !previous.has(id));

  return { unlockedIds, newlyUnlockedIds };
}

export function isLessonUnlocked(
  slug: LessonSlug,
  completedLessons: LessonSlug[]
): boolean {
  const idx = LESSON_ORDER.indexOf(slug);
  if (idx <= 0) return true;
  const previousSlug = LESSON_ORDER[idx - 1];
  return completedLessons.includes(previousSlug);
}

export function getNextLessonSlug(slug: LessonSlug): LessonSlug | null {
  const idx = LESSON_ORDER.indexOf(slug);
  if (idx < 0 || idx >= LESSON_ORDER.length - 1) return null;
  return LESSON_ORDER[idx + 1];
}

export function getCurrentActiveLesson(completedLessons: LessonSlug[]): LessonSlug | null {
  for (const slug of LESSON_ORDER) {
    if (!completedLessons.includes(slug)) {
      return slug;
    }
  }
  return null;
}
