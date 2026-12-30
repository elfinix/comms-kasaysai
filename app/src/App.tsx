import type { ReactNode } from "react";
import { Loader2 } from "lucide-react";
import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { DataProvider } from "./context/DataContext";
import { LanguageProvider } from "./context/LanguageContext";
import { PreferencesProvider } from "./context/PreferencesContext";
import AppShell from "./components/layout/AppShell";
import LanguageSkeleton from "./components/layout/LanguageSkeleton";
import ScrollProgressRail from "./components/layout/ScrollProgressRail";
import Landing from "./pages/landing/Landing";
import Register from "./pages/auth/register/Register";
import InstructorRegister from "./pages/auth/register-instructor/InstructorRegister";
import StudentLogin from "./pages/auth/student-login/StudentLogin";
import InstructorLogin from "./pages/auth/instructor-login/InstructorLogin";
import StudentDashboard from "./pages/student/dashboard/Dashboard";
import StudentLearning from "./pages/student/learning/Learning";
import StudentHistory from "./pages/student/history/History";
import StudentAwards from "./pages/student/awards/Awards";
import StudentProfile from "./pages/student/profile/Profile";
import StudentIntroduction from "./pages/student/learning/introduction/Introduction";
import StudentMesopotamia from "./pages/student/learning/mesopotamia/Mesopotamia";
import MesopotamiaQuiz from "./pages/student/learning/mesopotamia/quiz/MesopotamiaQuiz";
import MesopotamiaResults from "./pages/student/learning/mesopotamia/quiz/MesopotamiaResults";
import StudentAncientEgypt from "./pages/student/learning/ancient-egypt/AncientEgypt";
import AncientEgyptQuiz from "./pages/student/learning/ancient-egypt/quiz/AncientEgyptQuiz";
import AncientEgyptResults from "./pages/student/learning/ancient-egypt/quiz/AncientEgyptResults";
import StudentIndusValley from "./pages/student/learning/indus-valley/IndusValley";
import IndusValleyQuiz from "./pages/student/learning/indus-valley/quiz/IndusValleyQuiz";
import IndusValleyResults from "./pages/student/learning/indus-valley/quiz/IndusValleyResults";
import StudentAncientChina from "./pages/student/learning/ancient-china/AncientChina";
import AncientChinaQuiz from "./pages/student/learning/ancient-china/quiz/AncientChinaQuiz";
import AncientChinaResults from "./pages/student/learning/ancient-china/quiz/AncientChinaResults";
import InstructorDashboard from "./pages/instructor/dashboard/Dashboard";
import InstructorStudents from "./pages/instructor/students/Students";
import InstructorLessons from "./pages/instructor/lessons/Lessons";
import InstructorResults from "./pages/instructor/results/Results";
import InstructorReports from "./pages/instructor/reports/Reports";
import InstructorProfile from "./pages/instructor/profile/Profile";
import InstructorIntroduction from "./pages/instructor/lessons/introduction/Introduction";
import InstructorMesopotamia from "./pages/instructor/lessons/mesopotamia/Mesopotamia";
import InstructorAncientEgypt from "./pages/instructor/lessons/ancient-egypt/AncientEgypt";
import InstructorIndusValley from "./pages/instructor/lessons/indus-valley/IndusValley";
import InstructorAncientChina from "./pages/instructor/lessons/ancient-china/AncientChina";

function AuthBootScreen() {
  return (
    <div className="min-h-screen bg-[#F8EDE5] flex flex-col items-center justify-center gap-3 text-[#4C2C17]">
      <div className="w-11 h-11 rounded-2xl bg-[#4C2C17] text-[#E3B261] flex items-center justify-center shadow-sm">
        <Loader2 size={20} className="animate-spin" />
      </div>
      <p className="text-xs font-semibold uppercase tracking-widest text-[#4C2C17]/65">
        Restoring session...
      </p>
    </div>
  );
}

function RequireRole({
  role,
  children,
}: {
  role: "student" | "instructor";
  children: ReactNode;
}) {
  const { currentUser, isAuthLoading } = useAuth();
  if (isAuthLoading) {
    return <AuthBootScreen />;
  }
  if (!currentUser) {
    return (
      <Navigate
        to={role === "student" ? "/login/student" : "/login/instructor"}
        replace
      />
    );
  }
  if (currentUser.role !== role) {
    return (
      <Navigate
        to={
          currentUser.role === "student"
            ? "/student/dashboard"
            : "/instructor/dashboard"
        }
        replace
      />
    );
  }
  return <>{children}</>;
}

