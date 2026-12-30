-- Reset all test/gameplay data for a fresh start while keeping:
--   1. public.achievements (12 static catalog rows)
--   2. Student: Mateo Dela Cruz (LRN: 109876543210)
--   3. Teacher: Elena Reyes (Instructor ID: INST-2026-001)
--
-- Run this in the Supabase SQL Editor whenever you want a clean slate.

BEGIN;

-- 1. Clear all student progress, quiz results, reflections, awards, and report logs
DELETE FROM public.quiz_answers;
DELETE FROM public.quiz_attempts;
DELETE FROM public.kai_reflections;
DELETE FROM public.student_achievements;
DELETE FROM public.lesson_progress;
DELETE FROM public.generated_reports;

-- 2. Remove any extra test users from public.users and auth.users
DELETE FROM public.users
WHERE COALESCE(lrn, '') <> '109876543210'
  AND COALESCE(instructor_id, '') <> 'INST-2026-001';

DELETE FROM auth.users
WHERE id NOT IN (
  SELECT id FROM public.users
  WHERE lrn = '109876543210'
     OR instructor_id = 'INST-2026-001'
);

COMMIT;

-- Note: Supabase blocks direct SQL deletes on `storage.objects`.
-- To also clear uploaded PDFs, go to Supabase Dashboard → Storage → `reports` → Empty bucket.
