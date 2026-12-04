"use client";

import Link from "next/link";
import ReferenceLessonWorkspace from "@/components/lessons/ReferenceLessonWorkspace";
import { ArrowRight, Camera, CheckCircle2, FileText, ScanLine, Search, Smartphone, UploadCloud, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, DragEvent, ClipboardEvent } from "react";
import { SCHOOL_SUBJECTS, type SchoolSubject } from "@/lib/schoolPreviewCurriculum";
import { SchoolHeader, SchoolCrumbs, SchoolShell } from "@/components/school/SchoolNavigation";

const GOALS = [
  "Tonight's Homework", "Quiz / Test Prep", "Class Notes", "Project / Essay Rubric",
] as const;
type Goal = (typeof GOALS)[number];
type InputMode = "scan" | "upload" | "topic";
type PlanPreview = { subject: SchoolSubject; goal: Goal; source: string; topic: string };

function mockQrSquare(row: number, col: number) {
  // A decorative QR-style grid only. It does not encode an upload URL.
  const markers = [[1, 1], [1, 13], [13, 1]];
  for (const [top, left] of markers) {
    if (row >= top && row < top + 5 && col >= left && col < left + 5) {
      const r = row - top, c = col - left;
      return r === 0 || c === 0 || r === 4 || c === 4 || (r === 2 && c === 2);
    }
  }
  return ((row * 19 + col * 7 + row * col) % 9) < 4;
}

function MockQrCode() {
  const cells = Array.from({ length: 19 * 19 }, (_, index) => ({
    row: Math.floor(index / 19),
    col: index % 19,
  }));
  return (
    <div className="mx-auto grid w-[208px] grid-cols-[repeat(19,minmax(0,1fr))] gap-0.5 rounded-2xl border border-[#D9E5F8] bg-white p-4 shadow-sm"
      aria-label="Decorative QR-code preview, not scannable" role="img">
      {cells.map(({ row, col }) => (
        <span aria-hidden="true" key={`${row}-${col}`}
          className={`aspect-square rounded-[1px] ${mockQrSquare(row, col) ? "bg-[#0B1739]" : "bg-white"}`} />
      ))}
    </div>
  );
}

function QrPreviewModal({ onClose }: { onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    closeRef.current?.focus();
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#07142A]/70 p-4"
      onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section role="dialog" aria-modal="true" aria-labelledby="qr-modal-title"
        className="w-full max-w-md rounded-[26px] border border-[#DCE8FA] bg-white p-6 text-center shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-3 text-left">
          <div className="flex items-center gap-2 text-[#1677FF]">
            <Smartphone className="h-5 w-5" aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-[0.16em]">Phone-to-Canvas Preview</span>
          </div>
          <button type="button" ref={closeRef} onClick={onClose}
            className="rounded-lg p-2 text-[#50617E] hover:bg-[#EFF5FD]" aria-label="Close QR preview">
            <X className="h-5 w-5" />
          </button>
        </div>
        <h2 id="qr-modal-title" className="mt-5 text-2xl font-bold tracking-tight text-[#0B1739]">
          Scan Paper Worksheet
        </h2>
        <p className="mx-auto mb-6 mt-3 max-w-sm text-sm leading-6 text-[#4A5970]">
          Scan with your phone camera to snap a photo of your paper worksheet or notes
          (Feature preview—launching soon).
        </p>
        <MockQrCode />
        <p className="mt-4 text-xs font-semibold text-[#6C7B90]">
          Mock QR code only — it does not open a camera or upload anything.
        </p>
        <div className="mt-6 rounded-xl bg-[#F1F7FF] p-4 text-left text-sm leading-6 text-[#344C73]">
          Planned flow: scan on your phone, photograph the paper, then see it on
          your computer's Magic Canvas. No app download would be needed.
        </div>
        <button type="button" onClick={onClose}
          className="mt-6 w-full rounded-xl bg-[#1677FF] px-5 py-3 font-semibold text-white hover:bg-[#105ED0]">
          Back to School Help
        </button>
      </section>
    </div>
  );
}

function formatBytes(size: number) {
  return size >= 1024 * 1024
    ? `${(size / (1024 * 1024)).toFixed(1)} MB`
    : `${Math.max(1, Math.round(size / 1024))} KB`;
}


