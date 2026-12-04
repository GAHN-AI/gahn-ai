import { notFound } from "next/navigation";
import { getCourse, getGrade, getLesson, getSubject, getUnit, schoolSlug } from "@/lib/schoolCourseCatalog";
import ReferenceLessonWorkspace from "@/components/lessons/ReferenceLessonWorkspace";

export default async function SchoolLessonOverview({params}:{
  params:Promise<{subject:string;grade:string;course:string;unit:string;lesson:string}>;
}) {
  const {subject:s,grade:g,course:c,unit:u,lesson:l}=await params;
  const subject=getSubject(s),grade=getGrade(g);
  if(!subject||grade===null)notFound();
  const course=getCourse(subject,grade,c);
  if(!course)notFound();
  const unit=getUnit(course,u);
  if(!unit)notFound();
  const lesson=getLesson(unit,l);
  if(!lesson)notFound();
  const courseHref="/school-help/"+subject.slug+"/grade-"+grade+"/"+course.slug;
  return <main id="main-content" className="min-h-screen bg-[#F4F7FB] px-3 py-4 sm:px-5">
    <div className="mx-auto max-w-[1600px]"><ReferenceLessonWorkspace
      world="School Help" subject={course.title} unit={unit.title} lesson={lesson}
      backHref={courseHref} lessonCount={course.units.reduce((n,u)=>n+u.topics.length,0)}
      sections={course.units.map(item=>({title:item.title,lessons:item.topics.map(topic=>({title:topic,current:item===unit&&topic===lesson,href:courseHref+"/lesson/"+schoolSlug(item.title)+"/"+schoolSlug(topic)}))}))}
      notice={subject.title+" · Grade "+grade+" · Example curriculum"}
    /></div>
  </main>;
}
