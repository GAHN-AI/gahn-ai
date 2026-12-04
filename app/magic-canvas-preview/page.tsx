import type { Metadata } from "next";
import ReferenceLessonWorkspace from "@/components/lessons/ReferenceLessonWorkspace";

export const metadata:Metadata={title:"Magic Canvas Preview | GAHN AI",description:"Explore the illustrative HTML lesson workspace. No live teaching or learner progress is enabled."};
export default function MagicCanvasPreviewPage(){
  return <main id="main-content" className="min-h-screen bg-[#F4F7FB] px-3 py-4 sm:px-5"><div className="mx-auto max-w-[1600px]"><ReferenceLessonWorkspace
    world="Career Skills" subject="Web Development" unit="HTML Basics" lesson="What is HTML?"
    backHref="/learn/career-skills" lessonCount={4} htmlExample
    notice="Reference design example — independent of your actual course and its prerequisites."
    sections={[{title:"HTML - From Basics to Advanced",lessons:[{title:"What is HTML?",current:true,minutes:4},{title:"How to Set Up Your Development Environment",locked:true,minutes:6},{title:"Your First HTML File",locked:true,minutes:8},{title:"HTML Document Structure",locked:true,minutes:10}]}]}
  /></div></main>;
}
