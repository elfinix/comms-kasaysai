import type {
  AchievementId,
  KaiReaction,
  KaiReflectionEntry,
  Language,
  LessonSlug,
  QuizAttempt,
  QuizLessonSlug,
  StudentProgressRecord,
  StudentUser,
} from "../types";
import { supabase, SUPABASE_TABLES } from "./supabaseClient";

interface DbLessonProgress {
  student_id: string;
  lesson_slug: LessonSlug;
  status: "opened" | "completed";
}

interface DbQuizAttempt {
  id: string;
  student_id: string;
  lesson_slug: QuizLessonSlug;
  score: number;
  total_questions: number;
  percentage: number;
  duration_seconds: number;
  completed_at: string;
}

interface DbQuizAnswer {
  attempt_id: string;
  question_id: string;
  selected_index: number;
  correct_index: number;
  is_correct: boolean;
}

interface DbReflection {
  id: string;
  student_id: string;
  lesson_slug: LessonSlug;
  language: Language;
  student_response: string;
  kai_feedback: string;
  kai_reaction: KaiReaction | null;
  feedback_source: "google-ai" | "groq" | "smart-fallback";
  feedback_model: string | null;
  submitted_at: string;
}

interface DbStudentAchievement {
  student_id: string;
  achievement_id: AchievementId;
  unlocked_at: string;
}

function createEmptyRecord(lrn: string): StudentProgressRecord {
  return {
    studentLrn: lrn,
    completedLessons: [],
    openedLessons: [],
    quizAttempts: {},
    reflections: {},
    unlockedAchievements: [],
    achievementDates: {},
  };
}

/**
 * Fetches full progress records for the given list of students
 * (a single student for Student role, or entire cohort for Instructor role).
 */
export async function fetchProgressMapFromDb(
  students: StudentUser[]
): Promise<Record<string, StudentProgressRecord>> {
  if (!supabase || students.length === 0) return {};

  const idToLrn = new Map<string, string>();
  const map: Record<string, StudentProgressRecord> = {};
  students.forEach((s) => {
    idToLrn.set(s.id, s.lrn);
    map[s.lrn] = createEmptyRecord(s.lrn);
  });

  const ids = students.map((s) => s.id);

  const [lpRes, qaRes, refRes, achRes] = await Promise.all([
    supabase
      .from(SUPABASE_TABLES.lessonProgress)
      .select("student_id, lesson_slug, status")
      .in("student_id", ids),
    supabase
      .from(SUPABASE_TABLES.quizAttempts)
      .select("*")
      .in("student_id", ids),
    supabase
      .from(SUPABASE_TABLES.kaiReflections)
      .select("*")
      .in("student_id", ids),
    supabase
      .from(SUPABASE_TABLES.studentAchievements)
      .select("student_id, achievement_id, unlocked_at")
      .in("student_id", ids),
  ]);

  // Fetch normalized quiz_answers for loaded attempts
  const attempts = (qaRes.data ?? []) as DbQuizAttempt[];
  const attemptIds = attempts.map((a) => a.id);
  const answersByAttempt = new Map<string, DbQuizAnswer[]>();

  if (attemptIds.length > 0) {
    const ansRes = await supabase
      .from(SUPABASE_TABLES.quizAnswers)
      .select("*")
      .in("attempt_id", attemptIds);
    ((ansRes.data ?? []) as DbQuizAnswer[]).forEach((ans) => {
      const list = answersByAttempt.get(ans.attempt_id) ?? [];
      list.push(ans);
      answersByAttempt.set(ans.attempt_id, list);
    });
  }

  ((lpRes.data ?? []) as DbLessonProgress[]).forEach((row) => {
    const lrn = idToLrn.get(row.student_id);
    if (!lrn || !map[lrn]) return;
    if (!map[lrn].openedLessons!.includes(row.lesson_slug)) {
      map[lrn].openedLessons!.push(row.lesson_slug);
    }
    if (
      row.status === "completed" &&
      !map[lrn].completedLessons.includes(row.lesson_slug)
    ) {
      map[lrn].completedLessons.push(row.lesson_slug);
    }
  });

  attempts.forEach((row) => {
    const lrn = idToLrn.get(row.student_id);
    if (!lrn || !map[lrn]) return;
    const ansRows = answersByAttempt.get(row.id) ?? [];
    map[lrn].quizAttempts[row.lesson_slug] = {
      id: row.id,
      studentLrn: lrn,
      lessonSlug: row.lesson_slug,
      answers: ansRows.map((a) => ({
        questionId: a.question_id,
        selectedIndex: a.selected_index,
        correctIndex: a.correct_index,
        isCorrect: a.is_correct,
      })),
      score: row.score,
      totalQuestions: row.total_questions,
      percentage: row.percentage,
      durationSeconds: row.duration_seconds,
      completedAt: row.completed_at,
    };
  });

  ((refRes.data ?? []) as DbReflection[]).forEach((row) => {
    const lrn = idToLrn.get(row.student_id);
    if (!lrn || !map[lrn]) return;
    map[lrn].reflections[row.lesson_slug] = {
      id: row.id,
      studentLrn: lrn,
      lessonSlug: row.lesson_slug,
      language: row.language,
      responseText: row.student_response,
      kaiFeedback: row.kai_feedback,
      kaiReaction: row.kai_reaction ?? undefined,
      feedbackSource: row.feedback_source,
      feedbackModel: row.feedback_model ?? undefined,
      submittedAt: row.submitted_at,
    };
  });

  ((achRes.data ?? []) as DbStudentAchievement[]).forEach((row) => {
    const lrn = idToLrn.get(row.student_id);
    if (!lrn || !map[lrn]) return;
    if (!map[lrn].unlockedAchievements.includes(row.achievement_id)) {
      map[lrn].unlockedAchievements.push(row.achievement_id);
    }
    map[lrn].achievementDates[row.achievement_id] = row.unlocked_at;
  });

  return map;
}

