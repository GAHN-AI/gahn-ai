import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ChevronRight } from "lucide-react";

export function SchoolHeader({ backHref = "/school-help", backLabel = "All subjects" }: { backHref?: string; backLabel?: string }) {
  return (
    <header className="border-b border-[#E2E9F3] bg-white">
      <div className="mx-auto flex min-h-[72px] max-w-[1240px] flex-wrap items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5" aria-label="GAHN AI homepage">
          <Image unoptimized src="/logo/favicon.png" alt="" width={38} height={38} className="rounded-full" />
          <span className="font-bold tracking-tight text-[#0B1739]">GAHN AI</span>
        </Link>
        <Link href={backHref} className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-[#435775] hover:text-[#1677FF]">
          <ArrowLeft className="h-4 w-4" aria-hidden="true"/>{backLabel}
        </Link>
      </div>
    </header>
  );
}

export function SchoolCrumbs({ items }: { items: { title: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#61738B]">
      <Link href="/school-help" className="hover:text-[#1677FF]">School Help</Link>
      {items.map((item, index) => (
        <span key={index} className="inline-flex items-center gap-1.5">
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true"/>
          {item.href ? <Link href={item.href} className="hover:text-[#1677FF]">{item.title}</Link> :
            <span aria-current="page" className="font-semibold text-[#263F61]">{item.title}</span>}
        </span>
      ))}
    </nav>
  );
}
export function SchoolShell({ children }: { children: ReactNode }) {
  return <main id="main-content" className="min-h-screen bg-[#F6F8FC] text-[#0B1739]">{children}</main>;
}
