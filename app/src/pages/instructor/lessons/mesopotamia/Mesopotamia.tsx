import LessonTemplate from "../../../../components/lesson/LessonTemplate";
import { LESSONS_BY_SLUG } from "../../../../services/lessonsData";

function Mesopotamia() {
  return <LessonTemplate lesson={LESSONS_BY_SLUG.mesopotamia} mode="instructor" />;
}

export default Mesopotamia;
