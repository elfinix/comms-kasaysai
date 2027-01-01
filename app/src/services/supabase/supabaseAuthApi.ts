import type {
  AppUser,
  Gender,
  InstructorUser,
  ServiceResult,
  StudentUser,
  UserPreferences,
} from "../types";
import {
  instructorSyntheticEmail,
  studentSyntheticEmail,
  supabase,
  SUPABASE_TABLES,
} from "./supabaseClient";
import {
  mapInstructorRow,
  mapStudentRow,
  type DbUserRow,
} from "./supabaseMappers";

export interface StudentSignupInput {
  firstName: string;
  middleName: string;
  lastName: string;
  suffix: string;
  lrn: string;
  section: string;
  gender: Gender;
  password: string;
}

export interface InstructorSignupInput {
  firstName: string;
  middleName: string;
  lastName: string;
  suffix: string;
  instructorId: string;
  department: string;
  subject: string;
  gender: Gender;
  password: string;
}

export interface ProfileUpdateInput {
  firstName: string;
  middleName: string;
  lastName: string;
  suffix: string;
  gender: Gender;
  department?: string;
}

export async function fetchUserProfileById(
  userId: string
): Promise<AppUser | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from(SUPABASE_TABLES.users)
    .select("*")
    .eq("id", userId)
    .maybeSingle();

  if (error || !data) return null;
  const row = data as DbUserRow;
  return row.role === "student" ? mapStudentRow(row) : mapInstructorRow(row);
}

export async function fetchAllStudentsFromDb(): Promise<StudentUser[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from(SUPABASE_TABLES.users)
    .select("*")
    .eq("role", "student")
    .order("last_name", { ascending: true });

  if (error || !data) return [];
  return (data as DbUserRow[]).map(mapStudentRow);
}

export async function signInStudentWithSupabase(
  lrn: string,
  password: string
): Promise<ServiceResult<StudentUser>> {
  if (!supabase) return { ok: false, error: "Supabase is not configured." };

  const { data, error } = await supabase.auth.signInWithPassword({
    email: studentSyntheticEmail(lrn),
    password,
  });

  if (error || !data.user) {
    return { ok: false, error: "Invalid LRN or password." };
  }

  const profile = await fetchUserProfileById(data.user.id);
  if (!profile || profile.role !== "student") {
    await supabase.auth.signOut();
    return { ok: false, error: "Student profile not found." };
  }
  return { ok: true, data: profile };
}

export async function signInInstructorWithSupabase(
  instructorId: string,
  password: string
): Promise<ServiceResult<InstructorUser>> {
  if (!supabase) return { ok: false, error: "Supabase is not configured." };

  const { data, error } = await supabase.auth.signInWithPassword({
    email: instructorSyntheticEmail(instructorId),
    password,
  });

  if (error || !data.user) {
    return { ok: false, error: "Invalid Instructor ID or password." };
  }

  const profile = await fetchUserProfileById(data.user.id);
  if (!profile || profile.role !== "instructor") {
    await supabase.auth.signOut();
    return { ok: false, error: "Instructor profile not found." };
  }
  return { ok: true, data: profile };
}

export async function signUpStudentWithSupabase(
  payload: StudentSignupInput
): Promise<ServiceResult<StudentUser>> {
  if (!supabase) return { ok: false, error: "Supabase is not configured." };

  const { data, error } = await supabase.auth.signUp({
    email: studentSyntheticEmail(payload.lrn),
    password: payload.password,
  });

  if (error || !data.user) {
    return {
      ok: false,
      error: error?.message.includes("already")
        ? "An account with this LRN already exists."
        : error?.message ?? "Unable to create student account.",
    };
  }

  const { data: inserted, error: insertError } = await supabase
    .from(SUPABASE_TABLES.users)
    .insert({
      id: data.user.id,
      role: "student",
      first_name: payload.firstName.trim(),
      middle_name: payload.middleName.trim(),
      last_name: payload.lastName.trim(),
      suffix: payload.suffix.trim(),
      gender: payload.gender,
      lrn: payload.lrn.trim(),
      section: payload.section.trim() || "Section A",
    })
    .select("*")
    .single();

  if (insertError || !inserted) {
    return {
      ok: false,
      error: insertError?.message ?? "Failed to save student profile.",
    };
  }

  return { ok: true, data: mapStudentRow(inserted as DbUserRow) };
}

export async function signUpInstructorWithSupabase(
  payload: InstructorSignupInput
): Promise<ServiceResult<InstructorUser>> {
  if (!supabase) return { ok: false, error: "Supabase is not configured." };

  const { data, error } = await supabase.auth.signUp({
    email: instructorSyntheticEmail(payload.instructorId),
    password: payload.password,
  });

  if (error || !data.user) {
    return {
      ok: false,
      error: error?.message.includes("already")
        ? "An account with this Instructor ID already exists."
        : error?.message ?? "Unable to create instructor account.",
    };
  }

  const { data: inserted, error: insertError } = await supabase
    .from(SUPABASE_TABLES.users)
    .insert({
      id: data.user.id,
      role: "instructor",
      first_name: payload.firstName.trim(),
      middle_name: payload.middleName.trim(),
      last_name: payload.lastName.trim(),
      suffix: payload.suffix.trim(),
      gender: payload.gender,
      instructor_id: payload.instructorId.trim().toUpperCase(),
      department: payload.department.trim(),
      subject: payload.subject.trim(),
    })
    .select("*")
    .single();

  if (insertError || !inserted) {
    return {
      ok: false,
      error: insertError?.message ?? "Failed to save instructor profile.",
    };
  }

  return { ok: true, data: mapInstructorRow(inserted as DbUserRow) };
}

export async function signOutFromSupabase(): Promise<void> {
  if (!supabase) return;
  await supabase.auth.signOut();
}

export async function updatePreferencesInDb(
  userId: string,
  preferences: UserPreferences
): Promise<void> {
  if (!supabase) return;
  await supabase
    .from(SUPABASE_TABLES.users)
    .update({
      pref_default_view: preferences.defaultView,
      pref_default_layout: preferences.defaultLayout,
      pref_lang_toggle_style: preferences.langToggleStyle ?? "pill",
    })
    .eq("id", userId);
}

export async function updateProfileInDb(
  userId: string,
  payload: ProfileUpdateInput
): Promise<ServiceResult<void>> {
  if (!supabase) return { ok: true };

  const patch: Record<string, unknown> = {
    first_name: payload.firstName.trim(),
    middle_name: payload.middleName.trim(),
    last_name: payload.lastName.trim(),
    suffix: payload.suffix.trim(),
    gender: payload.gender,
  };
  if (payload.department !== undefined) {
    patch.department = payload.department.trim();
  }

  const { error } = await supabase
    .from(SUPABASE_TABLES.users)
    .update(patch)
    .eq("id", userId);

  if (error) {
    return { ok: false, error: error.message };
  }
  return { ok: true };
}

/**
 * Resets a student's password in Supabase Auth via the instructor-only
 * `public.reset_student_password` SECURITY DEFINER RPC.
 */
export async function resetStudentPasswordInDb(
  studentId: string
): Promise<ServiceResult<{ newPassword: string }>> {
  if (!supabase) return { ok: false, error: "Supabase is not configured." };

  const { data, error } = await supabase.rpc("reset_student_password", {
    target_student_id: studentId,
  });

  if (error || typeof data !== "string") {
    return {
      ok: false,
      error: error?.message ?? "Failed to reset student password.",
    };
  }
  return { ok: true, data: { newPassword: data } };
}