function GuestOnly({ children }: { children: ReactNode }) {
  const { currentUser, isAuthLoading } = useAuth();
  if (isAuthLoading) {
    return <AuthBootScreen />;
  }
  if (currentUser) {
    return (
      <Navigate
        to={
          currentUser.role === "student"
            ? "/student/dashboard"
            : "/instructor/dashboard"
        }
        replace
      />
    );
  }
  return <>{children}</>;
}

const router = createBrowserRouter([
  { path: "/", element: <Landing /> },
  {
    path: "/register",
    element: (
      <GuestOnly>
        <Register />
      </GuestOnly>
    ),
  },
  {
    path: "/register/student",
    element: (
      <GuestOnly>
        <Register />
      </GuestOnly>
    ),
  },
  {
    path: "/register/instructor",
    element: (
      <GuestOnly>
        <InstructorRegister />
      </GuestOnly>
    ),
  },
  {
    path: "/login/student",
    element: (
      <GuestOnly>
        <StudentLogin />
      </GuestOnly>
    ),
  },
  {
    path: "/login/instructor",
    element: (
      <GuestOnly>
        <InstructorLogin />
      </GuestOnly>
    ),
  },
  {
    path: "/student",
    element: (
      <RequireRole role="student">
        <AppShell />
      </RequireRole>
    ),
    children: [
      { index: true, element: <Navigate to="/student/dashboard" replace /> },
      { path: "dashboard", element: <StudentDashboard /> },
      { path: "learning", element: <StudentLearning /> },
      { path: "learning/introduction", element: <StudentIntroduction /> },
      { path: "learning/mesopotamia", element: <StudentMesopotamia /> },
      { path: "learning/mesopotamia/quiz", element: <MesopotamiaQuiz /> },
      {
        path: "learning/mesopotamia/quiz/results",
        element: <MesopotamiaResults />,
      },
      { path: "learning/ancient-egypt", element: <StudentAncientEgypt /> },
      { path: "learning/ancient-egypt/quiz", element: <AncientEgyptQuiz /> },
      {
        path: "learning/ancient-egypt/quiz/results",
        element: <AncientEgyptResults />,
      },
      { path: "learning/indus-valley", element: <StudentIndusValley /> },
      { path: "learning/indus-valley/quiz", element: <IndusValleyQuiz /> },
      {
        path: "learning/indus-valley/quiz/results",
        element: <IndusValleyResults />,
      },
      { path: "learning/ancient-china", element: <StudentAncientChina /> },
      { path: "learning/ancient-china/quiz", element: <AncientChinaQuiz /> },
      {
        path: "learning/ancient-china/quiz/results",
        element: <AncientChinaResults />,
      },
      { path: "history", element: <StudentHistory /> },
      { path: "awards", element: <StudentAwards /> },
      { path: "profile", element: <StudentProfile /> },
    ],
  },
  {
    path: "/instructor",
    element: (
      <RequireRole role="instructor">
        <AppShell />
      </RequireRole>
    ),
    children: [
      { index: true, element: <Navigate to="/instructor/dashboard" replace /> },
      { path: "dashboard", element: <InstructorDashboard /> },
      { path: "students", element: <InstructorStudents /> },
      { path: "lessons", element: <InstructorLessons /> },
      { path: "lessons/introduction", element: <InstructorIntroduction /> },
      { path: "lessons/mesopotamia", element: <InstructorMesopotamia /> },
      { path: "lessons/ancient-egypt", element: <InstructorAncientEgypt /> },
      { path: "lessons/indus-valley", element: <InstructorIndusValley /> },
      { path: "lessons/ancient-china", element: <InstructorAncientChina /> },
      { path: "results", element: <InstructorResults /> },
      { path: "reports", element: <InstructorReports /> },
      { path: "profile", element: <InstructorProfile /> },
    ],
  },
  { path: "*", element: <Navigate to="/" replace /> },
]);

function App() {
  return (
    <LanguageProvider>
      <DataProvider>
        <AuthProvider>
          <PreferencesProvider>
            <LanguageSkeleton />
            <ScrollProgressRail />
            <RouterProvider router={router} />
          </PreferencesProvider>
        </AuthProvider>
      </DataProvider>
    </LanguageProvider>
  );
}

export default App;
