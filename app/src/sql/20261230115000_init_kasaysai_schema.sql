-- =====================================================================
-- KASAYSAI — Supabase Database Schema, RLS, Storage & Seed Migration
-- Project: asugddvdiyszndfexyex
-- =====================================================================

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------
-- 1. public.users (linked 1:1 with auth.users)
--    Synthetic emails under the hood:
--      Student:    {lrn}@students.kasaysai.local
--      Instructor: {lowercase_instructor_id}@faculty.kasaysai.local
-- ---------------------------------------------------------------------
create table if not exists public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  role text not null check (role in ('student', 'instructor')),
  first_name text not null,
  middle_name text not null default '',
  last_name text not null,
  suffix text not null default '',
  gender text not null check (gender in ('male', 'female', 'non-binary')),

  -- Student fields
  lrn text unique,
  section text,

  -- Instructor fields
  instructor_id text unique,
  department text,
  subject text,

  -- User preferences
  pref_default_view text not null default 'desktop' check (pref_default_view in ('desktop', 'mobile')),
  pref_default_layout text not null default 'card' check (pref_default_layout in ('card', 'rows')),
  pref_lang_toggle_style text not null default 'pill' check (pref_lang_toggle_style in ('pill', 'icon')),

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint users_student_lrn_chk check (
    (role = 'student' and lrn is not null and lrn ~ '^[0-9]{12}$')
    or role = 'instructor'
  ),
  constraint users_instructor_id_chk check (
    (role = 'instructor' and instructor_id is not null and length(trim(instructor_id)) > 0)
    or role = 'student'
  )
);

-- Updated-at trigger helper
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_users_updated_at on public.users;
create trigger trg_users_updated_at
  before update on public.users
  for each row execute function public.set_updated_at();

-- Security-definer helper to avoid recursive RLS lookups on public.users
create or replace function public.is_instructor()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.users
    where id = auth.uid() and role = 'instructor'
  );
$$;

-- ---------------------------------------------------------------------
-- 2. public.achievements (12 static definitions mirrored for FK integrity)
-- ---------------------------------------------------------------------
create table if not exists public.achievements (
  id text primary key,
  sort_order integer not null,
  category text not null check (category in ('completion', 'mastery', 'milestone')),
  title_en text not null,
  title_fil text not null,
  description_en text not null,
  description_fil text not null,
  criteria_en text not null,
  criteria_fil text not null,
  icon_name text not null
);

-- ---------------------------------------------------------------------
-- 3. public.lesson_progress (tracks opened / Pending and completed)
-- ---------------------------------------------------------------------
create table if not exists public.lesson_progress (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.users(id) on delete cascade,
  lesson_slug text not null check (
    lesson_slug in ('introduction', 'mesopotamia', 'indus-valley', 'ancient-china', 'ancient-egypt')
  ),
  status text not null default 'opened' check (status in ('opened', 'completed')),
  opened_at timestamptz not null default now(),
  completed_at timestamptz,
  unique (student_id, lesson_slug)
);

create index if not exists idx_lesson_progress_student on public.lesson_progress(student_id);

-- ---------------------------------------------------------------------
-- 4. public.quiz_attempts (1 attempt per student per chapter quiz)
-- ---------------------------------------------------------------------
create table if not exists public.quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.users(id) on delete cascade,
  lesson_slug text not null check (
    lesson_slug in ('mesopotamia', 'indus-valley', 'ancient-china', 'ancient-egypt')
  ),
  score integer not null check (score >= 0),
  total_questions integer not null check (total_questions > 0),
  percentage integer not null check (percentage >= 0 and percentage <= 100),
  duration_seconds integer not null check (duration_seconds >= 0),
  completed_at timestamptz not null default now(),
  unique (student_id, lesson_slug)
);

create index if not exists idx_quiz_attempts_student on public.quiz_attempts(student_id);
create index if not exists idx_quiz_attempts_lesson on public.quiz_attempts(lesson_slug);

-- ---------------------------------------------------------------------
-- 5. public.quiz_answers (normalized item-level answers for analytics)
-- ---------------------------------------------------------------------
create table if not exists public.quiz_answers (
  id uuid primary key default gen_random_uuid(),
  attempt_id uuid not null references public.quiz_attempts(id) on delete cascade,
  question_id text not null,
  selected_index integer not null,
  correct_index integer not null,
  is_correct boolean not null,
  unique (attempt_id, question_id)
);

