import { evaluateAchievements } from "./achievementEngine";
import type {
  InstructorUser,
  QuizAttempt,
  QuizLessonSlug,
  StudentProgressRecord,
  StudentUser,
  TrailblazerMember,
} from "./types";

function buildMockAttempt(
  studentLrn: string,
  lessonSlug: QuizLessonSlug,
  correctCount: number,
  totalQuestions: number,
  completedAt: string,
  durationSeconds: number
): QuizAttempt {
  const answers = Array.from({ length: totalQuestions }, (_, idx) => {
    const isCorrect = idx < correctCount;
    return {
      questionId: `${lessonSlug}-q${idx + 1}`,
      selectedIndex: isCorrect ? 0 : 1,
      correctIndex: 0,
      isCorrect,
    };
  });
  return {
    id: `att-${studentLrn}-${lessonSlug}`,
    studentLrn,
    lessonSlug,
    answers,
    score: correctCount,
    totalQuestions,
    percentage: Math.round((correctCount / totalQuestions) * 100),
    durationSeconds,
    completedAt,
  };
}

function finalizeProgress(record: StudentProgressRecord): StudentProgressRecord {
  const { unlockedIds } = evaluateAchievements(record);
  const dates: StudentProgressRecord["achievementDates"] = { ...record.achievementDates };
  for (const id of unlockedIds) {
    if (!dates[id]) {
      dates[id] = "2026-12-10T09:00:00.000Z";
    }
  }
  return {
    ...record,
    unlockedAchievements: unlockedIds,
    achievementDates: dates,
  };
}

export const INITIAL_INSTRUCTORS: InstructorUser[] = [
  {
    id: "inst-1",
    role: "instructor",
    instructorId: "INST-2026-001",
    firstName: "Elena",
    middleName: "Santos",
    lastName: "Reyes",
    suffix: "",
    department: "Araling Panlipunan",
    subject: "Grade 8 World History",
    gender: "female",
    password: "password123",
    preferences: { defaultView: "desktop", defaultLayout: "card" },
    createdAt: "2026-08-15T08:00:00.000Z",
  },
  {
    id: "inst-2",
    role: "instructor",
    instructorId: "INST-2026-002",
    firstName: "Marco",
    middleName: "Diaz",
    lastName: "Villanueva",
    suffix: "Jr.",
    department: "Social Sciences",
    subject: "Grade 8 Araling Panlipunan",
    gender: "male",
    password: "password123",
    preferences: { defaultView: "desktop", defaultLayout: "rows" },
    createdAt: "2026-08-16T08:30:00.000Z",
  },
];

