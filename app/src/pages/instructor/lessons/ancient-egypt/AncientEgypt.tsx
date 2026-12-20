import LessonTemplate from "../../../../components/lesson/LessonTemplate";
import { LESSONS_BY_SLUG } from "../../../../services/lessonsData";

function AncientEgypt() {
  return <LessonTemplate lesson={LESSONS_BY_SLUG["ancient-egypt"]} mode="instructor" />;
}

export default AncientEgypt;
