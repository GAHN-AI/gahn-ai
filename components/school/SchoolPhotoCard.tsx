import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function SchoolPhotoCard({
  href, title, description, imageUrl, caption = "Explore lessons",
}: {
  href: string;
  title: string;
  description: string;
  imageUrl: string;
  caption?: string;
}) {
  return (
    <Link href={href} className="group flex min-w-0 flex-col overflow-hidden rounded-[16px] border border-[#E1E3E8] bg-white transition hover:-translate-y-1 hover:border-[#B6D1FB] hover:shadow-[0_16px_35px_rgba(11,23,57,0.09)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#1677FF]">
      <div className="relative h-[190px] overflow-hidden bg-[linear-gradient(135deg,#0B1739,#1677FF)] sm:h-[210px]">
        <Image unoptimized width={1200} height={800} src={imageUrl} alt="" loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]" />
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,transparent_25%,rgba(5,16,36,0.78)_100%)]" />
        <h2 className="absolute bottom-5 left-5 right-5 text-xl font-semibold tracking-[-0.02em] text-white sm:text-[22px]">
          {title}
        </h2>
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <p className="flex-1 text-sm leading-6 text-[#53647C]">{description}</p>
        <span className="mt-4 flex items-center justify-between border-t border-[#ECF0F5] pt-3 text-sm font-semibold text-[#1677FF]">
          {caption}<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true"/>
        </span>
      </div>
    </Link>
  );
}