export const INITIAL_STUDENTS: StudentUser[] = [
  {
    id: "stu-1",
    role: "student",
    lrn: "109876543210",
    firstName: "Mateo",
    middleName: "Ramos",
    lastName: "Dela Cruz",
    suffix: "",
    section: "Section A",
    gender: "male",
    password: "password123",
    preferences: { defaultView: "desktop", defaultLayout: "card" },
    createdAt: "2026-11-01T08:00:00.000Z",
  },
  {
    id: "stu-2",
    role: "student",
    lrn: "109876543211",
    firstName: "Clarisse",
    middleName: "Mendoza",
    lastName: "Bautista",
    suffix: "",
    section: "Section A",
    gender: "female",
    password: "password123",
    preferences: { defaultView: "desktop", defaultLayout: "card" },
    createdAt: "2026-11-02T08:15:00.000Z",
  },
  {
    id: "stu-3",
    role: "student",
    lrn: "109876543212",
    firstName: "Alex",
    middleName: "Lim",
    lastName: "Soriano",
    suffix: "",
    section: "Section A",
    gender: "non-binary",
    password: "password123",
    preferences: { defaultView: "desktop", defaultLayout: "card" },
    createdAt: "2026-11-03T09:00:00.000Z",
  },
  {
    id: "stu-4",
    role: "student",
    lrn: "109876543213",
    firstName: "Sofia",
    middleName: "Cruz",
    lastName: "Navarro",
    suffix: "",
    section: "Section A",
    gender: "female",
    password: "password123",
    preferences: { defaultView: "desktop", defaultLayout: "rows" },
    createdAt: "2026-11-04T09:20:00.000Z",
  },
  {
    id: "stu-5",
    role: "student",
    lrn: "109876543214",
    firstName: "Gabriel",
    middleName: "Flores",
    lastName: "Magsaysay",
    suffix: "III",
    section: "Section A",
    gender: "male",
    password: "password123",
    preferences: { defaultView: "desktop", defaultLayout: "card" },
    createdAt: "2026-11-05T10:00:00.000Z",
  },
  {
    id: "stu-6",
    role: "student",
    lrn: "109876543215",
    firstName: "Sam",
    middleName: "Aquino",
    lastName: "Tolentino",
    suffix: "",
    section: "Section A",
    gender: "non-binary",
    password: "password123",
    preferences: { defaultView: "desktop", defaultLayout: "card" },
    createdAt: "2026-11-06T10:30:00.000Z",
  },
  {
    id: "stu-7",
    role: "student",
    lrn: "109876543216",
    firstName: "Bianca",
    middleName: "Torres",
    lastName: "Garcia",
    suffix: "",
    section: "Section A",
    gender: "female",
    password: "password123",
    preferences: { defaultView: "desktop", defaultLayout: "card" },
    createdAt: "2026-11-07T11:00:00.000Z",
  },
  {
    id: "stu-8",
    role: "student",
    lrn: "109876543217",
    firstName: "Rafael",
    middleName: "Ocampo",
    lastName: "Castillo",
    suffix: "",
    section: "Section A",
    gender: "male",
    password: "password123",
    preferences: { defaultView: "desktop", defaultLayout: "card" },
    createdAt: "2026-11-08T11:30:00.000Z",
  },
];

