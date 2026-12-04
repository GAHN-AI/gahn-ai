import type { Metadata } from "next";
import SchoolHelpPreview from "@/components/school/SchoolHelpPreview";

export const metadata: Metadata = {
  title: "School Help Preview | GAHN AI",
  description:
    "Explore GAHN AI School Help subjects using photo cards, choose your grade and course, and browse upcoming units and lessons. Upload Homework has its own separate preview page.",
};

export default function SchoolHelpPage() {
  return <SchoolHelpPreview />;
}
