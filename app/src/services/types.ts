export type Language = "en" | "fil";
export type UserRole = "student" | "instructor";
export type Gender = "male" | "female" | "non-binary";
export type ViewMode = "desktop" | "mobile";
export type LayoutMode = "card" | "rows";
export type LangToggleStyle = "pill" | "icon";

export type LessonSlug =
  | "introduction"
  | "mesopotamia"
  | "ancient-egypt"
  | "indus-valley"
  | "ancient-china";

export type QuizLessonSlug = Exclude<LessonSlug, "introduction">;

export type AchievementId =
  | "complete-intro"
  | "complete-mesopotamia"
  | "complete-egypt"
  | "complete-indus"
  | "complete-china"
  | "perfect-mesopotamia"
  | "perfect-egypt"
  | "perfect-indus"
  | "perfect-china"
  | "complete-all-lessons"
  | "high-achiever-all"
  | "perfect-all-quizzes";

export interface LocalizedText {
  en: string;
  fil: string;
}

export interface UserPreferences {
  defaultView: ViewMode;
  defaultLayout: LayoutMode;
  langToggleStyle?: LangToggleStyle;
}

export interface BaseUser {
  id: string;
  role: UserRole;
  firstName: string;
  middleName: string;
  lastName: string;
  suffix: string;
  gender: Gender;
  password: string;
  preferences: UserPreferences;
  createdAt: string;
}

export interface StudentUser extends BaseUser {
  role: "student";
  lrn: string;
  section: string;
}

export interface InstructorUser extends BaseUser {
  role: "instructor";
  instructorId: string;
  department: string;
  subject: string;
}

export type AppUser = StudentUser | InstructorUser;

export interface PanoramaHotspot {
  id: string;
  yaw: number;
  pitch: number;
  title: LocalizedText;
  description: LocalizedText;
}

export interface PanoramaAsset {
  id: string;
  title: LocalizedText;
  caption: LocalizedText;
  panoCoolUrl: LocalizedText;
  themePreset: LessonSlug;
  hotspots: PanoramaHotspot[];
}

export interface SectionSpotlight {
  label: LocalizedText;
  term: string;
  meaning: LocalizedText;
}

export interface LessonKeyTerm {
  term: LocalizedText;
  definition: LocalizedText;
}

export interface LessonSection {
  id: string;
  heading: LocalizedText;
  spotlight?: SectionSpotlight;
  paragraphs: LocalizedText[];
  bullets?: LocalizedText[];
  keyTakeaway?: LocalizedText;
}

export interface IntroductionHighlights {
  lead: LocalizedText;
  points: LocalizedText[];
  closing?: LocalizedText;
}

export interface LessonContent {
  slug: LessonSlug;
  order: number;
  title: LocalizedText;
  subtitle: LocalizedText;
  era: LocalizedText;
  region: LocalizedText;
  estimatedMinutes: number;
  hasQuiz: boolean;
  introduction: LocalizedText;
  introductionHighlights?: IntroductionHighlights;
  objectives?: LocalizedText[];
  sections: LessonSection[];
  panoramas: PanoramaAsset[];
  summary?: LocalizedText[];
  keyTerms?: LessonKeyTerm[];
  references?: string[];
  kaiGuideQuestion: LocalizedText;
  accentColor: string;
}

export type KaiReaction = "happy" | "curious" | "wink" | "excited";

export interface KaiReflectionEntry {
  id: string;
  studentLrn: string;
  lessonSlug: LessonSlug;
  language: Language;
  responseText: string;
  kaiFeedback: string;
  kaiReaction?: KaiReaction;
  feedbackSource: "google-ai" | "groq" | "smart-fallback";
  feedbackModel?: string;
  submittedAt: string;
}

export interface QuizQuestion {
  id: string;
  prompt: LocalizedText;
  choices: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
  hint?: LocalizedText;
}

export interface QuizBank {
  lessonSlug: QuizLessonSlug;
  themeTitle: LocalizedText;
  themeTagline: LocalizedText;
  mechanicBadge: LocalizedText;
  questions: QuizQuestion[];
}

export interface QuizAnswerRecord {
  questionId: string;
  selectedIndex: number;
  correctIndex: number;
  isCorrect: boolean;
}

export interface QuizAttempt {
  id: string;
  studentLrn: string;
  lessonSlug: QuizLessonSlug;
  answers: QuizAnswerRecord[];
  score: number;
  totalQuestions: number;
  percentage: number;
  durationSeconds: number;
  completedAt: string;
}

export interface StudentProgressRecord {
  studentLrn: string;
  completedLessons: LessonSlug[];
  openedLessons?: LessonSlug[];
  quizAttempts: Partial<Record<QuizLessonSlug, QuizAttempt>>;
  reflections: Partial<Record<LessonSlug, KaiReflectionEntry>>;
  unlockedAchievements: AchievementId[];
  achievementDates: Partial<Record<AchievementId, string>>;
}

export interface AchievementDefinition {
  id: AchievementId;
  category: "completion" | "mastery" | "milestone";
  title: LocalizedText;
  description: LocalizedText;
  criteria: LocalizedText;
  iconName: string;
}

export interface TrailblazerMember {
  id: string;
  name: string;
  role: LocalizedText;
  bio: LocalizedText;
  email: string;
  linkedinUrl: string;
  initials: string;
  accentBg: string;
  photoUrl?: string;
}

export interface ServiceResult<T> {
  ok: boolean;
  data?: T;
  error?: string;
}
