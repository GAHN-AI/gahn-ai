"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { CanvasBlock } from "@/lib/tutor/progression";
import { ArrowRight, AudioLines, BookOpen, CheckCircle2, ChevronDown, CircleHelp, ClipboardList, Copy, FileText, Lightbulb, LockKeyhole, LogOut, Maximize, Mic, MicOff, MessageSquareText, PencilLine, PlayCircle, Send, Settings, Video, VideoOff, Volume2, VolumeX } from "lucide-react";

export type WorkspaceSection = { title: string; lessons: { title: string; current?: boolean; locked?: boolean; minutes?: number; href?: string }[] };
type Props = {
  world: string; subject: string; unit: string; lesson: string; backHref: string;
  sections: WorkspaceSection[]; lessonCount: number; objective?: string; htmlExample?: boolean;
  homework?: { file?: File | null; notes?: string; source: string }; onEnd?: () => void;
  notice?: string; examples?: CanvasBlock[];
};
const panel = "min-w-0 rounded-xl border border-[#E0E8F4] bg-white";
const secondary = "inline-flex items-center justify-center gap-2 rounded-md border border-[#DCE6F3] bg-[#F5F8FC] px-3 py-2 text-xs font-medium text-[#20375D] hover:bg-[#EAF3FF] disabled:opacity-50";
const primary = "inline-flex items-center justify-center gap-2 rounded-md bg-[#0B1739] px-3 py-2 text-xs font-semibold text-white hover:bg-[#19345F] disabled:opacity-50";
const headings = ["<h1>This is a main heading</h1>", "<h2>This is a subheading</h2>", "<h3>This is a smaller heading</h3>"];
const htmlPage = '<!DOCTYPE html>\n<html lang="en">\n  <head>\n    <meta charset="UTF-8">\n    <title>My Website</title>\n  </head>\n  <body>\n    <h1>Hello, World!</h1>\n    <p>This is my first webpage.</p>\n  </body>\n</html>';
const tabs = [{label:"Explain",Icon:BookOpen},{label:"Notes",Icon:FileText},{label:"Quiz",Icon:CircleHelp},{label:"Assignments",Icon:ClipboardList}] as const;
type Tab = (typeof tabs)[number]["label"];

function ExampleBlock({block}:{block:CanvasBlock}){return <article className="rounded-md border border-[#E1EAF6] bg-[#F7FAFF] p-3"><h3 className="text-xs font-bold">{block.title}</h3>{block.type==="text"?<p className="mt-2 text-xs leading-5">{block.text}</p>:block.type==="steps"?<ol className="mt-2 list-decimal space-y-1 pl-4 text-xs">{block.items.map((item,i)=><li key={i}>{item}</li>)}</ol>:block.type==="code"?<CodeSample lines={block.code.split("\n")}/>:block.type==="equation"?<CodeSample lines={block.lines}/>:<div className="mt-2 overflow-x-auto"><table className="w-full text-left text-xs"><thead><tr>{block.headers.map((header,i)=><th key={i} className="bg-[#E4EEFA] p-2">{header}</th>)}</tr></thead><tbody>{block.rows.map((row,i)=><tr key={i}>{row.map((cell,j)=><td key={j} className="border-t border-[#E1EAF6] p-2">{cell}</td>)}</tr>)}</tbody></table></div>}</article>}

function CodeSample({ lines, dark = false }: { lines: string[]; dark?: boolean }) {
  return <pre className={`overflow-x-auto rounded-md p-3 font-mono text-[11px] leading-5 ${dark ? "bg-[#1B2029] text-[#E2E8F0]" : "bg-[#EDF4FC] text-[#20375D]"}`}>
    {lines.map((line,i) => <span key={i} className="flex"><span aria-hidden="true" className="mr-3 w-4 shrink-0 select-none text-right text-[#879DBA]">{i+1}</span><code>{line.split(/(<[^>]+>)/g).map((part,j)=><span key={j} className={part.startsWith("<") ? dark ? "text-[#82CFFF]" : "text-[#C43B79]" : ""}>{part}</span>)}</code></span>)}
  </pre>;
}

