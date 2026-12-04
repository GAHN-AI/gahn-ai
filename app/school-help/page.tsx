import type { Metadata } from "next";
import SchoolHelpPreview from "@/components/school/SchoolHelpPreview";

export const metadata: Metadata = {
  title: "School Help Preview | GAHN AI",
  description:
    "Preview GAHN AI School Help. Explore grade 6–12 subjects, choose your study goal, and see mock paper, Chromebook, and lesson workspace tools. No live AI sessions yet.",
};

export default function SchoolHelpPage() {
  return <SchoolHelpPreview />;
}
