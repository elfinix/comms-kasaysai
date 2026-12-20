import { Navigate } from "react-router-dom";
import LessonTemplate from "../../../../components/lesson/LessonTemplate";
import { useAuth } from "../../../../context/AuthContext";
import { useData } from "../../../../context/DataContext";
import { isLessonUnlocked } from "../../../../services/achievementEngine";
import { LESSONS_BY_SLUG } from "../../../../services/lessonsData";

function AncientChina() {
  const { studentUser } = useAuth();
  const { getStudentProgress } = useData();
  if (!studentUser) return null;

  const progress = getStudentProgress(studentUser.lrn);
  if (!isLessonUnlocked("ancient-china", progress.completedLessons)) {
    return <Navigate to="/student/learning" replace />;
  }

  return <LessonTemplate lesson={LESSONS_BY_SLUG["ancient-china"]} mode="student" />;
}

export default AncientChina;