export default function SchoolHomeworkPreview() {
  const [goal, setGoal] = useState<Goal>("Tonight's Homework");
  const [mode, setMode] = useState<InputMode>("upload");
  const [subject, setSubject] = useState<SchoolSubject>("Math");
  const [typedTopic, setTypedTopic] = useState("");
  const [notes, setNotes] = useState("");
  const [pickedFile, setPickedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [fileError, setFileError] = useState("");
  const [showQr, setShowQr] = useState(false);
  const [plan, setPlan] = useState<PlanPreview | null>(null);
  const [workspaceOpen, setWorkspaceOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function acceptFile(file: File | null) {
    if (!file) return;
    const accepted = file.type === "application/pdf" ||
      ["image/png", "image/jpeg", "image/webp"].includes(file.type) ||
      /\.(pdf|png|jpe?g|webp)$/i.test(file.name);
    if (!accepted) { setFileError("Preview supports PDF, PNG, JPG, or WEBP only."); return; }
    if (file.size > 20 * 1024 * 1024) { setFileError("Choose a file under 20 MB for this preview."); return; }
    setPickedFile(file);
    setFileError("");
    setMode("upload");
    setPlan(null);
  }
  function onFileChange(event: ChangeEvent<HTMLInputElement>) {
    acceptFile(event.target.files?.[0] ?? null);
  }
  function onDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault(); setIsDragging(false);
    acceptFile(event.dataTransfer.files?.[0] ?? null);
  }
  function onPaste(event: ClipboardEvent<HTMLTextAreaElement>) {
    const image = Array.from(event.clipboardData.files).find(file => file.type.startsWith("image/"));
    if (image) { event.preventDefault(); acceptFile(image); }
  }
  function previewPlan() {
    const topic = typedTopic.trim() || (pickedFile?.name ?? "") || (notes.trim() ? "Pasted class material" : "") || "Add a topic or class material";
    const source = mode === "scan" ? "Phone scanner — launching soon" :
      mode === "upload" ? (pickedFile ? `Selected file: ${pickedFile.name}` : notes.trim() ? "Pasted notes (local only)" : "No file selected") :
      "Typed topic";
    setPlan({ subject, goal, topic, source });
  }
  if (workspaceOpen && plan) return <main id="main-content" className="min-h-screen bg-[#F4F7FB] px-3 py-4 sm:px-5"><div className="mx-auto max-w-[1600px]"><ReferenceLessonWorkspace world="School Help" subject={plan.subject} unit="Uploaded Homework" lesson={plan.topic} backHref="/school-help/homework" sections={[{title:"Homework breakdown",lessons:[{title:"Read the assignment",current:true},{title:"Work through a question"},{title:"Review your reasoning"}]}]} lessonCount={3} homework={{file:mode==="upload"?pickedFile:null,notes:mode==="upload"?notes:mode==="topic"?typedTopic:"",source:plan.source}} onEnd={()=>setWorkspaceOpen(false)} notice="Sample homework checklist — no automatic question extraction or AI analysis."/></div></main>;
  return (
    <SchoolShell>
      <SchoolHeader backHref="/school-help" backLabel="School subjects"/>
      <div className="mx-auto max-w-[1120px] px-5 pb-20 pt-9 sm:px-8 sm:pt-12">
        <SchoolCrumbs items={[{ title: "Upload Homework" }]}/>
        <div className="mt-6 max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#1677FF]">Homework · Frontend preview</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-[-0.04em] sm:text-[40px]">Upload Homework</h1>
          <p className="mt-3 text-sm leading-7 text-[#4F6481]">
            Have a worksheet or assignment from your teacher? Preview how you'll bring it into GAHN.
            File selection and QR scanning do not upload or process anything yet.
          </p>
          <label className="mt-5 block max-w-[320px] text-sm font-semibold text-[#0B1739]">
            School subject
            <select value={subject} onChange={event => { setSubject(event.target.value as SchoolSubject); setPlan(null); }}
              className="mt-2 w-full rounded-xl border border-[#D5E3F5] bg-white px-4 py-3 text-sm outline-none focus:border-[#1677FF]">
              {SCHOOL_SUBJECTS.map(item => <option key={item} value={item}>{item}</option>)}
            </select>
          </label>
        </div>

        <section aria-labelledby="class-sync-heading" className="mt-6 overflow-hidden rounded-[24px] border border-[#DCE7F6] bg-white shadow-[0_12px_35px_rgba(11,23,57,0.04)]">
          <div className="border-b border-[#E5EDF7] bg-[linear-gradient(105deg,#F1F7FF,#FFFFFF)] px-5 py-6 sm:px-7">
            <div className="flex items-center gap-2">
              <ScanLine className="h-5 w-5 text-[#1677FF]" aria-hidden="true" />
              <h2 id="class-sync-heading" className="text-xl font-bold tracking-tight">Sync With Today's Class</h2>
            </div>
            <p className="mt-2 text-sm leading-6 text-[#566781]">Choose why you're studying, then preview one of three ways to bring class material into GAHN.</p>
          </div>
          <div className="space-y-6 p-5 sm:p-7">
            <fieldset>
              <legend className="mb-3 text-sm font-bold text-[#0B1739]">What's your goal?</legend>
              <div className="flex flex-wrap gap-2">
                {GOALS.map((item) => (
                  <button type="button" key={item} aria-pressed={goal === item}
                    onClick={() => { setGoal(item); setPlan(null); }}
                    className={`rounded-full border px-4 py-2.5 text-sm font-semibold transition ${goal === item
                      ? "border-[#1677FF] bg-[#1677FF] text-white"
                      : "border-[#D6E3F4] bg-[#F8FAFE] text-[#3D4F69] hover:border-[#9CBDF3]"}`}>
                    {item}
                  </button>
                ))}
              </div>
            </fieldset>

            <div>
              <p className="mb-3 text-sm font-bold">How are you bringing classwork?</p>
              <div className="grid gap-2 md:grid-cols-3">
                {([
                  ["scan", "Scan Paper Worksheet", Camera],
                  ["upload", "Upload / Paste From Chromebook", UploadCloud],
                  ["topic", "Type Today's Topic", Search],
                ] as const).map(([id, title, Icon]) => (
                  <button key={id} type="button" aria-pressed={mode === id}
                    onClick={() => { setMode(id); setPlan(null); if (id === "scan") setShowQr(true); }}
                    className={`flex min-h-[76px] items-center gap-3 rounded-xl border p-4 text-left text-sm font-semibold transition ${mode === id
                      ? "border-[#1677FF] bg-[#EFF6FF] text-[#0A4EA9]"
                      : "border-[#DBE6F3] bg-white text-[#3D4F69] hover:border-[#9CBDF3]"}`}>
                    <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                    {title}
                  </button>
                ))}
              </div>
            </div>

            {mode === "scan" && (
              <div className="rounded-xl border border-dashed border-[#C7D9F2] bg-[#F8FBFF] p-5">
                <p className="text-sm font-bold">Paper worksheet scanner preview</p>
                <p className="mt-2 text-sm leading-6 text-[#566781]">Phone camera transfer is planned, not connected. Open the modal to see the intended QR workflow.</p>
                <button type="button" onClick={() => setShowQr(true)}
                  className="mt-4 inline-flex items-center gap-2 rounded-lg border border-[#BCD4F5] bg-white px-4 py-2.5 text-sm font-bold text-[#155DC0]">
                  <Smartphone className="h-4 w-4" /> View mock QR code
                </button>
              </div>
            )}

            {mode === "upload" && (
              <div className="grid gap-4 lg:grid-cols-2">
                <div onDragOver={(event) => { event.preventDefault(); setIsDragging(true); }}
                  onDragLeave={() => setIsDragging(false)} onDrop={onDrop}
                  className={`rounded-xl border-2 border-dashed p-5 text-center transition ${isDragging
                    ? "border-[#1677FF] bg-[#EEF5FF]" : "border-[#CEDDF2] bg-[#FAFCFF]"}`}>
                  <UploadCloud className="mx-auto h-8 w-8 text-[#1677FF]" aria-hidden="true" />
                  <p className="mt-3 text-sm font-bold">Drop a worksheet or screenshot here</p>
                  <p className="mt-1 text-xs leading-5 text-[#697A95]">PDF, PNG, JPG, WEBP · up to 20 MB · browser preview only</p>
                  <input ref={fileInputRef} type="file" accept=".pdf,.png,.jpg,.jpeg,.webp,application/pdf,image/png,image/jpeg,image/webp"
                    className="sr-only" onChange={onFileChange} aria-label="Choose a classwork file" />
                  <button type="button" onClick={() => fileInputRef.current?.click()}
                    className="mt-4 rounded-lg bg-[#1677FF] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#0D60DE]">
                    Choose File
                  </button>
                  {pickedFile && (
                    <div className="mt-4 flex items-center justify-between gap-2 rounded-lg border border-[#D7E5F6] bg-white p-3 text-left text-xs">
                      <span className="min-w-0 truncate font-semibold"><FileText className="mr-1 inline h-4 w-4" />{pickedFile.name} ({formatBytes(pickedFile.size)})</span>
                      <button type="button" aria-label="Remove selected file" onClick={() => { setPickedFile(null); if (fileInputRef.current) fileInputRef.current.value = ""; setPlan(null); }}
                        className="rounded p-1 hover:bg-[#EFF4FA]"><X className="h-4 w-4" /></button>
                    </div>
                  )}
                  {fileError && <p role="alert" className="mt-3 text-xs font-medium text-red-700">{fileError}</p>}
                </div>
                <label className="flex flex-col rounded-xl border border-[#DBE6F3] bg-white p-4">
                  <span className="text-sm font-bold">Paste class notes or an essay rubric</span>
                  <span className="mt-1 text-xs leading-5 text-[#697A95]">Paste copied Google Docs text, class instructions, or a screenshot (Ctrl+V). Nothing is uploaded.</span>
                  <textarea rows={6} value={notes} onChange={(event) => { setNotes(event.target.value.slice(0,6000)); setPlan(null); }}
                    onPaste={onPaste} maxLength={6000}
                    placeholder="Paste your teacher's notes, reading passage, or rubric here..."
                    className="mt-3 w-full flex-1 resize-y rounded-lg border border-[#D5E2F1] p-3 text-sm outline-none focus:border-[#1677FF]" />
                </label>
              </div>
            )}

            {mode === "topic" && (
              <label className="block rounded-xl border border-[#DBE6F3] bg-[#FAFCFF] p-5">
                <span className="text-sm font-bold">What did your class cover today?</span>
                <span className="mt-2 flex items-center gap-2 rounded-xl border border-[#CDDBED] bg-white px-4">
                  <Search className="h-5 w-5 shrink-0 text-[#1677FF]" aria-hidden="true" />
                  <input type="text" value={typedTopic} maxLength={160}
                    onChange={(event) => { setTypedTopic(event.target.value); setPlan(null); }}
                    placeholder="e.g., Long division, Mitosis, Civil War causes, Thesis statements..."
                    className="min-w-0 flex-1 py-3.5 text-sm outline-none" />
                </span>
                <span className="mt-2 block text-xs leading-5 text-[#697A95]">Use this field if you do not have a worksheet or notes.</span>
              </label>
            )}

            <div className="flex flex-wrap items-center gap-4 border-t border-[#E5EDF7] pt-5">
              <button type="button" onClick={previewPlan}
                className="inline-flex items-center gap-2 rounded-xl bg-[#1677FF] px-6 py-3.5 text-sm font-bold text-white shadow-[0_8px_20px_rgba(22,119,255,0.18)] hover:bg-[#105ED0]">
                Preview Homework Plan <ArrowRight className="h-4 w-4" />
              </button>
              <span className="text-xs leading-5 text-[#657792]">No chatbot or AI lesson is started.</span>
            </div>

            {plan && (
              <div role="status" aria-live="polite" className="rounded-xl border border-[#B9D6FF] bg-[#F1F7FF] p-5">
                <div className="flex items-center gap-2 text-[#155AB4]">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                  <h3 className="font-bold">Workspace Preview</h3>
                </div>
                <p className="mt-2 text-sm leading-6 text-[#465D7E]">Here is how your selected class material would be organized before an interactive lesson begins.</p>
                <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                  <div><dt className="text-xs text-[#617492]">Subject</dt><dd className="font-bold">{plan.subject}</dd></div>
                  <div><dt className="text-xs text-[#617492]">Goal</dt><dd className="font-bold">{plan.goal}</dd></div>
                  <div><dt className="text-xs text-[#617492]">Topic</dt><dd className="break-words font-bold">{plan.topic}</dd></div>
                  <div><dt className="text-xs text-[#617492]">Source</dt><dd className="break-all font-bold">{plan.source}</dd></div>
                </dl>
                <p className="mt-4 text-xs font-medium text-[#557192]">Preview only. This plan has not been saved, generated by AI, or shared.</p>
                <button type="button" disabled={mode==="scan" || (mode==="upload"&&!pickedFile&&!notes.trim()) || (mode==="topic"&&!typedTopic.trim())} onClick={()=>setWorkspaceOpen(true)} className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#0B1739] px-4 py-3 text-sm font-bold text-white disabled:opacity-50">Open Magic Canvas <ArrowRight className="h-4 w-4"/></button>
              </div>
            )}
          </div>
        </section>

        <p className="mt-5 text-center text-xs leading-5 text-[#687B94]">
          This page only previews the future homework workflow. No documents are sent to GAHN or stored.
        </p>
      </div>
      {showQr && <QrPreviewModal onClose={() => setShowQr(false)}/>}
    </SchoolShell>
  );
}
