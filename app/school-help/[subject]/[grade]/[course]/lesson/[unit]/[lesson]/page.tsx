import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Clock3 } from "lucide-react";
import { getCourse, getGrade, getLesson, getSubject, getUnit } from "@/lib/schoolCourseCatalog";
import { SchoolHeader, SchoolCrumbs, SchoolShell } from "@/components/school/SchoolNavigation";

const roadmap = [
  { title: "Quick Refresher", text: "Start with the key idea and a worked example." },
  { title: "Guided Practice", text: "Try a question with support from the future instructor." },
  { title: "Mistake Check", text: "Review where your reasoning needs another explanation." },
  { title: "Mastery Check", text: "Practice again to check what you understand." },
];

export default async function SchoolLessonOverview({ params }: {
  params: Promise<{ subject: string; grade: string; course: string; unit: string; lesson: string }>;
}) {
  const { subject: s, grade: g, course: c, unit: u, lesson: l } = await params;
  const subject = getSubject(s);
  const grade = getGrade(g);
  if (!subject || grade === null) notFound();
  const course = getCourse(subject, grade, c);
  if (!course) notFound();
  const unit = getUnit(course, u);
  if (!unit) notFound();
  const lesson = getLesson(unit, l);
  if (!lesson) notFound();

  const gradeHref = `/school-help/${subject.slug}/grade-${grade}`;
  const courseHref = `${gradeHref}/${course.slug}`;
  return (
    <SchoolShell>
      <SchoolHeader backHref={courseHref} backLabel="Back to course units" />
      <div className="mx-auto max-w-[900px] px-5 pb-20 pt-9 sm:px-8 sm:pt-12">
        <SchoolCrumbs items={[
          { title: subject.title, href: `/school-help/${subject.slug}` },
          { title: `Grade ${grade}`, href: gradeHref },
          { title: course.title, href: courseHref },
          { title: lesson },
        ]}/>
        <div className="mt-8 rounded-[20px] border border-[#DDE6F2] bg-white p-6 sm:p-9">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-[#1677FF]">
            <Clock3 className="h-4 w-4" /> Planned lesson
          </div>
          <h1 className="mt-4 text-3xl font-semibold tracking-[-0.035em] sm:text-[38px]">{lesson}</h1>
          <p className="mt-2 text-sm text-[#58708C]">{course.title} · {unit.title} · Grade {grade}</p>
          <p className="mt-5 text-sm leading-7 text-[#4A607A]">
            This lesson is part of the planned GAHN AI curriculum. The private AI instructor
            and interactive Magic Canvas are not available during early access.
          </p>
          <h2 className="mt-8 text-lg font-semibold">How this lesson will work</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {roadmap.map((step, index) => (
              <div key={step.title} className="rounded-xl border border-[#DFE8F4] bg-[#F7FAFE] p-4">
                <span className="flex items-center gap-2 text-sm font-semibold text-[#143D7A]">
                  <CheckCircle2 className="h-4 w-4 text-[#1677FF]" aria-hidden="true"/>
                  {index + 1}. {step.title}
                </span>
                <p className="mt-2 text-sm leading-6 text-[#5C718A]">{step.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/signup" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#1677FF] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0D61D7]">
              Join early access <ArrowRight className="h-4 w-4" aria-hidden="true"/>
            </Link>
            <Link href={courseHref} className="inline-flex min-h-11 items-center rounded-xl border border-[#D3DFEF] px-5 py-3 text-sm font-semibold text-[#315275] hover:bg-[#F5F8FD]">
              Browse more lessons
            </Link>
          </div>
        </div>
      </div>
    </SchoolShell>
  );
}
