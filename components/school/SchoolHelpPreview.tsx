import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, UploadCloud, GraduationCap } from "lucide-react";
import { SUBJECT_CARDS } from "@/lib/schoolCourseCatalog";
import { SchoolPhotoCard } from "@/components/school/SchoolPhotoCard";

export default function SchoolHelpPreview() {
  return (
    <main id="main-content" className="min-h-screen bg-[#F6F8FC] text-[#0B1739]">
      <header className="border-b border-[#E1E8F2] bg-white">
        <div className="mx-auto flex min-h-[72px] max-w-[1240px] flex-wrap items-center justify-between gap-4 px-5 py-3 sm:px-8">
          <Link href="/" className="flex items-center gap-3" aria-label="GAHN AI homepage">
            <Image unoptimized src="/logo/favicon.png" alt="" width={38} height={38} className="rounded-full"/>
            <span className="font-bold tracking-tight">GAHN AI</span>
          </Link>
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-[#425675] hover:text-[#1677FF]">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back Home
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-[1240px] px-5 pb-20 pt-9 sm:px-8 sm:pt-12">
        <div className="flex flex-col gap-5 border-b border-[#DFE6F1] pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-[720px]">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-[#1677FF]">
              <GraduationCap className="h-4 w-4" aria-hidden="true" /> School Help · Subject library
            </p>
            <h1 className="mt-4 text-3xl font-semibold tracking-[-0.04em] sm:text-[40px]">What would you like to learn?</h1>
            <p className="mt-3 max-w-xl text-[15px] leading-7 text-[#52647D]">
              Choose a subject, pick a grade, then explore its courses and lessons. No homework is required.
            </p>
          </div>
          <Link href="/school-help/homework"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl border border-[#AFCBF3] bg-white px-5 py-3 text-sm font-semibold text-[#135EBD] transition hover:bg-[#EAF3FF]">
            <UploadCloud className="h-5 w-5" aria-hidden="true"/> Upload Homework
            <ArrowRight className="h-4 w-4" aria-hidden="true"/>
          </Link>
        </div>
        <section aria-labelledby="school-subjects-title" className="pt-8">
          <h2 id="school-subjects-title" className="text-xl font-semibold tracking-[-0.02em]">
            School subjects
          </h2>
          <p className="mt-1 text-sm text-[#60718A]">Select a subject to see its grade levels. Courses are preview examples; live AI teaching is not available yet.</p>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {SUBJECT_CARDS.map((subject) => (
              <SchoolPhotoCard
                key={subject.slug}
                href={`/school-help/${subject.slug}`}
                title={subject.title}
                description={subject.summary}
                imageUrl={subject.imageUrl}
                caption="Choose subject"
              />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
