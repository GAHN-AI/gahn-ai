import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, ChevronDown, Layers3 } from "lucide-react";
import { getCourse, getGrade, getSubject, schoolSlug } from "@/lib/schoolCourseCatalog";
import { SchoolHeader, SchoolCrumbs, SchoolShell } from "@/components/school/SchoolNavigation";

export default async function CourseUnitsPage({ params }: {
  params: Promise<{ subject: string; grade: string; course: string }>;
}) {
  const { subject: subjectSlug, grade: gradeSlug, course: courseSlug } = await params;
  const subject = getSubject(subjectSlug);
  const grade = getGrade(gradeSlug);
  if (!subject || grade === null) notFound();
  const course = getCourse(subject, grade, courseSlug);
  if (!course) notFound();
  const gradeHref = `/school-help/${subject.slug}/grade-${grade}`;
  const courseHref = `${gradeHref}/${course.slug}`;

  return (
    <SchoolShell>
      <SchoolHeader backHref={gradeHref} backLabel="All courses"/>
      <div className="mx-auto max-w-[1100px] px-5 pb-20 pt-9 sm:px-8 sm:pt-12">
        <SchoolCrumbs items={[
          { title: subject.title, href: `/school-help/${subject.slug}` },
          { title: `Grade ${grade}`, href: gradeHref },
          { title: course.title },
        ]}/>
        <div className="mt-7 overflow-hidden rounded-[18px] border border-[#DCE5F2] bg-white">
          <div className="grid md:grid-cols-[minmax(0,1.3fr)_280px]">
            <div className="p-6 sm:p-9">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#1677FF]">{subject.title} · Grade {grade}</p>
              <h1 className="mt-3 text-3xl font-semibold tracking-[-0.035em] sm:text-[38px]">{course.title}</h1>
              <p className="mt-3 text-sm leading-7 text-[#536780]">{course.summary}</p>
              <p className="mt-3 text-xs leading-6 text-[#687A91]">
                Open one unit at a time to see the lessons. Guided AI teaching is in development.
              </p>
            </div>
            <div className="relative hidden min-h-[225px] md:block">
              <Image unoptimized fill src={course.imageUrl} alt="" sizes="280px" className="object-cover"/>
            </div>
          </div>
        </div>

        <section aria-labelledby="course-units-heading" className="mt-9">
          <h2 id="course-units-heading" className="text-2xl font-semibold tracking-tight">Course units</h2>
          <p className="mt-2 text-sm text-[#5B708C]">Choose a unit to see its lessons. Each unit starts closed so it's easy to focus.</p>
          <div className="mt-5 space-y-3">
            {course.units.map((unit, index) => (
              <details key={schoolSlug(unit.title)} className="group overflow-hidden rounded-[16px] border border-[#DCE5F1] bg-white shadow-[0_5px_17px_rgba(11,23,57,0.025)]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 transition hover:bg-[#F7FAFF] sm:px-6">
                  <span className="flex min-w-0 items-center gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#EAF3FF] text-[#1677FF]">
                      <Layers3 className="h-5 w-5" aria-hidden="true"/>
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold uppercase tracking-wider text-[#73859C]">Unit {index + 1}</span>
                      <span className="mt-1 block text-base font-semibold leading-6 text-[#172C4C]">{unit.title}</span>
                    </span>
                  </span>
                  <span className="flex shrink-0 items-center gap-3 text-xs text-[#64758C]">
                    <span className="hidden sm:inline">{unit.topics.length} lessons</span>
                    <ChevronDown className="h-5 w-5 text-[#1677FF] transition group-open:rotate-180" aria-hidden="true"/>
                  </span>
                </summary>
                <div className="border-t border-[#E9EFF7] px-3 py-2 sm:px-6">
                  {unit.topics.map((topic, topicIndex) => (
                    <Link key={topic}
                      href={`${courseHref}/lesson/${schoolSlug(unit.title)}/${schoolSlug(topic)}`}
                      className="group/lesson flex items-center justify-between gap-4 rounded-lg px-3 py-3 text-sm transition hover:bg-[#F1F7FF]">
                      <span className="flex min-w-0 items-center gap-3">
                        <BookOpen className="h-4 w-4 shrink-0 text-[#1677FF]" aria-hidden="true"/>
                        <span className="text-xs text-[#71829A]">{topicIndex + 1}.</span>
                        <span className="font-semibold text-[#324B6B]">{topic}</span>
                      </span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#1677FF] transition group-hover/lesson:translate-x-1" aria-hidden="true"/>
                    </Link>
                  ))}
                </div>
              </details>
            ))}
          </div>
        </section>
      </div>
    </SchoolShell>
  );
}
