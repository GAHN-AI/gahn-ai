import type { Metadata } from "next";
import SchoolHomeworkPreview from "@/components/school/SchoolHomeworkPreview";

export const metadata: Metadata = {
  title: "Upload Homework | GAHN AI School Help",
  description: "Preview how worksheets, Chromebook files, and class notes will be added to GAHN AI School Help. Actual uploads and AI teaching are not available yet.",
};

export default function SchoolHomeworkPage() {
  return <SchoolHomeworkPreview/>;
}