create index if not exists idx_quiz_answers_attempt on public.quiz_answers(attempt_id);
create index if not exists idx_quiz_answers_question on public.quiz_answers(question_id);

-- ---------------------------------------------------------------------
-- 6. public.kai_reflections (strictly 1 reflection per student per lesson)
-- ---------------------------------------------------------------------
create table if not exists public.kai_reflections (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.users(id) on delete cascade,
  lesson_slug text not null check (
    lesson_slug in ('introduction', 'mesopotamia', 'indus-valley', 'ancient-china', 'ancient-egypt')
  ),
  language text not null check (language in ('en', 'fil')),
  student_response text not null check (char_length(trim(student_response)) >= 50),
  kai_feedback text not null,
  kai_reaction text check (kai_reaction in ('happy', 'curious', 'wink', 'excited')),
  feedback_source text not null check (feedback_source in ('google-ai', 'groq', 'smart-fallback')),
  feedback_model text,
  submitted_at timestamptz not null default now(),
  unique (student_id, lesson_slug)
);

create index if not exists idx_kai_reflections_student on public.kai_reflections(student_id);

-- ---------------------------------------------------------------------
-- 7. public.student_achievements
-- ---------------------------------------------------------------------
create table if not exists public.student_achievements (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.users(id) on delete cascade,
  achievement_id text not null references public.achievements(id) on delete cascade,
  unlocked_at timestamptz not null default now(),
  unique (student_id, achievement_id)
);

create index if not exists idx_student_achievements_student on public.student_achievements(student_id);

-- ---------------------------------------------------------------------
-- 8. public.generated_reports (index for PDFs stored in `reports` bucket)
-- ---------------------------------------------------------------------
create table if not exists public.generated_reports (
  id uuid primary key default gen_random_uuid(),
  report_type text not null check (report_type in ('student-progress', 'instructor-cohort')),
  generated_by uuid not null references public.users(id) on delete cascade,
  student_id uuid references public.users(id) on delete set null,
  gender_filter text check (gender_filter in ('all', 'male', 'female', 'non-binary')),
  language text not null check (language in ('en', 'fil')),
  storage_path text not null unique,
  created_at timestamptz not null default now()
);

create index if not exists idx_generated_reports_by on public.generated_reports(generated_by);

-- =====================================================================
-- Row-Level Security (RLS)
-- =====================================================================
alter table public.users enable row level security;
alter table public.achievements enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.quiz_attempts enable row level security;
alter table public.quiz_answers enable row level security;
alter table public.kai_reflections enable row level security;
alter table public.student_achievements enable row level security;
alter table public.generated_reports enable row level security;

-- public.users
drop policy if exists "users_select_own_or_instructor" on public.users;
create policy "users_select_own_or_instructor" on public.users
  for select using (id = auth.uid() or public.is_instructor());

drop policy if exists "users_insert_own" on public.users;
create policy "users_insert_own" on public.users
  for insert with check (id = auth.uid());

drop policy if exists "users_update_own" on public.users;
create policy "users_update_own" on public.users
  for update using (id = auth.uid()) with check (id = auth.uid());

-- public.achievements (readable by all authenticated users)
drop policy if exists "achievements_read_all" on public.achievements;
create policy "achievements_read_all" on public.achievements
  for select using (true);

-- public.lesson_progress
drop policy if exists "lesson_progress_select" on public.lesson_progress;
create policy "lesson_progress_select" on public.lesson_progress
  for select using (student_id = auth.uid() or public.is_instructor());

drop policy if exists "lesson_progress_insert_own" on public.lesson_progress;
create policy "lesson_progress_insert_own" on public.lesson_progress
  for insert with check (student_id = auth.uid());

drop policy if exists "lesson_progress_update_own" on public.lesson_progress;
create policy "lesson_progress_update_own" on public.lesson_progress
  for update using (student_id = auth.uid()) with check (student_id = auth.uid());

-- public.quiz_attempts (insert-only for students; immutable once submitted)
drop policy if exists "quiz_attempts_select" on public.quiz_attempts;
create policy "quiz_attempts_select" on public.quiz_attempts
  for select using (student_id = auth.uid() or public.is_instructor());

drop policy if exists "quiz_attempts_insert_own" on public.quiz_attempts;
create policy "quiz_attempts_insert_own" on public.quiz_attempts
  for insert with check (student_id = auth.uid());

