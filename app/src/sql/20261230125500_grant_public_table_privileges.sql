-- Grant API role privileges on public schema tables.
-- Row-Level Security (RLS) policies remain strictly enforced for anon & authenticated.

GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;

-- Public catalog table (read-only for clients)
GRANT SELECT ON TABLE public.achievements TO anon, authenticated;

-- Authenticated user-scoped tables (governed by RLS policies)
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE
  public.users,
  public.lesson_progress,
  public.quiz_attempts,
  public.quiz_answers,
  public.kai_reflections,
  public.student_achievements,
  public.generated_reports
TO authenticated;

GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO authenticated;

-- Service role (server-side scripts / Edge Functions)
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO service_role;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO service_role;
