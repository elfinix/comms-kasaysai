import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export const SUPABASE_CONFIG = {
  url: (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim() ?? "",
  publishableKey:
    (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined)?.trim() ??
    "",
} as const;

export const isSupabaseConfigured = Boolean(
  SUPABASE_CONFIG.url && SUPABASE_CONFIG.publishableKey
);

/**
 * Single browser-safe Supabase client initialized with the Publishable Key only.
 * Never place or import the Secret Key in client-side code.
 */
export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.publishableKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;

export const SUPABASE_TABLES = {
  users: "users",
  achievements: "achievements",
  lessonProgress: "lesson_progress",
  quizAttempts: "quiz_attempts",
  quizAnswers: "quiz_answers",
  kaiReflections: "kai_reflections",
  studentAchievements: "student_achievements",
  generatedReports: "generated_reports",
} as const;

export const REPORTS_BUCKET = "reports";

/** Synthetic Auth email helpers so LRN / Instructor ID stay the visible login UX. */
export function studentSyntheticEmail(lrn: string): string {
  return `${lrn.trim()}@students.kasaysai.local`;
}

export function instructorSyntheticEmail(instructorId: string): string {
  return `${instructorId.trim().toLowerCase()}@faculty.kasaysai.local`;
}

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Distinguishes real Supabase Auth UUIDs from local mock IDs (`stu-1`, `inst-1`). */
export function isSupabaseUuid(value: string): boolean {
  return UUID_REGEX.test(value);
}
