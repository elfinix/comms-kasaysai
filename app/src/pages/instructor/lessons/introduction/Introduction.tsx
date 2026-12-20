import LessonTemplate from "../../../../components/lesson/LessonTemplate";
import { LESSONS_BY_SLUG } from "../../../../services/lessonsData";

function Introduction() {
  return <LessonTemplate lesson={LESSONS_BY_SLUG.introduction} mode="instructor" />;
}

export default Introduction;