-- public.quiz_answers
drop policy if exists "quiz_answers_select" on public.quiz_answers;
create policy "quiz_answers_select" on public.quiz_answers
  for select using (
    exists (
      select 1 from public.quiz_attempts qa
      where qa.id = quiz_answers.attempt_id
        and (qa.student_id = auth.uid() or public.is_instructor())
    )
  );

drop policy if exists "quiz_answers_insert_own" on public.quiz_answers;
create policy "quiz_answers_insert_own" on public.quiz_answers
  for insert with check (
    exists (
      select 1 from public.quiz_attempts qa
      where qa.id = quiz_answers.attempt_id
        and qa.student_id = auth.uid()
    )
  );

-- public.kai_reflections (strictly 1 attempt per lesson: insert-only)
drop policy if exists "kai_reflections_select" on public.kai_reflections;
create policy "kai_reflections_select" on public.kai_reflections
  for select using (student_id = auth.uid() or public.is_instructor());

drop policy if exists "kai_reflections_insert_own" on public.kai_reflections;
create policy "kai_reflections_insert_own" on public.kai_reflections
  for insert with check (student_id = auth.uid());

-- public.student_achievements
drop policy if exists "student_achievements_select" on public.student_achievements;
create policy "student_achievements_select" on public.student_achievements
  for select using (student_id = auth.uid() or public.is_instructor());

drop policy if exists "student_achievements_insert_own" on public.student_achievements;
create policy "student_achievements_insert_own" on public.student_achievements
  for insert with check (student_id = auth.uid());

-- public.generated_reports
drop policy if exists "generated_reports_select" on public.generated_reports;
create policy "generated_reports_select" on public.generated_reports
  for select using (
    generated_by = auth.uid()
    or student_id = auth.uid()
    or public.is_instructor()
  );

drop policy if exists "generated_reports_insert_own" on public.generated_reports;
create policy "generated_reports_insert_own" on public.generated_reports
  for insert with check (generated_by = auth.uid());

-- =====================================================================
-- Storage Bucket: `reports` (private)
-- Path conventions:
--   student-reports/{student_id}/{timestamp}.pdf
--   instructor-reports/{instructor_id}/{timestamp}.pdf
-- =====================================================================
insert into storage.buckets (id, name, public)
values ('reports', 'reports', false)
on conflict (id) do nothing;

drop policy if exists "reports_select_policy" on storage.objects;
create policy "reports_select_policy" on storage.objects
  for select to authenticated
  using (
    bucket_id = 'reports'
    and (
      public.is_instructor()
      or (storage.foldername(name))[1] = 'student-reports'
         and (storage.foldername(name))[2] = auth.uid()::text
    )
  );

drop policy if exists "reports_insert_policy" on storage.objects;
create policy "reports_insert_policy" on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'reports'
    and (
      (
        (storage.foldername(name))[1] = 'student-reports'
        and (storage.foldername(name))[2] = auth.uid()::text
      )
      or (
        public.is_instructor()
        and (storage.foldername(name))[1] = 'instructor-reports'
        and (storage.foldername(name))[2] = auth.uid()::text
      )
    )
  );

-- =====================================================================
-- Seed: 12 KASAYSAI Achievements (in exact lesson order)
-- =====================================================================
insert into public.achievements
  (id, sort_order, category, title_en, title_fil, description_en, description_fil, criteria_en, criteria_fil, icon_name)