export default function ReferenceLessonWorkspace({world,subject,unit,lesson,backHref,sections,lessonCount,objective,htmlExample=false,homework,onEnd,notice,examples}:Props) {
  const [tab,setTab]=useState<Tab>("Explain");
  const [textMode,setTextMode]=useState(true);
  const [muted,setMuted]=useState(true);
  const [sound,setSound]=useState(true);
  const [captions,setCaptions]=useState(true);
  const [settings,setSettings]=useState(false);
  const [input,setInput]=useState("");
  const [messages,setMessages]=useState<string[]>([]);
  const [answer,setAnswer]=useState("");
  const [feedback,setFeedback]=useState("");
  const [saved,setSaved]=useState(false);
  const [copied,setCopied]=useState(false);
  const [remaining,setRemaining]=useState(1800);
  const [running,setRunning]=useState(false);
  const [fileUrl,setFileUrl]=useState("");
  const videoRef=useRef<HTMLDivElement>(null);
  const inputRef=useRef<HTMLInputElement>(null);
  const deadline=useRef(0);
  const explanation=htmlExample?"HTML has six heading levels, from <h1> (most important) to <h6> (least important).":objective || `Explore the key ideas in ${lesson} and practice explaining them in your own words.`;
  const summary=htmlExample?"HTML has 6 heading elements. They help structure your webpage and improve readability.":`Review ${lesson}. Write the main idea, one example, and a question you still have.`;
  const assignment=htmlExample?"Create a simple HTML page with a main heading, a subheading, and a short paragraph about yourself.":`Create a short example or explanation of ${lesson}, showing each step in your reasoning.`;
  const practice=htmlExample?"Create a main heading and a subheading for a personal portfolio page.":`Explain one important idea from ${lesson} in your own words.`;
  const [notes,setNotes]=useState(summary);
  const [openUnits,setOpenUnits]=useState<Record<number,boolean>>(()=>Object.fromEntries(sections.map((s,i)=>[i,s.lessons.some(l=>l.current)||i===0])));
  useEffect(()=>{
    if(!running)return;
    const tick=()=>{const seconds=Math.max(0,Math.ceil((deadline.current-Date.now())/1000));setRemaining(seconds);if(seconds===0)setRunning(false);};
    tick();const id=window.setInterval(tick,250);return()=>window.clearInterval(id);
  },[running]);
  const file=homework?.file;
  useEffect(()=>{if(!file)return;const url=URL.createObjectURL(file);setFileUrl(url);return()=>URL.revokeObjectURL(url);},[file]);
  function toggleTimer(){if(running){setRunning(false);return;}deadline.current=Date.now()+(remaining||1800)*1000;setRemaining(remaining||1800);setRunning(true);}
  function checkAnswer(){if(!answer.trim()){setFeedback("Enter your answer first.");return;}if(htmlExample){setFeedback(/<h1>[^<]+<\/h1>/i.test(answer)&&/<h2>[^<]+<\/h2>/i.test(answer)?"Nice work — both heading levels are present.":"Try including a complete <h1> and <h2> element, each with opening and closing tags.");}else setFeedback("Response recorded in this preview. Live tutor feedback and mastery assessment are not available yet.");}
  async function copyCode(){try{await navigator.clipboard.writeText(headings.join("\n"));setCopied(true);}catch{setCopied(false);setFeedback("Clipboard unavailable. Select and copy the example manually.");}}
  function saveNote(){setSaved(true);}
  function sendMessage(){if(!input.trim())return;setMessages(m=>[...m,input.trim()]);setInput("");}
  async function fullscreen(){try{if(document.fullscreenElement)await document.exitFullscreen();else await videoRef.current?.requestFullscreen();}catch{setFeedback("Fullscreen is not available in this browser.");}}
  return <div className="min-w-0 text-[#0B1739]" data-workspace-preview="true">
    <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E0E8F4] px-1 pb-3">
      <nav aria-label="Lesson breadcrumb" className="flex min-w-0 flex-wrap items-center gap-2 text-xs text-[#61748E]">
        <Link href="/" className="mr-2 text-xl font-extrabold tracking-tight text-[#0B1739]">GAHN <span className="text-[#1677FF]">AI</span></Link>
        <span>/</span><Link href={backHref} className="hover:text-[#1677FF]">{world}</Link><span>/</span><span>{subject}</span><span>/</span><span className="font-medium">{unit}</span><span>/</span><span>{lesson}</span>
      </nav>
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={toggleTimer} className={secondary} title="Start or pause the local 30-minute preview timer"><span className="tabular-nums font-bold">{Math.floor(remaining/60).toString().padStart(2,"0")}:{(remaining%60).toString().padStart(2,"0")}</span>{running?"Pause":"Start"}</button>
        <span className="inline-flex items-center gap-1 rounded-md bg-[#EAF0F8] px-3 py-2 text-xs font-semibold"><LockKeyhole className="h-3 w-3"/> Private lesson preview</span>
        {onEnd?<button type="button" onClick={onEnd} className="inline-flex items-center gap-1 rounded-md border border-red-400 px-3 py-2 text-xs font-semibold text-red-600"><LogOut className="h-4 w-4"/> End lesson</button>:<Link href={backHref} className="inline-flex items-center gap-1 rounded-md border border-red-400 px-3 py-2 text-xs font-semibold text-red-600"><LogOut className="h-4 w-4"/> End lesson</Link>}
      </div>
    </header>
    <div className="mt-2 h-1 overflow-hidden rounded-full bg-[#E4ECF8]" role="progressbar" aria-label="Preview study timer elapsed" aria-valuenow={1800-remaining} aria-valuemin={0} aria-valuemax={1800}><div className="h-full bg-[#1677FF]" style={{width:`${(1800-remaining)/18}%`}}/></div>
    <p className="my-2 text-xs text-[#60748C]">Interactive interface preview · No live instructor, AI calls, recording, uploads or mastery tracking. Controls and notes are local to this page.</p>
    {notice&&<p role="status" className="mb-2 rounded-md bg-[#FFF7E5] p-2 text-xs text-[#785F30]">{notice}</p>}
    <div className="grid items-stretch gap-3 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
      <section aria-label="AI instructor and conversation" className={panel+" flex flex-col p-2"}>
        <div ref={videoRef} data-instructor-video-slot="instructor" className="relative flex aspect-video min-h-[210px] flex-col items-center justify-center overflow-hidden rounded-lg bg-[#101B30] text-white">
          <div className="absolute left-2 right-2 top-2 flex justify-between gap-2 text-[11px]"><span className="rounded-md bg-[#080E20]/90 px-2 py-1.5"><span className="mr-1 inline-block h-2 w-2 rounded-full bg-[#91A4BF]"/>Alex · AI Instructor</span><span className="flex items-center gap-1 rounded-md bg-[#080E20]/90 px-2 py-1.5"><AudioLines className="h-4 w-4 text-[#3295FF]"/> Offline preview</span></div>
          <VideoOff className="h-10 w-10 text-[#8FA7C8]"/><p className="mt-3 text-sm font-semibold">Instructor video not connected</p><p className="mt-1 text-xs text-[#A9BDD4]">Live video will appear here after integration.</p>
          {captions&&<p className="absolute bottom-10 mx-4 max-w-[88%] rounded-md bg-black/75 px-3 py-2 text-center text-xs">Sample caption: {htmlExample?"In this lesson, you'll learn what HTML is and how to create your first webpage using heading elements.":`In this lesson, you'll explore ${lesson}.`}</p>}
          <div className="absolute inset-x-0 bottom-0 flex items-center gap-4 bg-black/70 px-3 py-2">
            <button type="button" aria-label={muted?"Unmute preview preference":"Mute preview preference"} onClick={()=>setMuted(!muted)}>{muted?<MicOff className="h-4 w-4"/>:<Mic className="h-4 w-4"/>}</button>
            <button disabled type="button" title="Camera unavailable during preview" aria-label="Camera unavailable"><Video className="h-4 w-4 opacity-50"/></button>
            <span className="flex-1"/>
            <button type="button" aria-label="Toggle sound preference" onClick={()=>setSound(!sound)}>{sound?<Volume2 className="h-4 w-4"/>:<VolumeX className="h-4 w-4"/>}</button>
            <button type="button" aria-label="Video settings" aria-expanded={settings} onClick={()=>setSettings(!settings)}><Settings className="h-4 w-4"/></button>
            <button type="button" aria-label="Toggle fullscreen" onClick={()=>void fullscreen()}><Maximize className="h-4 w-4"/></button>
          </div>
          {settings&&<div className="absolute bottom-10 right-2 rounded-lg bg-[#111C32] p-3 text-xs shadow-lg"><label className="flex gap-2"><input type="checkbox" checked={captions} onChange={e=>setCaptions(e.target.checked)}/> Sample captions</label><p className="mt-2 text-[#B7C8DA]">No media connected.</p></div>}
        </div>
        <div className="mt-2 grid grid-cols-3 gap-2">
          <button type="button" aria-pressed={muted} className={secondary} onClick={()=>setMuted(!muted)}>{muted?<MicOff className="h-4 w-4"/>:<Mic className="h-4 w-4"/>}{muted?"Mute":"Unmuted"}</button>
          <button type="button" aria-pressed={textMode} onClick={()=>{setTextMode(!textMode);if(!textMode)window.requestAnimationFrame(()=>inputRef.current?.focus());}} className={secondary+(textMode?" border-[#76ABFF] bg-[#E3EFFF] text-[#1677FF]":"")}><MessageSquareText className="h-4 w-4"/>Text</button>
          <button type="button" aria-pressed={sound} onClick={()=>setSound(!sound)} className={secondary}>{sound?<Volume2 className="h-4 w-4"/>:<VolumeX className="h-4 w-4"/>}Sound</button>
        </div>
        <div className="mt-3 flex-1 space-y-3 overflow-y-auto rounded-md bg-[#FAFCFF] p-2 max-h-44" aria-live="polite">
          {htmlExample&&<div className="flex gap-2"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#D8DFFC] text-xs font-semibold">JS</span><div><p className="text-[10px] text-[#71849A]"><strong>You</strong> · Sample transcript</p><p className="mt-1 rounded-md bg-[#EAF3FF] px-3 py-2 text-xs">Can you show an example of a heading element?</p></div></div>}
          {messages.map((m,i)=><div key={i} className="flex justify-end"><p className="max-w-[90%] whitespace-pre-wrap break-words rounded-lg bg-[#EAF3FF] px-3 py-2 text-xs">{m}</p></div>)}
          {messages.length>0&&<p className="text-xs text-[#60748C]">Message displayed locally. The instructor is not connected.</p>}
        </div>
        {textMode&&<form className="mt-2 flex gap-2" onSubmit={e=>{e.preventDefault();sendMessage();}}><input ref={inputRef} value={input} onChange={e=>setInput(e.target.value)} maxLength={2000} placeholder="Type your answer or ask a question..." aria-label="Your message" className="min-w-0 flex-1 rounded-md border border-[#DCE6F3] px-3 py-2 text-xs outline-none focus:border-[#1677FF]"/><button type="submit" className={primary} disabled={!input.trim()} aria-label="Send message"><Send className="h-4 w-4"/></button></form>}
        <p className="mt-1.5 text-[11px] text-[#7587A1]">{textMode?"Type instead of speaking. Live video responses are not connected yet.":"Text mode hidden. Voice is unavailable in preview."}</p>
      </section>
      <section data-learning-workspace="magic-canvas" className={panel+" flex flex-col p-3"}>
        <div className="flex flex-wrap items-center gap-2"><h1 className="text-2xl font-extrabold tracking-tight">Magic Canvas</h1><span className="rounded-full bg-[#E5F0FF] px-2 py-1 text-[11px] font-semibold text-[#1677FF]">{subject}</span></div>
        <p className="mt-1 text-sm text-[#536B86]">{htmlExample?"HTML Basics - Creating Your First Webpage":`${unit} - ${lesson}`}</p>
        <div aria-label="Magic Canvas sections" className="mt-3 grid grid-cols-2 gap-1 sm:grid-cols-4">{tabs.map(({label,Icon})=><button key={label} type="button" aria-pressed={tab===label} onClick={()=>setTab(label)} className={secondary+(tab===label?" border-[#A5C9FF] bg-[#E4F0FF] text-[#1677FF]":"")}><Icon className="h-4 w-4"/>{label}</button>)}</div>
        <div className="mt-3 flex-1 rounded-lg border border-[#E1EAF6] p-3">
          {tab==="Explain"&&<>
            <h2 className="text-xl font-extrabold tracking-tight">{htmlExample?"HTML Heading Elements":lesson}</h2>
            <p className="mt-2 text-xs leading-5 text-[#435C80]">{htmlExample?"Headings are used to define the most important text on a webpage. ":""}{explanation}</p>
            {htmlExample?<div className="mt-3 grid gap-2 sm:grid-cols-[1.15fr_0.85fr]">
              <div className="overflow-hidden rounded-md border border-[#E0EAF8] bg-[#EDF4FC]"><div className="flex items-center justify-between bg-[#E4EEFA] px-3 py-1.5 text-xs font-semibold">HTML<button type="button" onClick={()=>void copyCode()} className="flex items-center gap-1 rounded border border-[#D4E1F2] bg-white px-1.5 py-1 text-[10px]"><Copy className="h-3 w-3"/>{copied?"Copied":"Copy code"}</button></div><CodeSample lines={headings}/></div>
              <div className="overflow-hidden rounded-md border border-[#E0EAF8] bg-[#F7FAFF]"><div className="bg-[#E4EEFA] px-3 py-2 text-xs font-semibold">Preview</div><div className="space-y-1 p-3"><p className="text-lg font-extrabold">This is a main heading</p><p className="text-sm font-bold">This is a subheading</p><p className="text-xs font-semibold">This is a smaller heading</p></div></div>
            </div>:homework?<div className="mt-3 grid gap-3 sm:grid-cols-2"><div className="min-w-0 rounded-md border border-[#DCE6F3] p-3"><h3 className="text-xs font-bold">Worksheet / class material</h3>{fileUrl&&file?.type.startsWith("image/")?<img src={fileUrl} alt="Locally selected worksheet" className="mt-2 max-h-64 w-full object-contain"/>:fileUrl&&file&&(file.type==="application/pdf"||file.name.toLowerCase().endsWith(".pdf"))?<a href={fileUrl} target="_blank" rel="noreferrer" className="mt-2 block break-all text-xs text-[#1677FF]">Open local PDF: {file.name}</a>:<p className="mt-2 max-h-52 overflow-auto whitespace-pre-wrap break-words text-xs">{homework.notes||homework.source}</p>}</div><div className="rounded-md bg-[#EDF4FC] p-3"><h3 className="text-xs font-bold">Guided solution</h3><ol className="mt-2 list-decimal space-y-2 pl-4 text-xs leading-5"><li>Read the question and identify what it asks.</li><li>List relevant information and choose an approach.</li><li>Try the first step and explain your reasoning.</li><li>Review your work before continuing.</li></ol><p className="mt-2 text-[11px] text-[#60748C]">Sample steps only; no worksheet analysis has run.</p></div></div>:examples?.length?<div className="mt-3 space-y-2">{examples.map((block,i)=><ExampleBlock key={i} block={block}/>)}</div>:<div className="mt-3 rounded-md bg-[#EDF4FC] p-4"><h3 className="text-sm font-bold">Guided example</h3><p className="mt-2 text-xs leading-5">Identify the main idea, work through an example, explain your reasoning, and check your understanding. A lesson-specific explanation will be supplied by the instructor after launch.</p></div>}
            <div className="mt-3 flex gap-2 rounded-md border border-[#E8E5F8] bg-[#F2F1FC] p-3"><Lightbulb className="h-5 w-5 shrink-0 text-[#E7A91A]"/><div><p className="text-xs font-bold">Key Takeaway</p><p className="mt-1 text-xs leading-5 text-[#52658A]">{htmlExample?"Use headings to organize your content. <h1> is usually for the main title, and <h2> to <h6> are for sections and subsections.":"Explain the concept in your own words and test it with an example before moving on."}</p></div></div>
          </>}
          {tab==="Notes"&&<><h2 className="text-lg font-bold">Lesson notes</h2><textarea aria-label="Lesson notes" rows={6} value={notes} onChange={e=>{setNotes(e.target.value);setSaved(false);}} className="mt-3 w-full rounded-md border border-[#DCE6F3] p-3 text-sm"/><button type="button" className={primary+" mt-2"} onClick={saveNote}>{saved?"Kept in preview":"Save note"}</button><p className="mt-2 text-xs text-[#60748C]">Notes are kept on this page only; no account record is created.</p></>}
          {tab==="Quiz"&&<><h2 className="text-lg font-bold">Your turn</h2><p className="mt-2 text-sm">{practice}</p><textarea aria-label="Practice answer" rows={5} value={answer} onChange={e=>{setAnswer(e.target.value);setFeedback("");}} placeholder="Type your answer..." className="mt-3 w-full rounded-md border border-[#DCE6F3] p-3 text-sm"/><button type="button" className={primary+" mt-2"} onClick={checkAnswer}>Check answer</button></>}
          {tab==="Assignments"&&<><h2 className="text-lg font-bold">After-class assignment</h2><p className="mt-3 text-sm leading-6">{assignment}</p><p className="mt-3 text-xs text-[#60748C]">Sample practice task. No assignment is submitted or graded in preview.</p></>}
          {feedback&&<p role="status" className="mt-2 rounded-md bg-[#EDF4FC] p-2 text-xs text-[#315275]">{feedback}</p>}
        </div>
        <div className="mt-2 grid gap-2 sm:grid-cols-3">
          <div className="flex flex-col rounded-md border border-[#E0E8F4] bg-[#FAFCFF] p-3"><h3 className="flex items-center gap-1 text-xs font-bold"><PencilLine className="h-4 w-4"/>Your turn</h3><p className="my-2 flex-1 text-xs leading-5 text-[#435C80]">{practice}</p><button type="button" className={primary} onClick={()=>{setTab("Quiz");if(answer.trim())checkAnswer();}}>Check answer</button></div>
          <div className="flex flex-col rounded-md border border-[#E0E8F4] bg-[#FAFCFF] p-3"><h3 className="flex items-center gap-1 text-xs font-bold"><FileText className="h-4 w-4"/>Lesson notes</h3><p className="my-2 flex-1 text-xs leading-5 text-[#435C80]">{summary}</p><button type="button" className={secondary+" self-end"} onClick={()=>{saveNote();setTab("Notes");}}>{saved?"Kept locally":"Save note"}</button></div>
          <div className="flex flex-col rounded-md border border-[#E0E8F4] bg-[#FAFCFF] p-3"><h3 className="flex items-center gap-1 text-xs font-bold"><ClipboardList className="h-4 w-4"/>After-class assignment</h3><p className="my-2 flex-1 text-xs leading-5 text-[#435C80]">{assignment}</p><button type="button" onClick={()=>setTab("Assignments")} className="flex items-center gap-1 text-left text-xs font-semibold text-[#1677FF]">View assignment <ArrowRight className="h-4 w-4"/></button></div>
        </div>
      </section>
    </div>
    <div className="mt-3 grid gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
      <section className={panel+" p-3"} aria-label="Course syllabus">
        <div className="flex flex-wrap items-center justify-between gap-2"><h2 className="text-base font-extrabold">{subject}</h2><span className="text-[10px] text-[#61748E]">0 of {lessonCount} complete · 0%</span></div><div className="my-2 h-1.5 rounded-full bg-[#E4ECF8]"/>
        <div className="max-h-72 overflow-auto">{sections.map((section,i)=><div key={i} className="border-t border-[#E8EEF8]"><button type="button" onClick={()=>setOpenUnits(s=>({...s,[i]:!s[i]}))} aria-expanded={!!openUnits[i]} className="flex w-full items-center gap-2 py-2 text-left text-xs font-bold"><ChevronDown className={`h-4 w-4 shrink-0 transition ${openUnits[i]?"":"-rotate-90"}`}/><span className="flex-1">{i+1}. {section.title}</span><span className="text-[10px] font-normal text-[#61748E]">0/{section.lessons.length}</span></button>{openUnits[i]&&section.lessons.map((item,j)=><div key={j} className={`flex items-center gap-2 rounded-md p-2 text-xs ${item.current?"bg-[#E3EFFF] font-semibold text-[#1677FF]":"text-[#61748E]"}`}>{item.current?<PlayCircle className="h-4 w-4 shrink-0"/>:item.locked?<LockKeyhole className="h-3.5 w-3.5 shrink-0"/>:<BookOpen className="h-3.5 w-3.5 shrink-0"/>}{item.href&&!item.current&&!item.locked?<Link href={item.href} className="flex-1 hover:text-[#1677FF]">{i+1}.{j+1} {item.title}</Link>:<span className="flex-1">{i+1}.{j+1} {item.title}</span>}{item.minutes&&<span className="text-[10px]">{item.minutes} min</span>}</div>)}</div>)}</div>
      </section>
      <section className={panel+" p-4"}><div className={htmlExample?"grid gap-3 md:grid-cols-[1.4fr_0.85fr]":""}><div><h2 className="text-lg font-extrabold">{htmlExample?"1.1 What is HTML?":lesson}</h2><p className="mt-2 text-xs leading-5 text-[#435C80]">{htmlExample?"HTML (HyperText Markup Language) is the standard language used to create the structure of web pages. It tells the browser what content to display, such as headings, paragraphs, images, and links.":explanation}</p><h3 className="mt-3 text-xs font-bold">In this lesson you'll learn:</h3><ul className="mt-2 space-y-1.5">{(htmlExample?["What HTML is and how it works","Why HTML is important","How a browser reads HTML code","A simple example of a webpage"]:["Identify the main idea","Work through an example","Practice explaining your reasoning","Check your understanding"]).map(item=><li key={item} className="flex gap-2 text-xs text-[#435C80]"><CheckCircle2 className="h-4 w-4 shrink-0 text-[#1677FF]"/>{item}</li>)}</ul></div>{htmlExample&&<CodeSample dark lines={htmlPage.split("\n")}/>}</div></section>
    </div>
  </div>;
}
