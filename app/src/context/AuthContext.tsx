import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  useData,
  type RegisterInstructorPayload,
  type RegisterStudentPayload,
} from "./DataContext";
import type {
  AppUser,
  InstructorUser,
  ServiceResult,
  StudentUser,
} from "../services/types";

interface AuthContextValue {
  currentUser: AppUser | null;
  studentUser: StudentUser | null;
  instructorUser: InstructorUser | null;
  loginAsStudent: (
    lrn: string,
    password: string
  ) => Promise<ServiceResult<StudentUser>>;
  loginAsInstructor: (
    instructorId: string,
    password: string
  ) => Promise<ServiceResult<InstructorUser>>;
  registerAsStudent: (
    payload: RegisterStudentPayload
  ) => Promise<ServiceResult<StudentUser>>;
  registerAsInstructor: (
    payload: RegisterInstructorPayload
  ) => Promise<ServiceResult<InstructorUser>>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const {
    students,
    instructors,
    authenticateStudent,
    authenticateInstructor,
    registerStudent,
    registerInstructor,
  } = useData();

  const [session, setSession] = useState<{
    id: string;
    role: "student" | "instructor";
  } | null>(null);

  const currentUser = useMemo<AppUser | null>(() => {
    if (!session) return null;
    if (session.role === "student") {
      return students.find((s) => s.id === session.id) ?? null;
    }
    return instructors.find((i) => i.id === session.id) ?? null;
  }, [session, students, instructors]);

  const studentUser =
    currentUser && currentUser.role === "student" ? currentUser : null;
  const instructorUser =
    currentUser && currentUser.role === "instructor" ? currentUser : null;

  const loginAsStudent = useCallback(
    async (lrn: string, password: string) => {
      const res = await authenticateStudent(lrn, password);
      if (res.ok && res.data) {
        setSession({ id: res.data.id, role: "student" });
      }
      return res;
    },
    [authenticateStudent]
  );

  const loginAsInstructor = useCallback(
    async (instructorId: string, password: string) => {
      const res = await authenticateInstructor(instructorId, password);
      if (res.ok && res.data) {
        setSession({ id: res.data.id, role: "instructor" });
      }
      return res;
    },
    [authenticateInstructor]
  );

  const registerAsStudent = useCallback(
    async (payload: RegisterStudentPayload) => {
      const res = await registerStudent(payload);
      if (res.ok && res.data) {
        setSession({ id: res.data.id, role: "student" });
      }
      return res;
    },
    [registerStudent]
  );

  const registerAsInstructor = useCallback(
    async (payload: RegisterInstructorPayload) => {
      const res = await registerInstructor(payload);
      if (res.ok && res.data) {
        setSession({ id: res.data.id, role: "instructor" });
      }
      return res;
    },
    [registerInstructor]
  );

  const logout = useCallback(() => {
    setSession(null);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      currentUser,
      studentUser,
      instructorUser,
      loginAsStudent,
      loginAsInstructor,
      registerAsStudent,
      registerAsInstructor,
      logout,
    }),
    [
      currentUser,
      studentUser,
      instructorUser,
      loginAsStudent,
      loginAsInstructor,
      registerAsStudent,
      registerAsInstructor,
      logout,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}