values
  ('complete-intro', 1, 'completion',
    'First Footstep', 'Unang Hakbang',
    'Completed A Civil Introduction and unlocked the ancient world.',
    'Natapos ang A Civil Introduction at nabuksan ang sinaunang mundo.',
    'Complete A Civil Introduction', 'Tapusin ang A Civil Introduction', 'Compass'),
  ('complete-mesopotamia', 2, 'completion',
    'Scribe of Sumer', 'Eskriba ng Sumer',
    'Explored the Fertile Crescent and finished the Mesopotamia quiz.',
    'Nagalugad ang Fertile Crescent at natapos ang pagsusulit sa Mesopotamia.',
    'Complete Marvels in Mesopotamia', 'Tapusin ang Marvels in Mesopotamia', 'ScrollText'),
  ('complete-indus', 3, 'completion',
    'Architect of Harappa', 'Arkitekto ng Harappa',
    'Uncovered Harappan city grids and finished the Indus Valley quiz.',
    'Natuklasan ang mga lungsod ng Harappa at natapos ang pagsusulit sa Lambak Indus.',
    'Complete Revolutionary Indus Valley', 'Tapusin ang Revolutionary Indus Valley', 'Landmark'),
  ('complete-china', 4, 'completion',
    'Steward of Yellow Flow', 'Tagapangalaga ng Huang He',
    'Explored the Huang He river valley and finished the Ancient China quiz.',
    'Nagalugad ang lambak ng Ilog Huang He at natapos ang pagsusulit sa Sinaunang Tsina.',
    'Complete Across Ancient China', 'Tapusin ang Across Ancient China', 'Crown'),
  ('complete-egypt', 5, 'completion',
    'Navigator of the Nile', 'Manlalakbay ng Nilo',
    'Journeyed across the pyramids and finished the Ancient Egypt quiz.',
    'Naglakbay sa mga piramide at natapos ang pagsusulit sa Sinaunang Ehipto.',
    'Complete Ancient Egypt and Beyond', 'Tapusin ang Ancient Egypt and Beyond', 'Sun'),
  ('perfect-mesopotamia', 6, 'mastery',
    'Cuneiform Master', 'Dalubhasa sa Cuneiform',
    'Achieved a 100% perfect score on the Mesopotamia quiz.',
    'Nakakuha ng perpektong 100% na marka sa pagsusulit ng Mesopotamia.',
    'Score 100% on Mesopotamia quiz', 'Makakuha ng 100% sa pagsusulit ng Mesopotamia', 'Award'),
  ('perfect-indus', 7, 'mastery',
    'Citadel Virtuoso', 'Pantas ng Citadel',
    'Achieved a 100% perfect score on the Indus Valley quiz.',
    'Nakakuha ng perpektong 100% na marka sa pagsusulit ng Lambak Indus.',
    'Score 100% on Indus Valley quiz', 'Makakuha ng 100% sa pagsusulit ng Lambak Indus', 'ShieldCheck'),
  ('perfect-china', 8, 'mastery',
    'Loess Warden', 'Bantay ng Loess',
    'Achieved a 100% perfect score on the Ancient China quiz.',
    'Nakakuha ng perpektong 100% na marka sa pagsusulit ng Sinaunang Tsina.',
    'Score 100% on Ancient China quiz', 'Makakuha ng 100% sa pagsusulit ng Sinaunang Tsina', 'Sparkles'),
  ('perfect-egypt', 9, 'mastery',
    'Pharaoh''s Scholar', 'Iskolar ng Paraon',
    'Achieved a 100% perfect score on the Ancient Egypt quiz.',
    'Nakakuha ng perpektong 100% na marka sa pagsusulit ng Sinaunang Ehipto.',
    'Score 100% on Ancient Egypt quiz', 'Makakuha ng 100% sa pagsusulit ng Sinaunang Ehipto', 'Star'),
  ('complete-all-lessons', 10, 'milestone',
    'Chronicle Conqueror', 'Manlulupig ng Kasaysayan',
    'Completed all 5 KASAYSAI lessons from Introduction to Ancient Egypt.',
    'Natapos ang lahat ng 5 aralin sa KASAYSAI mula Panimula hanggang Sinaunang Ehipto.',
    'Complete all 5 lessons', 'Tapusin ang lahat ng 5 aralin', 'Trophy'),
  ('high-achiever-all', 11, 'milestone',
    'Honored Historian', 'Marangal na Mananalaysay',
    'Scored at least 75% or above on every civilization quiz.',
    'Nakakuha ng hindi bababa sa 75% o higit pa sa lahat ng pagsusulit.',
    'Score 75%+ on all 4 quizzes', 'Makakuha ng 75%+ sa lahat ng 4 na pagsusulit', 'Medal'),
  ('perfect-all-quizzes', 12, 'milestone',
    'Grand Master of KASAYSAI', 'Dakilang Pantas ng KASAYSAI',
    'Achieved a flawless 100% score across all four ancient civilization quizzes.',
    'Nakakuha ng walang kapintasang 100% sa lahat ng apat na pagsusulit ng sinaunang kabihasnan.',
    'Score 100% on all 4 quizzes (also awards Honored Historian)',
    'Makakuha ng 100% sa lahat ng 4 na pagsusulit (kasama ang Honored Historian)', 'Gem')
on conflict (id) do update set
  sort_order = excluded.sort_order,
  category = excluded.category,
  title_en = excluded.title_en,
  title_fil = excluded.title_fil,
  description_en = excluded.description_en,
  description_fil = excluded.description_fil,
  criteria_en = excluded.criteria_en,
  criteria_fil = excluded.criteria_fil,
  icon_name = excluded.icon_name;
