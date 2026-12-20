import LessonTemplate from "../../../../components/lesson/LessonTemplate";
import { LESSONS_BY_SLUG } from "../../../../services/lessonsData";

function IndusValley() {
  return <LessonTemplate lesson={LESSONS_BY_SLUG["indus-valley"]} mode="instructor" />;
}

export default IndusValley;
