import type { Language } from "../types";
import { REPORTS_BUCKET, supabase, SUPABASE_TABLES } from "./supabaseClient";

export interface UploadReportInput {
  blob: Blob;
  reportType: "student-progress" | "instructor-cohort";
  generatedById: string;
  studentId?: string;
  genderFilter?: string;
  language: Language;
  filename: string;
}

/**
 * Uploads a generated PDF report into the private Supabase Storage `reports` bucket
 * and records metadata in `public.generated_reports`.
 * Fails silently when no authenticated Supabase session is active (e.g., demo mode).
 */
export async function uploadReportToSupabase(
  input: UploadReportInput
): Promise<string | null> {
  if (!supabase) return null;

  const { data: sessionData } = await supabase.auth.getSession();
  if (!sessionData.session?.user) return null;

  const folder =
    input.reportType === "student-progress"
      ? `student-reports/${input.generatedById}`
      : `instructor-reports/${input.generatedById}`;
  const storagePath = `${folder}/${Date.now()}_${input.filename}`;

  const { error: uploadError } = await supabase.storage
    .from(REPORTS_BUCKET)
    .upload(storagePath, input.blob, {
      contentType: "application/pdf",
      upsert: false,
    });

  if (uploadError) return null;

  await supabase.from(SUPABASE_TABLES.generatedReports).insert({
    report_type: input.reportType,
    generated_by: input.generatedById,
    student_id: input.studentId ?? null,
    gender_filter: input.genderFilter ?? null,
    language: input.language,
    storage_path: storagePath,
  });

  return storagePath;
}
