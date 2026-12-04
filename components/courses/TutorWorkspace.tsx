import type { Course } from "@/lib/course-content/schema";
import { canvasExampleFor } from "@/lib/tutor/canvasExamples";
import { courseOverviewHref } from "@/lib/courses";
import ReferenceLessonWorkspace from "@/components/lessons/ReferenceLessonWorkspace";

export default function TutorWorkspace({course,requestedLocked=false,legacyLink=false}:{
  course:Course; requestedLocked?:boolean; legacyLink?:boolean;
}) {
  const firstSection=course.sections[0],firstLesson=firstSection.lessons[0];
  const htmlExample=course.world==="career-skills" && /web development/i.test(course.title) && /html/i.test(firstLesson.title);
  return <ReferenceLessonWorkspace
    world={course.world==="career-skills"?"Career Skills":course.world==="school-help"?"School Help":course.world.replace(/-/g," ")}
    subject={course.title} unit={firstSection.title} lesson={firstLesson.title}
    backHref={courseOverviewHref(course)} lessonCount={course.lessonCount}
    objective={firstLesson.objective} htmlExample={htmlExample} examples={canvasExampleFor(course)}
    sections={course.sections.map((section,i)=>({title:section.title,lessons:section.lessons.map((lesson,j)=>({title:lesson.title,current:i===0&&j===0,locked:i!==0||j!==0}))}))}
    notice={requestedLocked?"That lesson is locked. Your course starts at its first lesson.":legacyLink?"This is the revised course. Previous learning records have not been changed.":undefined}
  />;
}
