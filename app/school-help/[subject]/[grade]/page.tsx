import { notFound } from "next/navigation";
import { getGrade, getCourses, getSubject } from "@/lib/schoolCourseCatalog";
import { SchoolHeader, SchoolCrumbs, SchoolShell } from "@/components/school/SchoolNavigation";
import { SchoolPhotoCard } from "@/components/school/SchoolPhotoCard";

export default async function SubjectGradePage({ params }: {
  params: Promise<{ subject: string; grade: string }>;
}) {
  const { subject: slug, grade: gradeSlug } = await params;
  const subject = getSubject(slug);
  const grade = getGrade(gradeSlug);
  if (!subject || grade === null) notFound();
  const courses = getCourses(subject, grade);

  return (
    <SchoolShell>
      <SchoolHeader backHref={`/school-help/${subject.slug}`} backLabel="Change grade"/>
      <div className="mx-auto max-w-[1220px] px-5 pb-20 pt-9 sm:px-8 sm:pt-12">
        <SchoolCrumbs items={[
          { title: subject.title, href: `/school-help/${subject.slug}` },
          { title: `Grade ${grade}` },
        ]}/>
        <div className="mt-7 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#1677FF]">{subject.title} · Grade {grade}</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-[-0.04em] sm:text-[40px]">Choose a course</h1>
          <p className="mt-3 text-[15px] leading-7 text-[#566982]">
            Select what you want to study, then browse its units and individual lessons.
          </p>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <SchoolPhotoCard key={course.slug}
              href={`/school-help/${subject.slug}/grade-${grade}/${course.slug}`}
              title={course.title} description={course.summary} imageUrl={course.imageUrl} caption="Explore course"/>
          ))}
        </div>
        <p className="mt-6 text-sm text-[#60718A]">Example courses only. Your school's course sequence may be different.</p>
      </div>
    </SchoolShell>
  );
}