const RAW_PROGRESS: StudentProgressRecord[] = [
  // Fresh student (0% progress) — great for testing unlock progression from scratch
  {
    studentLrn: "109876543210",
    completedLessons: [],
    quizAttempts: {},
    reflections: {},
    unlockedAchievements: [],
    achievementDates: {},
  },
  // All 5 lessons completed, 100% perfect scores across all 4 quizzes (12/12 achievements)
  {
    studentLrn: "109876543211",
    completedLessons: [
      "introduction",
      "mesopotamia",
      "ancient-egypt",
      "indus-valley",
      "ancient-china",
    ],
    quizAttempts: {
      mesopotamia: buildMockAttempt("109876543211", "mesopotamia", 5, 5, "2026-12-01T10:00:00.000Z", 142),
      "ancient-egypt": buildMockAttempt("109876543211", "ancient-egypt", 5, 5, "2026-12-03T10:15:00.000Z", 136),
      "indus-valley": buildMockAttempt("109876543211", "indus-valley", 5, 5, "2026-12-06T14:20:00.000Z", 155),
      "ancient-china": buildMockAttempt("109876543211", "ancient-china", 5, 5, "2026-12-09T15:00:00.000Z", 128),
    },
    reflections: {
      mesopotamia: {
        id: "ref-1",
        studentLrn: "109876543211",
        lessonSlug: "mesopotamia",
        language: "en",
        responseText:
          "Writing in cuneiform allowed Mesopotamian cities to record laws, grain harvests, and trade agreements fairly across generations.",
        kaiFeedback:
          "Wonderful insight, Clarisse! Connecting cuneiform directly to lawmaking and trade shows how writing became the backbone of organized governance in Mesopotamia.",
        feedbackSource: "smart-fallback",
        submittedAt: "2026-12-01T09:50:00.000Z",
      },
      "ancient-egypt": {
        id: "ref-2",
        studentLrn: "109876543211",
        lessonSlug: "ancient-egypt",
        language: "en",
        responseText:
          "The predictable flooding of the Nile gave Egyptians fertile silt for farming and inspired their calendar and religion.",
        kaiFeedback:
          "Spot on! You connected geography to both agriculture and cultural beliefs—that is the exact historical cause-and-effect historians look for.",
        feedbackSource: "smart-fallback",
        submittedAt: "2026-12-03T10:05:00.000Z",
      },
    },
    unlockedAchievements: [],
    achievementDates: {},
  },
  // All 5 lessons completed, 80%+ on all quizzes (Honor Historian + Chronicle Conqueror)
  {
    studentLrn: "109876543212",
    completedLessons: [
      "introduction",
      "mesopotamia",
      "ancient-egypt",
      "indus-valley",
      "ancient-china",
    ],
    quizAttempts: {
      mesopotamia: buildMockAttempt("109876543212", "mesopotamia", 4, 5, "2026-12-02T09:30:00.000Z", 170),
      "ancient-egypt": buildMockAttempt("109876543212", "ancient-egypt", 5, 5, "2026-12-04T11:00:00.000Z", 145),
      "indus-valley": buildMockAttempt("109876543212", "indus-valley", 4, 5, "2026-12-07T13:10:00.000Z", 160),
      "ancient-china": buildMockAttempt("109876543212", "ancient-china", 4, 5, "2026-12-10T16:40:00.000Z", 180),
    },
    reflections: {
      "indus-valley": {
        id: "ref-3",
        studentLrn: "109876543212",
        lessonSlug: "indus-valley",
        language: "en",
        responseText:
          "Mohenjo-daro's grid streets and brick drainage systems show that public health and urban engineering mattered deeply even 4,000 years ago.",
        kaiFeedback:
          "Brilliant observation, Alex! Highlighting public sanitation as an early civic priority connects Indus Valley architecture directly to modern city planning.",
        feedbackSource: "smart-fallback",
        submittedAt: "2026-12-07T13:00:00.000Z",
      },
    },
    unlockedAchievements: [],
    achievementDates: {},
  },
  // Completed through Ancient China (4/5)
  {
    studentLrn: "109876543213",
    completedLessons: ["introduction", "mesopotamia", "indus-valley", "ancient-china"],
    quizAttempts: {
      mesopotamia: buildMockAttempt("109876543213", "mesopotamia", 4, 5, "2026-12-03T10:00:00.000Z", 182),
      "indus-valley": buildMockAttempt("109876543213", "indus-valley", 3, 5, "2026-12-06T10:30:00.000Z", 210),
      "ancient-china": buildMockAttempt("109876543213", "ancient-china", 4, 5, "2026-12-11T14:00:00.000Z", 190),
    },
    reflections: {
      introduction: {
        id: "ref-4",
        studentLrn: "109876543213",
        lessonSlug: "introduction",
        language: "fil",
        responseText:
          "Mahalaga ang mga ilog sa pag-usbong ng kabihasnan dahil dito nagmula ang tubig para sa sakahan, pagkain, at kalakalan ng mga tao.",
        kaiFeedback:
          "Napakahusay na repleksyon, Sofia! Malinaw mong naiugnay ang papel ng mga lambak-ilog sa agrikultura at pag-unlad ng sinaunang pamayanan.",
        feedbackSource: "smart-fallback",
        submittedAt: "2026-12-02T09:15:00.000Z",
      },
    },
    unlockedAchievements: [],
    achievementDates: {},
  },
  // Completed through Indus Valley (3/5)
  {
    studentLrn: "109876543214",
    completedLessons: ["introduction", "mesopotamia", "indus-valley"],
    quizAttempts: {
      mesopotamia: buildMockAttempt("109876543214", "mesopotamia", 5, 5, "2026-12-04T09:00:00.000Z", 150),
      "indus-valley": buildMockAttempt("109876543214", "indus-valley", 3, 5, "2026-12-08T11:20:00.000Z", 205),
    },
    reflections: {},
    unlockedAchievements: [],
    achievementDates: {},
  },
  // Completed through Mesopotamia (2/5), developing score
  {
    studentLrn: "109876543215",
    completedLessons: ["introduction", "mesopotamia"],
    quizAttempts: {
      mesopotamia: buildMockAttempt("109876543215", "mesopotamia", 3, 5, "2026-12-05T13:45:00.000Z", 220),
    },
    reflections: {
      mesopotamia: {
        id: "ref-5",
        studentLrn: "109876543215",
        lessonSlug: "mesopotamia",
        language: "en",
        responseText:
          "Hammurabi's Code is fascinating because having written laws publicly displayed meant people knew the rules of their city.",
        kaiFeedback:
          "Great thinking, Sam! Publicly inscribed laws marked a major shift toward accountability, even though punishments were strict by today's standards.",
        feedbackSource: "smart-fallback",
        submittedAt: "2026-12-05T13:30:00.000Z",
      },
    },
    unlockedAchievements: [],
    achievementDates: {},
  },
  // Completed Introduction + Mesopotamia with 100%
  {
    studentLrn: "109876543216",
    completedLessons: ["introduction", "mesopotamia"],
    quizAttempts: {
      mesopotamia: buildMockAttempt("109876543216", "mesopotamia", 5, 5, "2026-12-09T10:10:00.000Z", 132),
    },
    reflections: {},
    unlockedAchievements: [],
    achievementDates: {},
  },
  // Completed Introduction only (opened Mesopotamia, quiz not taken yet)
  {
    studentLrn: "109876543217",
    completedLessons: ["introduction"],
    openedLessons: ["introduction", "mesopotamia"],
    quizAttempts: {},
    reflections: {},
    unlockedAchievements: [],
    achievementDates: {},
  },
];

