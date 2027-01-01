import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { evaluateAchievements } from "../services/achievementEngine";
import {
  fetchAllStudentsFromDb,
  resetStudentPasswordInDb,
  signInInstructorWithSupabase,
  signInStudentWithSupabase,
  signUpInstructorWithSupabase,
  signUpStudentWithSupabase,
  updatePreferencesInDb,
  updateProfileInDb,
} from "../services/supabase/supabaseAuthApi";
import { isSupabaseConfigured, isSupabaseUuid } from "../services/supabase/supabaseClient";
import {
  fetchProgressMapFromDb,
  insertAchievementsInDb,
  insertQuizAttemptInDb,
  insertReflectionInDb,
  recordLessonCompletedInDb,
  recordLessonOpenedInDb,
} from "../services/supabase/supabaseProgressApi";
import {
  INITIAL_INSTRUCTORS,
  INITIAL_PROGRESS_MAP,
  INITIAL_STUDENTS,
} from "../services/mockdata";
import type {
  AchievementId,
  AppUser,
  Gender,
  InstructorUser,
  KaiReflectionEntry,
  LessonSlug,
  QuizAttempt,
  QuizLessonSlug,
  ServiceResult,
  StudentProgressRecord,
  StudentUser,
  UserPreferences,
  UserRole,
} from "../services/types";

export interface RegisterStudentPayload {
  firstName: string;
  middleName: string;
  lastName: string;
  suffix: string;
  lrn: string;
  section: string;
  gender: Gender;
  password: string;
}

