import LessonTemplate from "../../../../components/lesson/LessonTemplate";
import { LESSONS_BY_SLUG } from "../../../../services/lessonsData";

function AncientChina() {
  return <LessonTemplate lesson={LESSONS_BY_SLUG["ancient-china"]} mode="instructor" />;
}

export default AncientChina;
