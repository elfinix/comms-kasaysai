/**
 * Prepared Supabase integration configuration.
 * Currently, KASAYSAI runs against in-memory mock data (`mockdata.ts`).
 * Once Supabase tables and RLS policies are provisioned, install `@supabase/supabase-js`
 * and export `createClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.anonKey)` from here.
 */

export const SUPABASE_CONFIG = {
  url: (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim() ?? "",
  anonKey: (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim() ?? "",
};

export const isSupabaseConfigured = Boolean(
  SUPABASE_CONFIG.url && SUPABASE_CONFIG.anonKey
);

export const SUPABASE_TABLES = {
  students: "students",
  instructors: "instructors",
  lessonProgress: "lesson_progress",
  quizAttempts: "quiz_attempts",
  kaiReflections: "kai_reflections",
  studentAchievements: "student_achievements",
} as const;