export interface RegisterInstructorPayload {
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

export interface UpdateProfilePayload {
  firstName: string;
  middleName: string;
  lastName: string;
  suffix: string;
  gender: Gender;
  department?: string;
}

interface DataContextValue {
  students: StudentUser[];
  instructors: InstructorUser[];
  progressMap: Record<string, StudentProgressRecord>;
  getStudentProgress: (lrn: string) => StudentProgressRecord;
  hydrateFromSupabaseUser: (user: AppUser) => Promise<void>;
  authenticateStudent: (
    lrn: string,
    password: string
  ) => Promise<ServiceResult<StudentUser>>;
  authenticateInstructor: (
    instructorId: string,
    password: string
  ) => Promise<ServiceResult<InstructorUser>>;
  registerStudent: (
    payload: RegisterStudentPayload
  ) => Promise<ServiceResult<StudentUser>>;
  registerInstructor: (
    payload: RegisterInstructorPayload
  ) => Promise<ServiceResult<InstructorUser>>;
  markLessonOpened: (lrn: string, lessonSlug: LessonSlug) => void;
  completeIntroduction: (
    lrn: string
  ) => Promise<ServiceResult<{ newlyUnlocked: AchievementId[] }>>;
  saveReflection: (
    lrn: string,
    lessonSlug: LessonSlug,
    entry: KaiReflectionEntry
  ) => Promise<ServiceResult<KaiReflectionEntry>>;
  submitQuizAttempt: (
    lrn: string,
    attempt: QuizAttempt
  ) => Promise<
    ServiceResult<{ attempt: QuizAttempt; newlyUnlocked: AchievementId[] }>
  >;
  resetStudentPassword: (
    lrn: string
  ) => Promise<ServiceResult<{ newPassword: string }>>;
  updatePreferences: (
    userId: string,
    role: UserRole,
    preferences: UserPreferences
  ) => Promise<ServiceResult<UserPreferences>>;
  updateUserProfile: (
    userId: string,
    role: UserRole,
    payload: UpdateProfilePayload
  ) => Promise<ServiceResult<void>>;
}

const DataContext = createContext<DataContextValue | null>(null);

function createEmptyProgress(studentLrn: string): StudentProgressRecord {
  return {
    studentLrn,
    completedLessons: [],
    quizAttempts: {},
    reflections: {},
    unlockedAchievements: [],
    achievementDates: {},
  };
}

export function normalizeDefaultPassword(lastName: string, lrn: string): string {
  const cleanLast = lastName.toLowerCase().replace(/\s+/g, "");
  const last4 = lrn.trim().slice(-4);
  return `${cleanLast}${last4}`;
}

export function DataProvider({ children }: { children: ReactNode }) {
  const [students, setStudents] = useState<StudentUser[]>(
    isSupabaseConfigured ? [] : INITIAL_STUDENTS
  );
  const [instructors, setInstructors] = useState<InstructorUser[]>(
    isSupabaseConfigured ? [] : INITIAL_INSTRUCTORS
  );
  const [progressMap, setProgressMap] = useState<
    Record<string, StudentProgressRecord>
  >(isSupabaseConfigured ? {} : INITIAL_PROGRESS_MAP);

  const getStudentProgress = useCallback(
    (lrn: string): StudentProgressRecord =>
      progressMap[lrn] ?? createEmptyProgress(lrn),
    [progressMap]
  );

  const hydrateFromSupabaseUser = useCallback(async (user: AppUser) => {
    if (!isSupabaseConfigured || !isSupabaseUuid(user.id)) return;

    if (user.role === "student") {
      setStudents((prev) =>
        prev.some((s) => s.id === user.id)
          ? prev.map((s) => (s.id === user.id ? user : s))
          : [...prev, user]
      );
      const dbProgress = await fetchProgressMapFromDb([user]);
      setProgressMap((prev) => ({ ...prev, ...dbProgress }));
    } else {
      setInstructors((prev) =>
        prev.some((i) => i.id === user.id)
          ? prev.map((i) => (i.id === user.id ? user : i))
          : [...prev, user]
      );
      const dbStudents = await fetchAllStudentsFromDb();
      setStudents(dbStudents);
      const dbProgress = await fetchProgressMapFromDb(dbStudents);
      setProgressMap(dbProgress);
    }
  }, []);

  const authenticateStudent = useCallback(
    async (
      lrn: string,
      password: string
    ): Promise<ServiceResult<StudentUser>> => {
      const normalizedLrn = lrn.trim();
      if (isSupabaseConfigured) {
        const remote = await signInStudentWithSupabase(normalizedLrn, password);
        if (remote.ok && remote.data) {
          await hydrateFromSupabaseUser(remote.data);
        }
        return remote;
      }
      const found = students.find((s) => s.lrn === normalizedLrn);
      if (!found || found.password !== password) {
        return { ok: false, error: "Invalid Student LRN or password." };
      }
      return { ok: true, data: found };
    },
    [students, hydrateFromSupabaseUser]
  );

  const authenticateInstructor = useCallback(
    async (
      instructorId: string,
      password: string
    ): Promise<ServiceResult<InstructorUser>> => {
      const normalizedId = instructorId.trim().toLowerCase();
      if (isSupabaseConfigured) {
        const remote = await signInInstructorWithSupabase(
          instructorId.trim(),
          password
        );
        if (remote.ok && remote.data) {
          await hydrateFromSupabaseUser(remote.data);
        }
        return remote;
      }
      const found = instructors.find(
        (i) => i.instructorId.toLowerCase() === normalizedId
      );
      if (!found || found.password !== password) {
        return { ok: false, error: "Invalid Instructor ID or password." };
      }
      return { ok: true, data: found };
    },
    [instructors, hydrateFromSupabaseUser]
  );

  const registerStudent = useCallback(
    async (
      payload: RegisterStudentPayload
    ): Promise<ServiceResult<StudentUser>> => {
      const lrn = payload.lrn.trim();
      if (!/^\d{12}$/.test(lrn)) {
        return { ok: false, error: "Student LRN must be exactly 12 digits." };
      }

      if (isSupabaseConfigured) {
        const remote = await signUpStudentWithSupabase(payload);
        if (remote.ok && remote.data) {
          setStudents((prev) => [
            ...prev.filter((s) => s.id !== remote.data!.id && s.lrn !== lrn),
            remote.data!,
          ]);
          setProgressMap((prev) => ({
            ...prev,
            [lrn]: createEmptyProgress(lrn),
          }));
        }
        return remote;
      }

      if (students.some((s) => s.lrn === lrn)) {
        return {
          ok: false,
          error: "A student with this LRN is already registered.",
        };
      }
      const newStudent: StudentUser = {
        id: `stu-${Date.now()}`,
        role: "student",
        lrn,
        firstName: payload.firstName.trim(),
        middleName: payload.middleName.trim(),
        lastName: payload.lastName.trim(),
        suffix: payload.suffix.trim(),
        section: payload.section || "Section A",
        gender: payload.gender,
        password: payload.password,
        preferences: { defaultView: "desktop", defaultLayout: "card" },
        createdAt: new Date().toISOString(),
      };
      setStudents((prev) => [...prev, newStudent]);
      setProgressMap((prev) => ({
        ...prev,
        [lrn]: createEmptyProgress(lrn),
      }));
      return { ok: true, data: newStudent };
    },
    [students]
  );

  const registerInstructor = useCallback(
    async (
      payload: RegisterInstructorPayload
    ): Promise<ServiceResult<InstructorUser>> => {
      const idTrimmed = payload.instructorId.trim();
      if (!idTrimmed) {
        return { ok: false, error: "Instructor ID is required." };
      }

      if (isSupabaseConfigured) {
        const remote = await signUpInstructorWithSupabase(payload);
        if (remote.ok && remote.data) {
          await hydrateFromSupabaseUser(remote.data);
        }
        return remote;
      }

      if (
        instructors.some(
          (i) => i.instructorId.toLowerCase() === idTrimmed.toLowerCase()
        )
      ) {
        return {
          ok: false,
          error: "An instructor with this ID is already registered.",
        };
      }
      const newInstructor: InstructorUser = {
        id: `inst-${Date.now()}`,
        role: "instructor",
        instructorId: idTrimmed,
        firstName: payload.firstName.trim(),
        middleName: payload.middleName.trim(),
        lastName: payload.lastName.trim(),
        suffix: payload.suffix.trim(),
        department: payload.department.trim(),
        subject: payload.subject.trim(),
        gender: payload.gender,
        password: payload.password,
        preferences: { defaultView: "desktop", defaultLayout: "card" },
        createdAt: new Date().toISOString(),
      };
      setInstructors((prev) => [...prev, newInstructor]);
      return { ok: true, data: newInstructor };
    },
    [instructors, hydrateFromSupabaseUser]
  );

  const completeIntroduction = useCallback(
    async (
      lrn: string
    ): Promise<ServiceResult<{ newlyUnlocked: AchievementId[] }>> => {
      const current = progressMap[lrn] ?? createEmptyProgress(lrn);
      const completedLessons = current.completedLessons.includes("introduction")
        ? current.completedLessons
        : (["introduction", ...current.completedLessons] as LessonSlug[]);

      const draft: StudentProgressRecord = {
        ...current,
        completedLessons,
      };
      const { unlockedIds, newlyUnlockedIds } = evaluateAchievements(draft);
      const now = new Date().toISOString();
      const achievementDates = { ...current.achievementDates };
      newlyUnlockedIds.forEach((id) => {
        achievementDates[id] = now;
      });

      const updated: StudentProgressRecord = {
        ...draft,
        unlockedAchievements: unlockedIds,
        achievementDates,
      };
      setProgressMap((prev) => ({ ...prev, [lrn]: updated }));

      const student = students.find((s) => s.lrn === lrn);
      if (isSupabaseConfigured && student && isSupabaseUuid(student.id)) {
        void recordLessonCompletedInDb(student.id, "introduction");
        void insertAchievementsInDb(student.id, newlyUnlockedIds);
      }

      return { ok: true, data: { newlyUnlocked: newlyUnlockedIds } };
    },
    [progressMap, students]
  );

  const markLessonOpened = useCallback(
    (lrn: string, lessonSlug: LessonSlug) => {
      setProgressMap((prev) => {
        const current = prev[lrn] ?? createEmptyProgress(lrn);
        const existing = current.openedLessons ?? [];
        if (existing.includes(lessonSlug)) return prev;
        return {
          ...prev,
          [lrn]: {
            ...current,
            openedLessons: [...existing, lessonSlug],
          },
        };
      });

      const student = students.find((s) => s.lrn === lrn);
      if (isSupabaseConfigured && student && isSupabaseUuid(student.id)) {
        void recordLessonOpenedInDb(student.id, lessonSlug);
      }
    },
    [students]
  );

  const saveReflection = useCallback(
    async (
      lrn: string,
      lessonSlug: LessonSlug,
      entry: KaiReflectionEntry
    ): Promise<ServiceResult<KaiReflectionEntry>> => {
      const existingEntry = progressMap[lrn]?.reflections[lessonSlug];
      if (existingEntry) {
        return { ok: false, error: "Reflection already submitted for this lesson." };
      }
      setProgressMap((prev) => {
        const current = prev[lrn] ?? createEmptyProgress(lrn);
        if (current.reflections[lessonSlug]) return prev;
        return {
          ...prev,
          [lrn]: {
            ...current,
            reflections: {
              ...current.reflections,
              [lessonSlug]: entry,
            },
          },
        };
      });

      const student = students.find((s) => s.lrn === lrn);
      if (isSupabaseConfigured && student && isSupabaseUuid(student.id)) {
        void insertReflectionInDb(student.id, entry);
      }

      return { ok: true, data: entry };
    },
    [progressMap, students]
  );

  const submitQuizAttempt = useCallback(
    async (
      lrn: string,
      attempt: QuizAttempt
    ): Promise<
      ServiceResult<{ attempt: QuizAttempt; newlyUnlocked: AchievementId[] }>
    > => {
      const current = progressMap[lrn] ?? createEmptyProgress(lrn);
      const existing = current.quizAttempts[attempt.lessonSlug];
      if (existing) {
        return {
          ok: false,
          error: "Quiz has already been completed. Retakes are not permitted.",
        };
      }

      const completedLessons: LessonSlug[] = current.completedLessons.includes(
        attempt.lessonSlug
      )
        ? current.completedLessons
        : [...current.completedLessons, attempt.lessonSlug];

      const draft: StudentProgressRecord = {
        ...current,
        completedLessons,
        quizAttempts: {
          ...current.quizAttempts,
          [attempt.lessonSlug as QuizLessonSlug]: attempt,
        },
      };

      const { unlockedIds, newlyUnlockedIds } = evaluateAchievements(draft);
      const now = new Date().toISOString();
      const achievementDates = { ...current.achievementDates };
      newlyUnlockedIds.forEach((id) => {
        achievementDates[id] = now;
      });

      const updated: StudentProgressRecord = {
        ...draft,
        unlockedAchievements: unlockedIds,
        achievementDates,
      };

      setProgressMap((prev) => ({ ...prev, [lrn]: updated }));

      const student = students.find((s) => s.lrn === lrn);
      if (isSupabaseConfigured && student && isSupabaseUuid(student.id)) {
        void insertQuizAttemptInDb(student.id, attempt);
        void recordLessonCompletedInDb(student.id, attempt.lessonSlug);
        void insertAchievementsInDb(student.id, newlyUnlockedIds);
      }

      return {
        ok: true,
        data: { attempt, newlyUnlocked: newlyUnlockedIds },
      };
    },
    [progressMap, students]
  );

  const resetStudentPassword = useCallback(
    async (lrn: string): Promise<ServiceResult<{ newPassword: string }>> => {
      const target = students.find((s) => s.lrn === lrn);
      if (!target) {
        return { ok: false, error: "Student not found." };
      }

      let newPassword = normalizeDefaultPassword(target.lastName, target.lrn);
      if (isSupabaseConfigured && isSupabaseUuid(target.id)) {
        const remote = await resetStudentPasswordInDb(target.id);
        if (!remote.ok || !remote.data) {
          return remote;
        }
        newPassword = remote.data.newPassword;
      }

      setStudents((prev) =>
        prev.map((s) => (s.lrn === lrn ? { ...s, password: newPassword } : s))
      );
      return { ok: true, data: { newPassword } };
    },
    [students]
  );

  const updatePreferences = useCallback(
    async (
      userId: string,
      role: UserRole,
      preferences: UserPreferences
    ): Promise<ServiceResult<UserPreferences>> => {
      if (role === "student") {
        setStudents((prev) =>
          prev.map((s) => (s.id === userId ? { ...s, preferences } : s))
        );
      } else {
        setInstructors((prev) =>
          prev.map((i) => (i.id === userId ? { ...i, preferences } : i))
        );
      }
      if (isSupabaseConfigured && isSupabaseUuid(userId)) {
        void updatePreferencesInDb(userId, preferences);
      }
      return { ok: true, data: preferences };
    },
    []
  );

  const updateUserProfile = useCallback(
    async (
      userId: string,
      role: UserRole,
      payload: UpdateProfilePayload
    ): Promise<ServiceResult<void>> => {
      const firstName = payload.firstName.trim();
      const middleName = payload.middleName.trim();
      const lastName = payload.lastName.trim();
      const suffix = payload.suffix.trim();

      if (!firstName || !lastName) {
        return {
          ok: false,
          error: "First name and last name are required.",
        };
      }

      if (isSupabaseConfigured && isSupabaseUuid(userId)) {
        const res = await updateProfileInDb(userId, payload);
        if (!res.ok) return res;
      }

      if (role === "student") {
        setStudents((prev) =>
          prev.map((s) =>
            s.id === userId
              ? { ...s, firstName, middleName, lastName, suffix, gender: payload.gender }
              : s
          )
        );
      } else {
        const nextDept = payload.department?.trim();
        setInstructors((prev) =>
          prev.map((i) =>
            i.id === userId
              ? {
                  ...i,
                  firstName,
                  middleName,
                  lastName,
                  suffix,
                  gender: payload.gender,
                  ...(nextDept ? { department: nextDept } : {}),
                }
              : i
          )
        );
      }
      return { ok: true };
    },
    []
  );

  const value = useMemo<DataContextValue>(
    () => ({
      students,
      instructors,
      progressMap,
      getStudentProgress,
      hydrateFromSupabaseUser,
      authenticateStudent,
      authenticateInstructor,
      registerStudent,
      registerInstructor,
      markLessonOpened,
      completeIntroduction,
      saveReflection,
      submitQuizAttempt,
      resetStudentPassword,
      updatePreferences,
      updateUserProfile,
    }),
    [
      students,
      instructors,
      progressMap,
      getStudentProgress,
      hydrateFromSupabaseUser,
      authenticateStudent,
      authenticateInstructor,
      registerStudent,
      registerInstructor,
      markLessonOpened,
      completeIntroduction,
      saveReflection,
      submitQuizAttempt,
      resetStudentPassword,
      updatePreferences,
      updateUserProfile,
    ]
  );

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData(): DataContextValue {
  const ctx = useContext(DataContext);
  if (!ctx) {
    throw new Error("useData must be used within DataProvider");
  }
  return ctx;
}
