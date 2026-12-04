"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft, ArrowRight, BookOpen, Camera, CheckCircle2, ChevronRight,
  ClipboardList, FileText, GraduationCap, Layers3, ScanLine, Search,
  Smartphone, UploadCloud, X, Calculator, Atom, Landmark, Globe2,
  Scale, Coins, Code2, Languages, Palette, HeartPulse, NotebookPen,
} from "lucide-react";
import {
  SCHOOL_SUBJECTS, SCHOOL_SUBJECT_LIBRARY, unitsForPreview,
  type SchoolSubject,
} from "@/lib/schoolPreviewCurriculum";
import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, DragEvent, ClipboardEvent } from "react";

const GOALS = [
  "Tonight's Homework",
  "Quiz / Test Prep",
  "Class Notes",
  "Project / Essay Rubric",
] as const;
type Goal = (typeof GOALS)[number];
type InputMode = "scan" | "upload" | "topic";
type SelectedLesson = { unit: string; topic: string } | null;
type PlanPreview = {
  subject: SchoolSubject;
  goal: Goal;
  source: string;
  topic: string;
};
const steps = [
  "1. Quick Refresher",
  "2. Guided Practice",
  "3. Mistake Check",
  "4. Mastery Check",
] as const;

const SUBJECT_ICONS = {
  Math: Calculator, English: BookOpen, Science: Atom, History: Landmark,
  Geography: Globe2, "Civics & Government": Scale, Economics: Coins,
  "Computer Science": Code2, "World Languages": Languages,
  "Arts & Music": Palette, "Health & Physical Education": HeartPulse,
  "Reading & Study Skills": NotebookPen,
} as const;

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