export const INITIAL_PROGRESS_MAP: Record<string, StudentProgressRecord> =
  Object.fromEntries(
    RAW_PROGRESS.map((record) => [record.studentLrn, finalizeProgress(record)])
  );

export const TRAILBLAZERS: TrailblazerMember[] = [
  {
    id: "tb-1",
    name: "Gabriel M. Cayanan",
    role: { en: "Project Contributor", fil: "Kontributor ng Proyekto" },
    bio: {
      en: "Ang GAB-i-gabing Puyat Researcher ng Pampanga",
      fil: "Ang GAB-i-gabing Puyat Researcher ng Pampanga",
    },
    photoUrl: "https://drive.google.com/thumbnail?id=1RSkckqoSyjRy4Oavl23XkWUi3D07ILky&sz=s4000",
    email: "gabrielmaniulitcayanan@gmail.com",
    linkedinUrl: "https://www.linkedin.com/in/gabriel-maniulit-cayanan",
    initials: "GC",
    accentBg: "#016180",
  },
  {
    id: "tb-2",
    name: "Micco Jay P. Cortez",
    role: { en: "Project Contributor", fil: "Kontributor ng Proyekto" },
    bio: {
      en: "Ang MICC-Overthinking Researcher ng Bulacan",
      fil: "Ang MICC-Overthinking Researcher ng Bulacan",
    },
    photoUrl: "https://drive.google.com/thumbnail?id=1VbWIbWqwzVjYs89a0Qbtr-Mjz3SfVttr&sz=s4000",
    email: "micco.cortez10@gmail.com",
    linkedinUrl: "https://www.linkedin.com/in/miroshein07",
    initials: "MC",
    accentBg: "#8C5C47",
  },
  {
    id: "tb-3",
    name: "Nina Marie T. Manansala",
    role: { en: "Project Contributor", fil: "Kontributor ng Proyekto" },
    bio: {
      en: "Ang MAUIE-ling Bookworm Researcher ng Pampanga",
      fil: "Ang MAUIE-ling Bookworm Researcher ng Pampanga",
    },
    photoUrl: "https://drive.google.com/thumbnail?id=155aPgkLHkG8wKLcZpzmYSYpiqaocbVku&sz=s4000",
    email: "ninatolentinomanansala@gmail.com",
    linkedinUrl: "https://www.linkedin.com/in/vinylsbynin/",
    initials: "NM",
    accentBg: "#B8843C",
  },
  {
    id: "tb-4",
    name: "Clarence P. Romance",
    role: { en: "Project Contributor", fil: "Kontributor ng Proyekto" },
    bio: {
      en: "Ang CLANG-GPT ProMax Researcher ng Bulacan",
      fil: "Ang CLANG-GPT ProMax Researcher ng Bulacan",
    },
    photoUrl: "https://drive.google.com/thumbnail?id=1GO0BHCBebEgZTcch3GzjhCu0l8hyfVTk&sz=s4000",
    email: "renzorance@gmail.com",
    linkedinUrl: "https://www.linkedin.com/in/clarence-romance-24b51a457",
    initials: "CR",
    accentBg: "#4A8CB0",
  },
];
