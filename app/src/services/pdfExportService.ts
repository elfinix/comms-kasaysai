import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { ACHIEVEMENTS, LESSON_ORDER, QUIZ_LESSONS } from "./achievementEngine";
import { LESSONS_BY_SLUG } from "./lessonsData";
import type {
  InstructorUser,
  Language,
  StudentProgressRecord,
  StudentUser,
} from "./types";

export function formatFullName(user: {
  firstName: string;
  middleName: string;
  lastName: string;
  suffix: string;
}): string {
  return [user.firstName, user.middleName, user.lastName, user.suffix]
    .map((p) => p.trim())
    .filter(Boolean)
    .join(" ");
}

export function formatLastNameFirst(user: {
  firstName: string;
  middleName: string;
  lastName: string;
  suffix: string;
}): string {
  const last = user.lastName.trim();
  const first = user.firstName.trim();
  const mid = user.middleName.trim();
  const suf = user.suffix.trim();
  const middleInitial = mid ? `${mid[0].toUpperCase()}.` : "";
  const rest = [first, middleInitial, suf].filter(Boolean).join(" ");
  return last && rest ? `${last}, ${rest}` : formatFullName(user);
}

function drawKasaysaiPdfLogo(doc: jsPDF, x: number, y: number, size: number): void {
  // Espresso rounded tile with subtle golden border
  doc.setFillColor(76, 44, 23);
  doc.setDrawColor(227, 178, 97);
  doc.setLineWidth(1.2);
  doc.roundedRect(x, y, size, size, size * 0.22, size * 0.22, "FD");

  const cx = x + size / 2;
  const cy = y + size / 2;
  const r = size * 0.26;
  const rayOuter = size * 0.36;

  // 8-ray golden sun / astrolabe ticks
  doc.setDrawColor(227, 178, 97);
  doc.setLineWidth(1.4);
  doc.setLineCap("round");
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4;
    const x1 = cx + Math.cos(angle) * (r + size * 0.02);
    const y1 = cy + Math.sin(angle) * (r + size * 0.02);
    const x2 = cx + Math.cos(angle) * rayOuter;
    const y2 = cy + Math.sin(angle) * rayOuter;
    doc.line(x1, y1, x2, y2);
  }

  // Golden astrolabe ring
  doc.circle(cx, cy, r, "S");

  // Crisp cream vector K inside ring
  doc.setDrawColor(248, 237, 229);
  doc.setLineWidth(2.6);
  doc.setLineCap("round");
  doc.setLineJoin("round");
  const kTop = cy - size * 0.11;
  const kBot = cy + size * 0.11;
  const kLeft = cx - size * 0.075;
  const kRight = cx + size * 0.09;
  doc.line(kLeft, kTop, kLeft, kBot);
  doc.line(kRight, kTop, kLeft + size * 0.015, cy);
  doc.line(kLeft + size * 0.015, cy, kRight + size * 0.005, kBot);
}

function drawPdfFooters(doc: jsPDF, language: Language): void {
  const pageCount = doc.getNumberOfPages();
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const footerLineY = pageH - 42;
  const footerTextY = pageH - 26;

  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setDrawColor(76, 44, 23);
    doc.setLineWidth(0.5);
    doc.line(40, footerLineY, pageW - 40, footerLineY);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(120, 92, 74);
    doc.text(
      language === "fil"
        ? "Binuo mula sa KASAYSAI · Grade 8 Araling Panlipunan"
        : "Generated from KASAYSAI · Grade 8 Araling Panlipunan",
      40,
      footerTextY
    );
    doc.text(
      language === "fil" ? `Pahina ${i} ng ${pageCount}` : `Page ${i} of ${pageCount}`,
      pageW - 40,
      footerTextY,
      { align: "right" }
    );
  }
}