export default function SchoolHelpPreview() {
  const [goal, setGoal] = useState<Goal>("Tonight's Homework");
  const [mode, setMode] = useState<InputMode>("upload");
  const [subject, setSubject] = useState<SchoolSubject>("Math");
  const [typedTopic, setTypedTopic] = useState("");
  const [notes, setNotes] = useState("");
  const [pickedFile, setPickedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [fileError, setFileError] = useState("");
  const [showQr, setShowQr] = useState(false);
  const [selectedLesson, setSelectedLesson] = useState<SelectedLesson>(null);
  const [plan, setPlan] = useState<PlanPreview | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const availableUnits = unitsForPreview(subject);

  function acceptFile(file: File | null) {
    if (!file) return;
    const typeOK = file.type === "application/pdf" ||
      file.type.startsWith("image/") && ["image/png", "image/jpeg", "image/webp"].includes(file.type) ||
      /\.(pdf|png|jpe?g|webp)$/i.test(file.name);
    if (!typeOK) {
      setFileError("Preview supports PDF, PNG, JPG, or WEBP only.");
      return;
    }
    if (file.size > 20 * 1024 * 1024) {
      setFileError("Choose a file under 20 MB for this preview.");
      return;
    }
    setPickedFile(file);
    setFileError("");
    setMode("upload");
    setPlan(null);
  }

  function onFileChange(event: ChangeEvent<HTMLInputElement>) {
    acceptFile(event.target.files?.[0] ?? null);
  }

  function onDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setIsDragging(false);
    acceptFile(event.dataTransfer.files?.[0] ?? null);
  }

  function onPaste(event: ClipboardEvent<HTMLTextAreaElement>) {
    const clipboardFile = Array.from(event.clipboardData.files).find((f) => f.type.startsWith("image/"));
    if (clipboardFile) {
      event.preventDefault();
      acceptFile(clipboardFile);
    }
  }

  function switchSubject(next: SchoolSubject) {
    setSubject(next);
    setSelectedLesson(null);
    setPlan(null);
  }

  function previewPlan() {
    const topic = mode === "topic"
      ? typedTopic.trim() || selectedLesson?.topic || "Choose a topic to get started"
      : mode === "upload"
        ? typedTopic.trim() || selectedLesson?.topic || (pickedFile?.name ?? "") || (notes.trim() ? "Pasted class material" : "") || "Add a file, notes, or a curriculum topic"
        : selectedLesson?.topic || typedTopic.trim() || "Paper worksheet (scan coming soon)";
    const source = mode === "scan"
      ? "Phone photo — not connected yet"
      : mode === "upload"
        ? pickedFile ? `Selected file: ${pickedFile.name}` : notes.trim() ? "Pasted notes (browser preview)" : "No file selected"
        : "Typed topic / curriculum";
    setPlan({ subject, goal, source, topic });
  }

  return (
    <main id="main-content" className="min-h-screen bg-[#F5F8FD] font-sans text-[#0B1739]">
      <header className="border-b border-[#DFE8F5] bg-white">
        <div className="mx-auto flex min-h-[72px] max-w-[1280px] flex-wrap items-center justify-between gap-4 px-5 py-3 sm:px-8 lg:px-12">
          <Link href="/" className="flex items-center gap-3" aria-label="GAHN AI homepage">
            <Image src="/logo/favicon.png" alt="" width={40} height={40} className="rounded-full" unoptimized />
            <span className="text-lg font-bold tracking-tight">GAHN AI</span>
          </Link>
          <div className="flex items-center gap-4">
            <span className="hidden rounded-full bg-[#ECF5FF] px-3 py-1.5 text-xs font-bold text-[#145EBD] sm:inline-flex">
              Live Preview · No AI session
            </span>
            <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-[#344563] hover:text-[#1677FF]">
              <ArrowLeft className="h-4 w-4" /> Back Home
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1280px] px-5 pb-20 pt-9 sm:px-8 lg:px-12">
        <div className="mb-7 max-w-3xl">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.17em] text-[#1677FF]">
            <GraduationCap className="h-4 w-4" /> School Help
            <span className="rounded-full bg-[#E4F0FF] px-2.5 py-1 text-[11px] tracking-normal text-[#165DB9]">Live Preview</span>
          </div>
          <h1 className="mt-4 text-3xl font-bold tracking-[-0.04em] sm:text-4xl">
            School subjects, made easier to understand.
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-[#465774]">
            Choose a subject and explore its lessons, or bring a paper worksheet or Chromebook assignment.
            Preview how future guided learning will work.
          </p>
          <p className="mt-3 text-sm font-medium text-[#5F7090]">
            Frontend preview only: selections stay in this browser session. No uploads,
            lesson generation, AI responses, or mastery results are active.
          </p>
        </div>

        <section aria-labelledby="class-sync-heading" className="overflow-hidden rounded-[24px] border border-[#DCE7F6] bg-white shadow-[0_12px_35px_rgba(11,23,57,0.04)]">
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
                <span className="mt-2 block text-xs leading-5 text-[#697A95]">You can also pick a lesson from the curriculum map below.</span>
              </label>
            )}

            <div className="flex flex-wrap items-center gap-4 border-t border-[#E5EDF7] pt-5">
              <button type="button" onClick={previewPlan}
                className="inline-flex items-center gap-2 rounded-xl bg-[#1677FF] px-6 py-3.5 text-sm font-bold text-white shadow-[0_8px_20px_rgba(22,119,255,0.18)] hover:bg-[#105ED0]">
                Preview Lesson Plan <ArrowRight className="h-4 w-4" />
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
              </div>
            )}
          </div>
        </section>

        <section id="school-subjects" aria-labelledby="curriculum-heading" className="mt-8 scroll-mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.12fr)_minmax(320px,0.88fr)]">
          <div className="min-w-0 rounded-[24px] border border-[#DCE7F6] bg-white p-5 shadow-[0_10px_30px_rgba(11,23,57,0.04)] sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-[#1677FF]"><BookOpen className="h-4 w-4" /> Explore school subjects</p>
                <h2 id="curriculum-heading" className="mt-2 text-2xl font-bold tracking-tight">Select a subject, then choose a lesson</h2>
              </div>
              <span className="rounded-full bg-[#F0F6FF] px-3 py-1.5 text-xs font-semibold text-[#466688]">No upload needed</span>
            </div>
            <p className="mt-3 text-sm leading-6 text-[#5D708C]">Browse topics like a course library—no assignment needed.</p>
            <div role="group" aria-label="Choose a school subject" className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {SCHOOL_SUBJECTS.map((item) => {
                const Icon = SUBJECT_ICONS[item];
                return (
                  <button key={item} aria-pressed={subject === item} type="button"
                    onClick={() => switchSubject(item)}
                    className={`min-h-[112px] rounded-xl border p-3.5 text-left transition hover:-translate-y-0.5 ${subject === item
                      ? "border-[#1677FF] bg-[#EAF3FF] shadow-[0_10px_22px_rgba(22,119,255,0.1)]"
                      : "border-[#D9E5F4] bg-[#FBFDFF] hover:border-[#9FC1F2] hover:bg-[#F3F7FF]"}`}>
                    <span className="mb-2 grid h-8 w-8 place-items-center rounded-lg bg-white text-[#1677FF]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="block text-sm font-bold leading-5 text-[#0B1739]">{item}</span>
                    <span className="mt-1 block text-[11px] leading-4 text-[#647792]">{SCHOOL_SUBJECT_LIBRARY[item].summary}</span>
                  </button>
                );
              })}
            </div>
            <h3 className="mt-7 text-base font-bold text-[#223855]">{subject} lessons</h3>
            <div className="mt-5 space-y-3">
              {availableUnits.map((unit, index) => (
                <details key={`${subject}-${grade}-${unit.title}`} className="group rounded-xl border border-[#DDE8F5] bg-[#FBFCFE]" open={index === 0 ? true : undefined}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-4 text-sm font-bold text-[#263B5C]">
                    <span className="flex items-center gap-2"><Layers3 className="h-4 w-4 text-[#1677FF]" /> {unit.title}</span>
                    <span className="text-xs font-medium text-[#6D7F99]">{unit.topics.length} topics <ChevronRight className="ml-1 inline h-4 w-4 transition-transform group-open:rotate-90" /></span>
                  </summary>
                  <div className="space-y-2 border-t border-[#E5EDF7] px-3 pb-3 pt-3">
                    {unit.topics.map((topic) => (
                      <button key={topic} type="button"
                        onClick={() => { setSelectedLesson({ unit: unit.title, topic }); setPlan(null); }}
                        aria-pressed={selectedLesson?.topic === topic && selectedLesson?.unit === unit.title}
                        className={`flex w-full flex-wrap items-center justify-between gap-3 rounded-lg border px-3 py-3 text-left transition ${selectedLesson?.topic === topic && selectedLesson?.unit === unit.title
                          ? "border-[#A8CAFF] bg-[#EDF5FF]" : "border-transparent bg-white hover:border-[#D0DFF4] hover:bg-[#F5F9FF]"}`}>
                        <span className="flex min-w-0 items-center gap-2 text-sm font-semibold text-[#243D5D]">
                          <ChevronRight className="h-4 w-4 shrink-0 text-[#1677FF]" /> {topic}
                        </span>
                        <span className="flex items-center gap-1.5 rounded-full bg-[#EEF2F7] px-2.5 py-1 text-[11px] font-semibold text-[#617089]">
                          <span className="inline-block h-2.5 w-2.5 rounded-full border-2 border-[#91A4C1]" aria-hidden="true" /> 0% Mastered
                        </span>
                      </button>
                    ))}
                  </div>
                </details>
              ))}
            </div>
            <p className="mt-4 text-xs leading-5 text-[#6F8098]">Example units vary by middle/high school grade band. These do not replace your teacher's own curriculum or show real mastery.</p>
          </div>

          <div className="min-w-0 self-start rounded-[24px] border border-[#DCE7F6] bg-white p-5 shadow-[0_10px_30px_rgba(11,23,57,0.04)] sm:p-7 lg:sticky lg:top-6">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-[#1677FF]">
              <ClipboardList className="h-4 w-4" /> Lesson Preview Placeholder
            </div>
            {selectedLesson ? (
              <>
                <h2 className="mt-3 text-2xl font-bold tracking-tight">{selectedLesson.topic}</h2>
                <dl className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-[#F4F8FE] p-4 text-sm">
                  <div><dt className="text-xs text-[#6E7E95]">Grade</dt><dd className="font-bold">{grade}</dd></div>
                  <div><dt className="text-xs text-[#6E7E95]">Subject</dt><dd className="font-bold">{subject}</dd></div>
                  <div className="col-span-2"><dt className="text-xs text-[#6E7E95]">Unit</dt><dd className="font-bold">{selectedLesson.unit}</dd></div>
                  <div className="col-span-2"><dt className="text-xs text-[#6E7E95]">Topic</dt><dd className="font-bold">{selectedLesson.topic}</dd></div>
                </dl>
                <h3 className="mt-6 text-sm font-bold">Your future 4-step lesson</h3>
                <div aria-label="Future lesson steps" className="mt-3 grid grid-cols-2 gap-2">
                  {steps.map((step, index) => (
                    <div key={step} className="flex min-h-16 items-center gap-2 rounded-lg border border-[#D7E6F8] bg-[#F6F9FE] p-3">
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-[#98BAEE] bg-white text-xs font-bold text-[#125DBF]">{index + 1}</span>
                      <span className="text-xs font-semibold leading-4 text-[#294A75]">{step.slice(3)}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 min-h-[160px] rounded-xl border-2 border-dashed border-[#C7D8F0] bg-[linear-gradient(135deg,#F1F7FF,#FFFFFF)] p-5">
                  <div className="flex items-center gap-2 text-[#1666D1]">
                    <Layers3 className="h-5 w-5" /><span className="text-sm font-bold">Magic Canvas</span>
                  </div>
                  <p className="mt-4 text-sm leading-6 text-[#4B607C]">
                    Interactive Magic Canvas lesson for <strong>{selectedLesson.topic}</strong> will load here.
                    Join early access to unlock live sessions when they launch.
                  </p>
                  <span className="mt-4 inline-flex rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#506B94]">Not connected yet</span>
                </div>
                <Link href="/signup" className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#0B1739] px-4 py-3 text-sm font-bold text-white hover:bg-[#182A51]">
                  Join early access <ArrowRight className="h-4 w-4" />
                </Link>
              </>
            ) : (
              <div className="mt-5 rounded-xl border border-dashed border-[#C8D8EE] bg-[#F7FAFF] p-6 text-center">
                <BookOpen className="mx-auto h-9 w-9 text-[#1677FF]" aria-hidden="true" />
                <h2 className="mt-3 text-lg font-bold">Select a lesson on the left</h2>
                <p className="mt-2 text-sm leading-6 text-[#5A708B]">You'll see its grade, subject, unit, four-step learning roadmap, and a Magic Canvas placeholder here.</p>
              </div>
            )}
            <div className="mt-5 flex items-start gap-2 rounded-lg border border-[#DBE7F5] bg-[#FAFCFF] p-3 text-xs leading-5 text-[#697B94]">
              <FileText className="mt-0.5 h-4 w-4 shrink-0" />
              Mastery is shown as 0% because no lessons have been completed. No grade, answer, or uploaded file is saved in this preview.
            </div>
          </div>
        </section>
      </div>
      {showQr && <QrPreviewModal onClose={() => setShowQr(false)} />}
    </main>
  );
}
