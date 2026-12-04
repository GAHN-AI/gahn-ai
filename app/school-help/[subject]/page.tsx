import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, GraduationCap } from "lucide-react";
import { getSubject, GRADES } from "@/lib/schoolCourseCatalog";
import { SchoolHeader, SchoolCrumbs, SchoolShell } from "@/components/school/SchoolNavigation";

export default async function SchoolSubjectPage({ params }: { params: Promise<{ subject: string }> }) {
  const { subject: slug } = await params;
  const subject = getSubject(slug);
  if (!subject) notFound();

  return (
    <SchoolShell>
      <SchoolHeader />
      <div className="mx-auto max-w-[1180px] px-5 pb-20 pt-9 sm:px-8 sm:pt-12">
        <SchoolCrumbs items={[{ title: subject.title }]}/>
        <div className="mt-7 max-w-[700px]">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#1677FF]">Choose your level</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-[-0.04em] sm:text-[42px]">{subject.title}</h1>
          <p className="mt-3 text-[15px] leading-7 text-[#566982]">
            {subject.summary}. Choose a grade to explore example courses for that level.
          </p>
        </div>

        <section aria-labelledby="grade-heading" className="mt-8">
          <h2 id="grade-heading" className="text-xl font-semibold tracking-tight">Select your grade</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {GRADES.map((grade) => (
              <Link key={grade} href={`/school-help/${subject.slug}/grade-${grade}`}
                className="group flex min-h-[114px] flex-col justify-between rounded-[16px] border border-[#DDE6F2] bg-white p-5 transition hover:-translate-y-0.5 hover:border-[#9BC4FD] hover:shadow-[0_12px_30px_rgba(11,23,57,0.07)]">
                <span className="flex items-center justify-between text-[#1677FF]">
                  <GraduationCap className="h-5 w-5" aria-hidden="true"/>
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true"/>
                </span>
                <span className="mt-3 text-lg font-semibold">Grade {grade}</span>
                <span className="text-xs text-[#60718A]">{grade <= 8 ? "Middle school courses" : "High school courses"}</span>
              </Link>
            ))}
          </div>
          <p className="mt-5 text-sm text-[#62748B]">Curriculum varies by school and state. These are example course paths, not official district syllabi.</p>
        </section>
      </div>
    </SchoolShell>
  );
}
