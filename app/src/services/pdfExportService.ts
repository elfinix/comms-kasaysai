import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { ACHIEVEMENTS, LESSON_ORDER, QUIZ_LESSONS } from "./achievementEngine";
import { uploadReportToSupabase } from "./supabase/supabaseReportsApi";
import { LESSONS_BY_SLUG } from "./lessonsData";
import { QUIZ_BANKS } from "./quizData";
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

function formatGenderTitleCase(gender: string): string {
  return gender
    .split("-")
    .map((part) => (part ? part[0].toUpperCase() + part.slice(1).toLowerCase() : ""))
    .join("-");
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
      ? "Report ng Pag-usad ng Mag-aaral · Grade 8 Araling Panlipunan"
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
  doc.text(`Gender: ${formatGenderTitleCase(student.gender)}`, 40, 170);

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
  const filename = `KASAYSAI_Progress_${student.lrn}.pdf`;
  void uploadReportToSupabase({
    blob: doc.output("blob"),
    reportType: "student-progress",
    generatedById: student.id,
    studentId: student.id,
    language,
    filename,
  });
  doc.save(filename);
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

  const drawSectionHeading = (title: string, y: number, rgb: [number, number, number]): number => {
    const pageH = doc.internal.pageSize.getHeight();
    let headingY = y;
    if (headingY > pageH - 140) {
      doc.addPage();
      headingY = 56;
    }
    doc.setFillColor(rgb[0], rgb[1], rgb[2]);
    doc.rect(40, headingY - 9, 3.5, 11, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(76, 44, 23);
    doc.text(title, 49, headingY);
    return headingY + 8;
  };

  // Chapter Quiz Mastery & Status Breakdown Table (Done / Pending / Unopened)
  const chapterRows = QUIZ_LESSONS.map((slug, idx) => {
    let completed = 0;
    let pending = 0;
    let notTaken = 0;
    let scoreSum = 0;
    let passed = 0;
    let perfect = 0;

    students.forEach((s) => {
      const record = progressMap[s.lrn];
      const attempt = record?.quizAttempts[slug];
      const opened = record?.openedLessons?.includes(slug) ?? false;
      if (attempt) {
        completed += 1;
        scoreSum += attempt.percentage;
        if (attempt.percentage >= 75) passed += 1;
        if (attempt.percentage === 100) perfect += 1;
      } else if (opened) {
        pending += 1;
      } else {
        notTaken += 1;
      }
    });

    const avg = completed > 0 ? Math.round(scoreSum / completed) : 0;
    const turnoutPct = students.length > 0 ? Math.round((completed / students.length) * 100) : 0;
    return [
      `#${idx + 1} ${LESSONS_BY_SLUG[slug].title[language]}`,
      `${completed}/${students.length} (${turnoutPct}%)`,
      completed > 0 ? `${avg}%` : "N/A",
      `${passed} / ${perfect}`,
      `${completed} / ${pending} / ${notTaken}`,
    ];
  });

  const chapterTableStartY = drawSectionHeading(
    language === "fil"
      ? "Pagganap at Katayuan Bawat Pagsusulit"
      : "Chapter Quiz Mastery & Status Breakdown",
    134,
    [1, 97, 128]
  );

  autoTable(doc, {
    startY: chapterTableStartY,
    head: [
      [
        "Chapter Quiz",
        "Turnout",
        "Avg Score",
        "75%+ / 100%",
        "Done / Pending / Unopened",
      ],
    ],
    body: chapterRows,
    headStyles: { fillColor: [1, 97, 128], textColor: 255 },
    styles: { fontSize: 8.8 },
  });

  // Gender Cohort Summary Table
  const afterChapterY = (doc as unknown as { lastAutoTable?: { finalY: number } })
    .lastAutoTable?.finalY;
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
      formatGenderTitleCase(g),
      String(group.length),
      `${completionPct}%`,
      allScores.length > 0 ? `${avgScore}%` : "N/A",
    ];
  });

  const genderTableStartY = drawSectionHeading(
    language === "fil"
      ? "Buod ng Demograpiya (Kasarian)"
      : "Gender Cohort Summary",
    (afterChapterY ?? 220) + 28,
    [74, 140, 176]
  );

  autoTable(doc, {
    startY: genderTableStartY,
    head: [["Gender Cohort", "Students", "Avg Completion", "Avg Quiz Score"]],
    body: genderRows,
    headStyles: { fillColor: [74, 140, 176], textColor: 255 },
    styles: { fontSize: 9 },
  });

  // Most Incorrectly Answered Question per Quiz Table
  const afterGenderY = (doc as unknown as { lastAutoTable?: { finalY: number } })
    .lastAutoTable?.finalY;
  const mostMissedRows = QUIZ_LESSONS.map((slug, idx) => {
    const bank = QUIZ_BANKS[slug];
    const counts = bank.questions.map((q, qIdx) => {
      let wrong = 0;
      let total = 0;
      students.forEach((s) => {
        const att = progressMap[s.lrn]?.quizAttempts[slug];
        if (!att) return;
        const ans = att.answers.find((a) => a.questionId === q.id) ?? att.answers[qIdx];
        if (!ans) return;
        total += 1;
        if (!ans.isCorrect) wrong += 1;
      });
      return {
        qNum: qIdx + 1,
        prompt: q.prompt[language],
        wrong,
        total,
        missRate: total > 0 ? Math.round((wrong / total) * 100) : 0,
      };
    });
    const hasAttempts = counts.some((c) => c.total > 0);
    const top = [...counts].sort(
      (a, b) => b.wrong - a.wrong || b.missRate - a.missRate
    )[0];

    if (!hasAttempts) {
      return [`Quiz #${idx + 1}`, "—", "No attempts recorded yet", "—"];
    }
    if (!top || top.wrong === 0) {
      return [`Quiz #${idx + 1}`, "—", "100% accuracy (no missed questions)", "0%"];
    }
    return [
      `Quiz #${idx + 1}`,
      `Q${top.qNum}`,
      top.prompt,
      `${top.wrong}/${top.total} (${top.missRate}%)`,
    ];
  });

  const missedTableStartY = drawSectionHeading(
    language === "fil"
      ? "Pinakamadalas na Maling Tanong Bawat Pagsusulit"
      : "Most Incorrectly Answered Question per Quiz",
    (afterGenderY ?? 310) + 28,
    [158, 107, 36]
  );

  autoTable(doc, {
    startY: missedTableStartY,
    head: [["Quiz", "Item", "Most Incorrectly Answered Question", "Miss Rate"]],
    body: mostMissedRows,
    headStyles: { fillColor: [158, 107, 36], textColor: 255 },
    styles: { fontSize: 8.5 },
    columnStyles: {
      0: { cellWidth: 52 },
      1: { cellWidth: 36, halign: "center" },
      3: { cellWidth: 74, halign: "center" },
    },
  });

  // Students Needing Follow-Up (Completed ALL 4 quizzes AND aggregated < 75%)
  const afterMissedY = (doc as unknown as { lastAutoTable?: { finalY: number } })
    .lastAutoTable?.finalY;
  const totalPossibleAllFour = QUIZ_LESSONS.reduce(
    (sum, slug) => sum + QUIZ_BANKS[slug].questions.length,
    0
  );
  let completedAllFourCount = 0;
  const followUpRows = students
    .map((s) => {
      const p = progressMap[s.lrn];
      let totalCorrect = 0;
      let quizzesTaken = 0;
      QUIZ_LESSONS.forEach((slug) => {
        const att = p?.quizAttempts[slug];
        if (att) {
          totalCorrect += att.score;
          quizzesTaken += 1;
        }
      });
      if (quizzesTaken === QUIZ_LESSONS.length) {
        completedAllFourCount += 1;
      }
      const pct =
        totalPossibleAllFour > 0
          ? Math.round((totalCorrect / totalPossibleAllFour) * 100)
          : 0;
      return { s, totalCorrect, quizzesTaken, pct };
    })
    .filter((r) => r.quizzesTaken === QUIZ_LESSONS.length && r.pct < 75)
    .sort((a, b) => a.pct - b.pct)
    .map((r) => [
      r.s.lrn,
      formatLastNameFirst(r.s),
      `${r.quizzesTaken}/4`,
      `${r.totalCorrect}/${totalPossibleAllFour}`,
      `${r.pct}%`,
    ]);

  const followUpStartY = drawSectionHeading(
    language === "fil"
      ? "Mga Mag-aaral na Dapat Subaybayan (<75% Kabuuan)"
      : "Students Needing Follow-Up (<75% Aggregated)",
    (afterMissedY ?? 430) + 28,
    [184, 107, 25]
  );

  autoTable(doc, {
    startY: followUpStartY,
    head: [
      [
        "LRN",
        "Student Name",
        "Quizzes Taken",
        "Total Correct",
        "Aggregate %",
      ],
    ],
    body:
      followUpRows.length > 0
        ? followUpRows
        : [
            [
              "—",
              completedAllFourCount === 0
                ? "No students have completed all 4 quizzes yet"
                : "All students who completed all 4 quizzes achieved 75%+",
              "—",
              "—",
              "—",
            ],
          ],
    headStyles: { fillColor: [184, 107, 25], textColor: 255 },
    styles: { fontSize: 8.5 },
  });

  // Student Roster Summary (sorted alphabetically by Last Name, then First Name)
  const rosterRows = [...students]
    .sort(
      (a, b) =>
        a.lastName.localeCompare(b.lastName) ||
        a.firstName.localeCompare(b.firstName)
    )
    .map((s) => {
    const p = progressMap[s.lrn];
    const done = p?.completedLessons.length ?? 0;
    let totalCorrect = 0;
    let taken = 0;
    QUIZ_LESSONS.forEach((q) => {
      const att = p?.quizAttempts[q];
      if (att) {
        totalCorrect += att.score;
        taken += 1;
      }
    });
    const aggPct =
      totalPossibleAllFour > 0
        ? Math.round((totalCorrect / totalPossibleAllFour) * 100)
        : 0;
    return [
      s.lrn,
      formatLastNameFirst(s),
      formatGenderTitleCase(s.gender),
      `${done}/5`,
      taken > 0 ? `${totalCorrect}/${totalPossibleAllFour} (${aggPct}%)` : "0/20 (0%)",
      `${p?.unlockedAchievements.length ?? 0}/12`,
    ];
  });

  // Always start Student Roster Summary cleanly on a new page
  doc.addPage();
  const rosterStartY = drawSectionHeading(
    language === "fil"
      ? "Buod ng Talaan ng mga Mag-aaral"
      : "Student Roster Summary",
    56,
    [140, 92, 71]
  );

  autoTable(doc, {
    startY: rosterStartY,
    head: [["LRN", "Student Name", "Gender", "Lessons", "Total Quiz Score", "Awards"]],
    body: rosterRows,
    headStyles: { fillColor: [140, 92, 71], textColor: 255 },
    styles: { fontSize: 8.5 },
    margin: { bottom: 60 },
  });

  drawPdfFooters(doc, language);
  const filename = `KASAYSAI_Instructor_Report_${today}.pdf`;
  void uploadReportToSupabase({
    blob: doc.output("blob"),
    reportType: "instructor-cohort",
    generatedById: instructor.id,
    genderFilter: payload.genderFilter,
    language,
    filename,
  });
  doc.save(filename);
}