export function exportStudentProgressPdf(
  student: StudentUser,
  progress: StudentProgressRecord,
  language: Language
): void {
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const dateStr = new Date().toLocaleDateString("en-PH", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // Header Banner with generous padding below generated date + logo in upper right
  doc.setFillColor(1, 97, 128);
  doc.rect(0, 0, 595, 106, "F");
  doc.setFillColor(227, 178, 97);
  doc.rect(0, 106, 595, 3, "F");

  doc.setTextColor(248, 237, 229);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(21);
  doc.text("KASAYSAI", 40, 42);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.text(
    language === "fil"
      ? "Ulat ng Pag-usad ng Mag-aaral · Grade 8 Araling Panlipunan"
      : "Student Progress Report · Grade 8 Araling Panlipunan",
    40,
    62
  );
  doc.setFontSize(9.5);
  doc.setTextColor(235, 225, 215);
  doc.text(`Generated: ${dateStr}`, 40, 82);

  drawKasaysaiPdfLogo(doc, 505, 28, 50);

  // Student Metadata
  doc.setTextColor(76, 44, 23);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text(formatFullName(student), 40, 136);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text(`Student LRN: ${student.lrn}`, 40, 154);
  doc.text(`Gender: ${student.gender}`, 40, 170);

  // KPI Summary
  const attempts = QUIZ_LESSONS.map((slug) => progress.quizAttempts[slug]).filter(Boolean);
  const avgScore =
    attempts.length > 0
      ? Math.round(
          attempts.reduce((sum, a) => sum + (a?.percentage ?? 0), 0) / attempts.length
        )
      : 0;
  const reflectionCount = Object.keys(progress.reflections).length;

  autoTable(doc, {
    startY: 188,
    head: [["Lessons Completed", "Quiz Average", "Achievements Earned", "KAI Reflections"]],
    body: [
      [
        `${progress.completedLessons.length} / ${LESSON_ORDER.length}`,
        attempts.length > 0 ? `${avgScore}%` : "N/A",
        `${progress.unlockedAchievements.length} / ${ACHIEVEMENTS.length}`,
        `${reflectionCount}`,
      ],
    ],
    headStyles: { fillColor: [74, 140, 176], textColor: 255 },
    styles: { halign: "center", fontSize: 10 },
  });

  // Lesson Breakdown Table
  const lessonRows = LESSON_ORDER.map((slug) => {
    const lesson = LESSONS_BY_SLUG[slug];
    const done = progress.completedLessons.includes(slug);
    const attempt = slug === "introduction" ? undefined : progress.quizAttempts[slug];
    return [
      lesson.title[language],
      done ? "Completed" : "Not Completed",
      slug === "introduction"
        ? "No Quiz"
        : attempt
          ? `${attempt.score}/${attempt.totalQuestions} (${attempt.percentage}%)`
          : "Pending",
      progress.reflections[slug] ? "Submitted" : "—",
    ];
  });

  const afterKpiY = (doc as unknown as { lastAutoTable?: { finalY: number } }).lastAutoTable
    ?.finalY;

  autoTable(doc, {
    startY: (afterKpiY ?? 220) + 18,
    head: [["Lesson", "Status", "Quiz Score", "KAI Reflection"]],
    body: lessonRows,
    headStyles: { fillColor: [1, 97, 128], textColor: 255 },
    styles: { fontSize: 9.5 },
  });

  // Earned Achievements Table
  const afterLessonsY = (doc as unknown as { lastAutoTable?: { finalY: number } })
    .lastAutoTable?.finalY;
  const earnedRows = ACHIEVEMENTS.filter((a) =>
    progress.unlockedAchievements.includes(a.id)
  ).map((a) => [a.title[language], a.criteria[language]]);

  autoTable(doc, {
    startY: (afterLessonsY ?? 380) + 18,
    head: [["Earned Achievement", "Criteria"]],
    body: earnedRows.length > 0 ? earnedRows : [["No achievements earned yet", "—"]],
    headStyles: { fillColor: [140, 92, 71], textColor: 255 },
    styles: { fontSize: 9.5 },
    margin: { bottom: 60 },
  });

  drawPdfFooters(doc, language);
  doc.save(`KASAYSAI_Progress_${student.lrn}.pdf`);
}

export interface InstructorReportPayload {
  instructor: InstructorUser;
  students: StudentUser[];
  progressMap: Record<string, StudentProgressRecord>;
  genderFilter: string;
  language: Language;
}

export function exportInstructorReportPdf(payload: InstructorReportPayload): void {
  const { instructor, students, progressMap, language } = payload;
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const today = new Date().toISOString().slice(0, 10);

  doc.setFillColor(1, 97, 128);
  doc.rect(0, 0, 595, 106, "F");
  doc.setFillColor(227, 178, 97);
  doc.rect(0, 106, 595, 3, "F");
  doc.setTextColor(248, 237, 229);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.text("KASAYSAI · Instructor Report", 40, 42);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text(
    `Instructor: ${formatFullName(instructor)} (${instructor.department} · ${instructor.subject})`,
    40,
    62
  );
  doc.setFontSize(9.5);
  doc.setTextColor(235, 225, 215);
  doc.text(`Generated: ${today}`, 40, 82);

  drawKasaysaiPdfLogo(doc, 505, 28, 50);

  // Gender Breakdown
  const genders: Array<"male" | "female" | "non-binary"> = ["male", "female", "non-binary"];
  const genderRows = genders.map((g) => {
    const group = students.filter((s) => s.gender === g);
    const totalLessons = group.reduce(
      (sum, s) => sum + (progressMap[s.lrn]?.completedLessons.length ?? 0),
      0
    );
    const completionPct =
      group.length > 0 ? Math.round((totalLessons / (group.length * 5)) * 100) : 0;
    const allScores = group.flatMap((s) =>
      QUIZ_LESSONS.map((q) => progressMap[s.lrn]?.quizAttempts[q]?.percentage).filter(
        (v): v is number => typeof v === "number"
      )
    );
    const avgScore =
      allScores.length > 0
        ? Math.round(allScores.reduce((a, b) => a + b, 0) / allScores.length)
        : 0;
    return [
      g.toUpperCase(),
      String(group.length),
      `${completionPct}%`,
      allScores.length > 0 ? `${avgScore}%` : "N/A",
    ];
  });

  autoTable(doc, {
    startY: 128,
    head: [["Gender Cohort", "Students", "Avg Completion", "Avg Quiz Score"]],
    body: genderRows,
    headStyles: { fillColor: [1, 97, 128], textColor: 255 },
    styles: { fontSize: 9.5 },
  });

  // Per-Lesson Mastery Table
  const afterGenderY = (doc as unknown as { lastAutoTable?: { finalY: number } })
    .lastAutoTable?.finalY;
  const lessonMasteryRows = QUIZ_LESSONS.map((slug) => {
    const attempts = students
      .map((s) => progressMap[s.lrn]?.quizAttempts[slug])
      .filter((a): a is NonNullable<typeof a> => Boolean(a));
    const avg =
      attempts.length > 0
        ? Math.round(attempts.reduce((s, a) => s + a.percentage, 0) / attempts.length)
        : 0;
    const perfect = attempts.filter((a) => a.percentage === 100).length;
    const passed = attempts.filter((a) => a.percentage >= 75).length;
    return [
      LESSONS_BY_SLUG[slug].title[language],
      `${attempts.length} / ${students.length}`,
      attempts.length > 0 ? `${avg}%` : "N/A",
      `${passed} (${attempts.length > 0 ? Math.round((passed / attempts.length) * 100) : 0}%)`,
      String(perfect),
    ];
  });

  autoTable(doc, {
    startY: (afterGenderY ?? 220) + 18,
    head: [["Civilization Quiz", "Takers", "Avg Score", "75%+ Mastery", "Perfect (100%)"]],
    body: lessonMasteryRows,
    headStyles: { fillColor: [74, 140, 176], textColor: 255 },
    styles: { fontSize: 9.5 },
  });

  // Student Roster Summary
  const afterMasteryY = (doc as unknown as { lastAutoTable?: { finalY: number } })
    .lastAutoTable?.finalY;
  const rosterRows = students.map((s) => {
    const p = progressMap[s.lrn];
    const done = p?.completedLessons.length ?? 0;
    const scores = QUIZ_LESSONS.map((q) => p?.quizAttempts[q]?.percentage).filter(
      (v): v is number => typeof v === "number"
    );
    const avg =
      scores.length > 0
        ? `${Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)}%`
        : "—";
    return [
      s.lrn,
      formatFullName(s),
      s.gender,
      `${done}/5`,
      avg,
      `${p?.unlockedAchievements.length ?? 0}/12`,
    ];
  });

  autoTable(doc, {
    startY: (afterMasteryY ?? 370) + 18,
    head: [["LRN", "Student Name", "Gender", "Lessons", "Quiz Avg", "Awards"]],
    body: rosterRows,
    headStyles: { fillColor: [140, 92, 71], textColor: 255 },
    styles: { fontSize: 8.5 },
    margin: { bottom: 60 },
  });

  drawPdfFooters(doc, language);
  doc.save(`KASAYSAI_Instructor_Report_${today}.pdf`);
}
