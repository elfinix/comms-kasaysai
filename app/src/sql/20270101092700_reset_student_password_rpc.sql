-- Secure instructor-only RPC to reset a student's password in Supabase Auth
-- to the default formula: lowercase(last_name without spaces) + last 4 digits of LRN.
-- Runs as SECURITY DEFINER so service_role key is never exposed to the browser.

CREATE EXTENSION IF NOT EXISTS pgcrypto WITH SCHEMA extensions;

CREATE OR REPLACE FUNCTION public.reset_student_password(target_student_id uuid)
RETURNS text
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, auth, extensions
AS $$
DECLARE
  v_last_name text;
  v_lrn text;
  v_new_password text;
BEGIN
  -- Strictly restrict to authenticated instructors
  IF NOT public.is_instructor() THEN
    RAISE EXCEPTION 'Only instructors can reset student passwords.'
      USING ERRCODE = '42501';
  END IF;

  SELECT last_name, lrn
    INTO v_last_name, v_lrn
    FROM public.users
   WHERE id = target_student_id
     AND role = 'student';

  IF v_lrn IS NULL THEN
    RAISE EXCEPTION 'Student not found.'
      USING ERRCODE = 'P0002';
  END IF;

  v_new_password := lower(regexp_replace(coalesce(v_last_name, ''), '\s+', '', 'g')) || right(trim(v_lrn), 4);

  UPDATE auth.users
     SET encrypted_password = extensions.crypt(v_new_password, extensions.gen_salt('bf')),
         updated_at = now()
   WHERE id = target_student_id;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Student auth account not found.'
      USING ERRCODE = 'P0002';
  END IF;

  RETURN v_new_password;
END;
$$;

REVOKE ALL ON FUNCTION public.reset_student_password(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.reset_student_password(uuid) TO authenticated;
