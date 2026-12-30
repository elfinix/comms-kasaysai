import type {
  Gender,
  InstructorUser,
  LangToggleStyle,
  LayoutMode,
  StudentUser,
  UserPreferences,
  ViewMode,
} from "../types";

export interface DbUserRow {
  id: string;
  role: "student" | "instructor";
  first_name: string;
  middle_name: string;
  last_name: string;
  suffix: string;
  gender: Gender;
  lrn: string | null;
  section: string | null;
  instructor_id: string | null;
  department: string | null;
  subject: string | null;
  pref_default_view: ViewMode;
  pref_default_layout: LayoutMode;
  pref_lang_toggle_style: LangToggleStyle;
  created_at: string;
}

export function mapPreferences(row: DbUserRow): UserPreferences {
  return {
    defaultView: row.pref_default_view ?? "desktop",
    defaultLayout: row.pref_default_layout ?? "card",
    langToggleStyle: row.pref_lang_toggle_style ?? "pill",
  };
}

export function mapStudentRow(row: DbUserRow): StudentUser {
  return {
    id: row.id,
    role: "student",
    lrn: row.lrn ?? "",
    firstName: row.first_name,
    middleName: row.middle_name ?? "",
    lastName: row.last_name,
    suffix: row.suffix ?? "",
    section: row.section ?? "Section A",
    gender: row.gender,
    password: "",
    preferences: mapPreferences(row),
    createdAt: row.created_at,
  };
}

export function mapInstructorRow(row: DbUserRow): InstructorUser {
  return {
    id: row.id,
    role: "instructor",
    instructorId: row.instructor_id ?? "",
    firstName: row.first_name,
    middleName: row.middle_name ?? "",
    lastName: row.last_name,
    suffix: row.suffix ?? "",
    department: row.department ?? "",
    subject: row.subject ?? "",
    gender: row.gender,
    password: "",
    preferences: mapPreferences(row),
    createdAt: row.created_at,
  };
}