export async function recordLessonOpenedInDb(
  studentId: string,
  lessonSlug: LessonSlug
): Promise<void> {
  if (!supabase) return;
  await supabase
    .from(SUPABASE_TABLES.lessonProgress)
    .upsert(
      { student_id: studentId, lesson_slug: lessonSlug, status: "opened" },
      { onConflict: "student_id,lesson_slug", ignoreDuplicates: true }
    );
}

export async function recordLessonCompletedInDb(
  studentId: string,
  lessonSlug: LessonSlug
): Promise<void> {
  if (!supabase) return;
  await supabase.from(SUPABASE_TABLES.lessonProgress).upsert(
    {
      student_id: studentId,
      lesson_slug: lessonSlug,
      status: "completed",
      completed_at: new Date().toISOString(),
    },
    { onConflict: "student_id,lesson_slug" }
  );
}

export async function insertQuizAttemptInDb(
  studentId: string,
  attempt: QuizAttempt
): Promise<void> {
  if (!supabase) return;

  const { data: inserted, error } = await supabase
    .from(SUPABASE_TABLES.quizAttempts)
    .insert({
      student_id: studentId,
      lesson_slug: attempt.lessonSlug,
      score: attempt.score,
      total_questions: attempt.totalQuestions,
      percentage: attempt.percentage,
      duration_seconds: attempt.durationSeconds,
      completed_at: attempt.completedAt,
    })
    .select("id")
    .single();

  if (error || !inserted) return;

  const answerRows = attempt.answers.map((a) => ({
    attempt_id: inserted.id as string,
    question_id: a.questionId,
    selected_index: a.selectedIndex,
    correct_index: a.correctIndex,
    is_correct: a.isCorrect,
  }));

  if (answerRows.length > 0) {
    await supabase.from(SUPABASE_TABLES.quizAnswers).insert(answerRows);
  }
}

export async function insertReflectionInDb(
  studentId: string,
  entry: KaiReflectionEntry
): Promise<void> {
  if (!supabase) return;
  await supabase.from(SUPABASE_TABLES.kaiReflections).insert({
    student_id: studentId,
    lesson_slug: entry.lessonSlug,
    language: entry.language,
    student_response: entry.responseText,
    kai_feedback: entry.kaiFeedback,
    kai_reaction: entry.kaiReaction ?? null,
    feedback_source: entry.feedbackSource,
    feedback_model: entry.feedbackModel ?? null,
    submitted_at: entry.submittedAt,
  });
}

export async function insertAchievementsInDb(
  studentId: string,
  achievementIds: AchievementId[]
): Promise<void> {
  if (!supabase || achievementIds.length === 0) return;
  const now = new Date().toISOString();
  await supabase.from(SUPABASE_TABLES.studentAchievements).upsert(
    achievementIds.map((id) => ({
      student_id: studentId,
      achievement_id: id,
      unlocked_at: now,
    })),
    { onConflict: "student_id,achievement_id", ignoreDuplicates: true }
  );
}
