"use client";

import Image from "next/image";

import { CareerWorldIcon, SchoolWorldIcon } from "@/components/brand/WorldIcons";


import Link from "next/link";
import posthog from "posthog-js";
import { useState } from "react";
import type { ReactNode } from "react";
import { motion } from "framer-motion";
import EarlyAccessVoices from "@/components/EarlyAccessVoices";
import { ArrowRight, Check, ChevronDown, FileText, Menu, NotebookTabs, Target, Upload, X } from "lucide-react";

const shell = "mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12";

const navLinks = [
  { href: "#top", label: "Home" },
  { href: "#explore", label: "Explore" },
  { href: "#faq", label: "FAQ" },
];

const worlds = [
  {
    slug: "school-help",
    title: "School Help",
    status: "Live Preview",
    description:
      "Sync today's classwork, paper worksheets, or study guides and master what your teacher covered before tomorrow.",
    icon: SchoolWorldIcon,
  },
  {
    slug: "career-skills",
    title: "Career Skills",
    status: "Coming Soon",
    description:
      "Guided, hands-on paths for software, AI, finance, and digital careers—unlocking next.",
    icon: CareerWorldIcon,
  },
];

const faqs = [
  {
    q: "What ages is GAHN AI built for?",
    a: "Early-access accounts are for people ages 13 and up, as described in our Terms. Learners below the age of majority need a parent or guardian's permission. The planned learning platform is intended for students and adult learners.",
  },
  {
    q: "What can I learn on GAHN AI?",
    a: "Browse School Help subjects and example lessons in the free preview. Career Skills is coming soon. Live AI instruction is still in development.",
  },
  {
    q: "What is the AI instructor supposed to do?",
    a: "The planned instructor will explain ideas, ask questions, review your reasoning, and offer more practice when needed. The current website shows a workspace preview; live teaching is not connected yet.",
  },
  {
    q: "Can I upload homework?",
    a: "You can select or paste school material in a local-only School Help preview, but uploads, analysis, and AI teaching are not live. Browse example subjects and lesson outlines now.",
  },
  {
    q: "Is my learning data private?",
    a: "Your notes, lesson history, and progress are tied to your account and are not visible to other learners. See the Privacy Policy for more detail.",
  },
];

const footerLinks = [
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Pricing", href: "/pricing" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
];

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function Logo() {
  return (
    <span className="flex items-center gap-3">
      <Image unoptimized width={64} height={64}
        src="/logo/favicon.png"
        alt=""
        className="h-8 w-8 rounded-full object-cover"
      />
      <span>
        <span className="block text-[17px] font-semibold tracking-[-0.4px] text-[#0B1739]">
          GAHN AI
        </span>
        <span className="hidden text-[8px] font-semibold uppercase tracking-[0.19em] text-black sm:block">
          Global AI Human Helper Network
        </span>
      </span>
    </span>
  );
}

function AnnouncementBar() {
  return (
    <a
      href="#explore"
      className="flex min-h-[38px] items-center justify-center bg-[#05070B] px-5 text-center text-[13px] font-medium leading-5 text-white"
    >
      School subjects to explore now. Career Skills coming next.
      <ArrowRight className="ml-2 h-3.5 w-3.5" />
    </a>
  );
}

function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <AnnouncementBar />
      <header className="sticky top-0 z-50 border-b border-[#E8EDF5] bg-white/95 backdrop-blur-xl">
        <div className={cx(shell, "flex h-[64px] items-center justify-between gap-5")}>
          <a href="#top" aria-label="GAHN AI home">
            <Logo />
          </a>

          <nav className="hidden items-center gap-8 text-[14px] font-medium leading-6 text-black lg:flex">
            {navLinks.map((item) => (
              <a key={item.label} href={item.href} className="transition-opacity hover:opacity-60">
                {item.label}
              </a>
            ))}
            <Link href="/pricing" className="transition-opacity hover:opacity-60">
              Pricing
            </Link>
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <Link
              href="/login"
              className="inline-flex h-9 items-center justify-center px-2 text-[14px] font-medium text-black"
            >
              Log In
            </Link>
            <Link
              href="/signup"
              onClick={() => posthog.capture("signup_clicked", { location: "homepage" })}
              className="inline-flex h-9 items-center justify-center rounded-full bg-[#0B1739] px-5 text-[14px] font-medium text-white transition-colors hover:bg-[#132754]"
            >
              Sign Up
            </Link>

          </div>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="grid h-9 w-9 place-items-center rounded-lg border border-[#D8E6FA] text-black lg:hidden"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open && (
          <div className="border-t border-[#D8E6FA] bg-white lg:hidden">
            <div className={cx(shell, "py-5")}>
              <div className="grid gap-1">
                {navLinks.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-3 py-3 text-sm font-medium text-black hover:bg-[#F3F8FF]"
                  >
                    {item.label}
                  </a>
                ))}
                <Link
                  href="/pricing"
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-3 text-sm font-medium text-black hover:bg-[#F3F8FF]"
                >
                  Pricing
                </Link>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[#EEEEF0] pt-4">
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="inline-flex h-11 items-center justify-center rounded-full border border-[#D9D9DE] text-sm font-medium text-black"
                >
                  Log In
                </Link>
                <Link
                  href="/signup"
                  onClick={() => { setOpen(false); posthog.capture("signup_clicked", { location: "homepage" }); }}
                  className="inline-flex h-11 items-center justify-center rounded-full bg-[#0B1739] text-sm font-medium text-white"
                >
                  Sign Up
                </Link>

              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-[13.5px] font-medium leading-5 tracking-[-0.4px] text-[#1F6BFF]">
      {children}
    </p>
  );
}

function HeroProductPreview() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 34, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.75,
        delay: 0.2,
        ease: [0.22, 1, 0.36, 1],
      }}
className="relative mx-auto mt-9 w-full max-w-[760px] overflow-hidden rounded-[24px] border border-[#DCE6F5] bg-white shadow-[0_28px_80px_rgba(15,35,75,0.12)]"    >
      <Image unoptimized width={1200} height={800}
        src="/learning-workspace-demo.png"
        alt="GAHN AI private instructor and Magic Canvas learning workspace"
        className="block h-auto w-full"
      />
    </motion.div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-white pb-12 pt-10 sm:pt-14">
      <div aria-hidden="true" className="sequence-hero-grid absolute inset-x-0 top-24 h-[620px]" />

      <div className={cx(shell, "relative")}>
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-[768px] text-center"
        >
          <Eyebrow>Private AI instruction built around active learning</Eyebrow>

          <h1 className="mx-auto mt-3 text-[44px] font-semibold leading-[1.06] tracking-[-1.3px] text-black sm:text-[56px] sm:leading-[1.08] lg:text-[63px] lg:leading-[72px] lg:tracking-[-1.6px]">
            Learning built for what you want to become.
          </h1>

          <p className="mx-auto mt-5 max-w-[560px] text-[15.75px] font-normal leading-7 tracking-[-0.4px] text-black">
            Explore school subjects and preview a private AI instructor designed to teach, check understanding, and help you practice. Career Skills comes next.
          </p>

          <div className="mx-auto mt-6 max-w-[600px] rounded-2xl border border-[#BFD7FF] bg-[#F1F7FF] px-5 py-4 text-center">
            <p className="text-base font-semibold text-[#0B1739]">GAHN AI is in early-access preview.</p>
            <p className="mt-1 text-sm leading-6 text-[#344563]">Explore topics now. Live AI lessons and classwork syncing are still being built.</p>
          </div>
          <div className="mx-auto mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/school-help"
              onClick={() => posthog.capture("school_preview_opened", { location: "homepage_hero" })}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#1F6BFF] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1858E0]">
              Browse school subjects <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/signup"
              onClick={() => posthog.capture("signup_clicked", { location: "homepage_hero" })}
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#CCD9EC] bg-white px-6 py-3 text-sm font-semibold text-[#0B1739] hover:bg-[#F3F7FF]">
              Join early access
            </Link>
          </div>
        </motion.div>

        <HeroProductPreview />
      </div>
    </section>
  );
}

function TrustStrip() {
  const items = [
    "School Help · Live Preview",
    "Career Skills · Coming Soon",
  ];

  return (
    <section className="bg-white pb-24">
      <div className={shell}>
        <p className="text-center text-[14px] font-medium leading-6 text-black">
          One learning system across the tools learners use most
        </p>
        <div className="mt-9 grid grid-cols-2 gap-y-7 border-y border-[#EEEEF0] py-7 sm:grid-cols-5">
          {items.map((item, index) => (
            <div
              key={item}
              className={cx(
                "text-center text-[13px] font-medium text-black",
                index > 0 && "sm:border-l sm:border-[#EEEEF0]"
              )}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CheckRow({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-start gap-3 text-[14px] leading-6 text-black">
      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#EEF4FF] text-[#1F6BFF]">
        <Check className="h-3 w-3" />
      </span>
      <span>{children}</span>
    </div>
  );
}

function TutorFlowUI() {
  const steps = [
    ["Teach", "Clear explanation"],
    ["Ask", "Learner responds"],
    ["Evaluate", "Check understanding"],
    ["Re teach", "Explain it differently"],
    ["Practice", "Try the skill again"],
  ];

  return (
    <div className="relative mx-auto w-full max-w-[475px]">
      <div className="sequence-card rounded-lg bg-white p-4 sm:p-5">
        <div className="border-b border-[#EEEEF0] pb-4">
          <p className="text-[11px] text-black">Learning session</p>
          <p className="mt-1 text-[15px] font-medium text-black">
            Teaching loop
          </p>
        </div>

        <div className="mt-4 grid gap-2">
          {steps.map(([title, text], index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, x: 18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.4, delay: index * 0.07 }}
              className="flex items-start gap-3 rounded-md border border-[#D8E6FA] px-4 py-3.5"
            >
              <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-[#1F6BFF]" />
              <div className="min-w-0">
                <p className="text-[13px] font-medium text-black">{title}</p>
                <p className="mt-0.5 text-[11px] leading-4 text-black">{text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

function HistoryLessonUI() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.99 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto w-full max-w-[760px] overflow-hidden rounded-[24px] border border-[#DCE6F5] bg-white shadow-[0_24px_70px_rgba(15,35,75,0.10)]"
    >
      <Image unoptimized width={1200} height={800}
        src="/magic-canvas.png"
        alt="GAHN AI School Help lesson with an AI instructor and Magic Canvas"
        className="block h-auto w-full"
      />
    </motion.div>
  );
}

function FeatureRow({
  eyebrow,
  title,
  body,
  points,
  visual,
  reverse = false,
}: {
  eyebrow: string;
  title: string;
  body: string;
  points: string[];
  visual: ReactNode;
  reverse?: boolean;
}) {
  return (
    <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
      <div className={cx(reverse && "lg:order-2")}>
        <span className="inline-flex rounded-full border border-[#EEEEF0] bg-[#F3F8FF] px-3 py-1 text-[12px] font-medium leading-5 text-black">
          {eyebrow}
        </span>
        <h2 className="mt-5 max-w-[520px] text-[34px] font-medium leading-[48px] tracking-[-0.9px] text-black sm:text-[36px]">
          {title}
        </h2>
        <p className="mt-5 max-w-[470px] text-[15.75px] leading-7 text-black">
          {body}
        </p>
        <div className="mt-7 grid gap-3">
          {points.map((point) => (
            <CheckRow key={point}>{point}</CheckRow>
          ))}
        </div>
      </div>

      <div className={cx(reverse && "lg:order-1")}>{visual}</div>
    </div>
  );
}

function InstructionSection() {
  return (
    <section id="how-gahn-teaches" className="scroll-mt-24 bg-white py-24 sm:py-32">
      <div className={shell}>
        <FeatureRow
          eyebrow="Private AI instruction"
          title="Built for teaching, not another answer box."
          body="GAHN is designed around a teaching loop that keeps the learner involved. The instructor explains the idea, asks a question, evaluates the response, and changes the explanation when the learner is still confused."
          points={[
            "Questions are part of the lesson, not an afterthought.",
            "Wrong answers trigger feedback and a different explanation.",
            "Practice happens before the learner moves on.",
          ]}
          visual={<TutorFlowUI />}
        />

        <div className="my-24 border-t border-[#EEEEF0]" />

        <FeatureRow
          eyebrow="School Help"
          title="Use school material as part of the lesson."
          body="School Help can work from the assignment a learner already has. The instructor can guide the student through reading, reasoning, writing, math, science, and other subject work."
          points={[
            "Use worksheets, screenshots, readings, PDFs, and documents.",
            "Keep the explanation connected to the learner's grade and subject.",
            "Ask the learner to explain ideas in their own words.",
          ]}
          visual={<HistoryLessonUI />}
          reverse
        />
      </div>
    </section>
  );
}

function LearningToolsPanel() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.99 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto w-full max-w-[760px] overflow-hidden rounded-[24px] border border-[#DCE6F5] bg-white shadow-[0_24px_70px_rgba(15,35,75,0.10)]"
    >
      <Image unoptimized width={1200} height={800}
        src="/dashboardui.png"
        alt="GAHN AI dashboard with notes, study guides, progress, feedback, and assigned homework"
        className="block h-auto w-full"
      />
    </motion.div>
  );
}

function ToolsSection() {
  return (
    <section id="learning-tools" className="scroll-mt-24 bg-[#F3F8FF] py-24 sm:py-32">
      <div className={shell}>
        <div className="max-w-[560px]">
          <span className="inline-flex rounded-full border border-[#D9D9DE] bg-white px-3 py-1 text-[12px] font-medium text-black">
            Tools built for learning
          </span>
          <h2 className="mt-5 text-[34px] font-medium leading-[48px] tracking-[-0.9px] text-black sm:text-[36px]">
            One workspace for the parts of learning that usually get scattered.
          </h2>
          <p className="mt-5 text-[15.75px] leading-7 text-black">
            The instructor and canvas are connected to notes, practice, review, homework help, and progress so the lesson can continue instead of starting over every time.
          </p>
        </div>

        <div className="mt-12">
          <LearningToolsPanel />
        </div>
      </div>
    </section>
  );
}

function DarkPrinciplesSection() {
  // Study strategies are disclosed here; the future tutor will use everyday
  // learning instructions rather than distracting students with method labels.
  const studyMethods = [
    {
      name: "Active recall + spaced repetition",
      description: "Recall key ideas, then revisit them later.",
    },
    {
      name: "Pomodoro focus blocks",
      description: "Work on one task, then take a short break.",
    },
    {
      name: "Deliberate practice",
      description: "Improve a weak skill with feedback and retries.",
    },
    {
      name: "Feynman + Socratic questions",
      description: "Explain ideas simply and answer why or how.",
    },
    {
      name: "Interleaving + worked examples",
      description: "Study one example, then solve varied problems.",
    },
    {
      name: "Cornell notes + preview and review",
      description: "Organize key points and revisit what matters.",
    },
    {
      name: "Error notebooks + Kaizen + Hansei",
      description: "Correct mistakes and make small improvements.",
    },
    {
      name: "Dual coding + visual examples",
      description: "Connect spoken lessons with diagrams and sketches.",
    },
  ];

  return (
    <section id="adaptive-learning" aria-labelledby="adaptive-learning-title" className="scroll-mt-24 bg-[#0B4FD6] py-16 text-white sm:py-20">
      <div className={shell}>
        <div className="max-w-[790px]">
          <span className="inline-flex rounded-full border border-white/25 px-3 py-1 text-[12px] font-medium text-white">
            Planned for live AI lessons
          </span>
          <h2 id="adaptive-learning-title" className="mt-4 text-[34px] font-medium leading-[1.2] tracking-[-0.9px] sm:text-[40px]">
            Teaching that adjusts as you learn.
          </h2>
          <p className="mt-3 max-w-[740px] text-base leading-7 text-white/95">
            Your future AI tutor will choose study methods based on your answers, mistakes, and progress. You focus on learning, not figuring out which method to use.
          </p>
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {studyMethods.map(({ name, description }) => (
            <div key={name} className="rounded-xl border border-white/20 bg-[#0A3FAE] p-5">
              <h3 className="text-[15px] font-semibold leading-6">{name}</h3>
              <p className="mt-2 text-[13px] leading-5 text-white/90">{description}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg border border-white/20 bg-white/10 px-5 py-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-white/75">On your computer</p>
            <p className="mt-2 text-sm leading-6">“Open VS Code. Fix this one error, then run the test.”</p>
          </div>
          <div className="rounded-lg border border-white/20 bg-white/10 px-5 py-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-white/75">On paper</p>
            <p className="mt-2 text-sm leading-6">“Write three things you remember. Check what you missed.”</p>
          </div>
        </div>
        <p className="mt-5 max-w-[940px] text-[13px] leading-6 text-white/90">
          Inspired by Cornell notes (U.S.), Japanese Kaizen and Hansei reflection, Chinese-style error-review routines, and learning research used worldwide. The tutor will apply methods without interrupting to name each one; you can always ask why.
        </p>
        <p className="mt-2 text-[12px] leading-5 text-white/75">
          Planned feature — live adaptive teaching and automatic study-method selection are not available yet.
        </p>
      </div>
    </section>
  );
}

function LearningSystemMap() {
  const flow = [
    {
      title: "The AI instructor teaches the concept",
      text: "GAHN explains the topic using clear language, examples, diagrams, equations, code, or the school material you uploaded.",
    },
    {
      title: "You answer a question",
      text: "You respond instead of only reading or watching, so the lesson can check what you actually understand.",
    },
    {
      title: "GAHN checks your understanding",
      text: "Your response is evaluated to find the exact idea, step, or skill that is still confusing.",
    },
    {
      title: "The instructor teaches the weak point again",
      text: "GAHN changes the explanation, gives another example, and focuses on the part you missed.",
    },
    {
      title: "You practice the concept again",
      text: "You get another question or activity and keep practicing until you can use the idea correctly.",
    },
    {
      title: "Your lesson record is saved",
      text: "GAHN keeps your notes, mistakes, mastered concepts, and topics to review so the next session can continue from where you stopped.",
    },
  ];

  return (
    <div className="mx-auto mt-14 max-w-[980px]">
      <div className="grid gap-4 md:grid-cols-2">
        {flow.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.42, delay: index * 0.06 }}
            className="rounded-lg border border-[#D8E6FA] bg-white p-5 text-left shadow-[0_10px_28px_rgba(31,107,255,0.06)]"
          >
            <div className="flex items-start gap-4">
              <span className="mt-1 h-10 w-1.5 shrink-0 rounded-full bg-[#1677FF]" />
              <div>
                <h3 className="text-[16px] font-semibold text-black">{item.title}</h3>
                <p className="mt-2 text-[14px] leading-6 text-black">{item.text}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function SystemSection() {
  return (
    <section id="learning-system" className="scroll-mt-24 bg-[#F3F8FF] py-24 sm:py-32">
      <div className={shell}>
        <div className="mx-auto max-w-[760px] text-center">
          <span className="inline-flex rounded-full border border-[#CFE0F8] bg-white px-3 py-1 text-[12px] font-medium text-black">
            What happens in a GAHN lesson
          </span>
          <h2 className="mx-auto mt-5 max-w-[700px] text-[34px] font-medium leading-[48px] tracking-[-0.9px] text-black sm:text-[36px]">
            GAHN is being developed to teach, check answers, and help learners work through misunderstandings.
          </h2>
          <p className="mx-auto mt-5 max-w-[650px] text-[15.75px] leading-7 text-black">
            The planned teaching experience uses a private learning loop: the instructor explains a concept, checks your answer, revisits confusion, and saves useful learning evidence. Interactive lessons are not available during early access.
          </p>
        </div>

        <LearningSystemMap />
      </div>
    </section>
  );
}

function HomeworkUploadUI() {
  return (
    <div className="sequence-card rounded-lg bg-white p-5 sm:p-6">
      <div className="rounded-lg border border-dashed border-[#C9D5E6] bg-[#FBFCFD] p-6 text-center">
        <div className="mx-auto grid h-10 w-10 place-items-center rounded-lg bg-[#EEF4FF] text-[#1F6BFF]">
          <Upload className="h-5 w-5" />
        </div>
        <p className="mt-4 text-[14px] font-medium text-black">Upload homework</p>
        <p className="mx-auto mt-2 max-w-[280px] text-[12px] leading-5 text-black">
          Worksheet, screenshot, reading passage, PDF, or document
        </p>
        <span className="mt-5 inline-flex h-9 items-center justify-center rounded-full bg-[#EAF3FF] px-5 text-[12px] font-medium text-[#456282]">
          Workspace preview only
        </span>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3">
        {[
          ["Subject", "History"],
          ["Grade", "Grade 8"],
          ["Topic", "Primary sources"],
        ].map(([label, value]) => (
          <div key={label} className="rounded-lg border border-[#EEEEF0] p-3">
            <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-black">
              {label}
            </p>
            <p className="mt-1 text-[11px] font-medium text-black">{value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function DifferenceSection() {
  const strengths = [
    {
      title: "Teaching, not just answers",
      text: "Planned AI instruction explains, asks questions, checks mistakes, re-teaches, and lets you practice before moving on.",
    },
    {
      title: "Learn a subject or bring classwork",
      text: "Choose lessons directly, or use the planned paper-photo, Chromebook file, screenshot and notes workflow.",
    },
    {
      title: "One connected Magic Canvas",
      text: "Planned space for examples, notes, homework help, practice, study guides, and saved mastery progress.",
    },
    {
      title: "Adapts to how you learn",
      text: "Future sessions will use answers and mistakes to choose targeted practice, review, and more useful explanations.",
    },
  ];
  return (
    <section id="difference" className="bg-white py-12 sm:py-16">
      <div className={shell}>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1677FF]">What makes GAHN different</p>
        <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-[-0.04em] text-[#0B1739] sm:text-4xl">
          Built for understanding, not another answer box.
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-[#4D6078]">
          The teaching loop we are building: <strong>Teach → Ask → Evaluate → Re-teach → Practice</strong>.
        </p>
        <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {strengths.map((item) => (
            <div key={item.title} className="rounded-xl border border-[#E0E9F5] bg-[#FAFCFF] p-5">
              <h3 className="text-base font-semibold text-[#0B1739]">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-[#4D6078]">{item.text}</p>
            </div>
          ))}
        </div>
        <details className="mt-5 rounded-xl border border-[#E0E9F5] bg-white px-5 py-4">
          <summary className="cursor-pointer text-sm font-semibold text-[#0B1739]">Planned study methods and learning tools</summary>
          <p className="mt-3 text-sm leading-6 text-[#4D6078]">
            Active recall, spaced repetition, Pomodoro focus blocks, deliberate practice, Feynman
            explanations, Socratic questions, interleaving, worked examples, Cornell notes,
            error notebooks, Kaizen and Hansei reflection, and dual coding. The instructor will
            choose methods based on learner progress, without interrupting each lesson to name them.
          </p>
          <p className="mt-2 text-sm leading-6 text-[#4D6078]">
            Paper and computer activities, private lesson records, mistakes to review, and adaptive
            feedback are planned. Live instruction and automatic study-method selection are not active.
          </p>
        </details>
      </div>
    </section>
  );
}

function WorldsSection() {
  return (
    <section id="explore" className="scroll-mt-24 bg-[#F3F8FF] py-12 sm:py-16">
      <div className={shell}>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <span className="inline-flex rounded-full border border-[#CFE0F8] bg-white px-3 py-1 text-[12px] font-medium text-black">
              Explore GAHN AI
            </span>
            <h2 className="mt-5 text-[34px] font-medium leading-[48px] tracking-[-0.9px] text-black sm:text-[36px]">
              Start with School Help. Career Skills comes next.
            </h2>
          </div>
          <p className="max-w-[540px] text-[15.75px] leading-7 text-black lg:justify-self-end">
            Choose a school subject and preview lessons for free. Career Skills is coming soon. AI teaching is not live yet.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {worlds.map((world, index) => {
            const Icon = world.icon;
            const content = (
              <div className="h-full rounded-xl bg-white p-6 shadow-[0_0_0_1px_rgba(31,107,255,0.14)]">
                <div className="flex items-start justify-between gap-4">
                  <div className="grid h-11 w-11 place-items-center rounded-lg bg-[#EAF3FF] text-[#1677FF]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className={world.slug === "school-help"
                    ? "rounded-full border border-[#B8D7FF] bg-[#EFF6FF] px-3 py-1 text-[11px] font-semibold text-[#145DBA]"
                    : "rounded-full border border-[#D9E1EA] bg-[#F6F8FA] px-3 py-1 text-[11px] font-semibold text-[#596C84]"}>
                    {world.status}
                  </span>
                </div>
                <h3 className="mt-5 text-[20px] font-semibold text-[#0B1739]">{world.title}</h3>
                <p className="mt-2 max-w-[480px] text-[14px] leading-6 text-[#35455D]">
                  {world.description}
                </p>
                <p className={world.slug === "school-help"
                  ? "mt-6 inline-flex items-center gap-2 text-[13px] font-semibold text-[#1677FF]"
                  : "mt-6 text-[13px] font-medium text-[#6A7D91]"}>
                  {world.slug === "school-help" ? <>Open School Help preview <ArrowRight className="h-4 w-4" /></> : "Career lessons are not open yet"}
                </p>
              </div>
            );
            return (
              <motion.div key={world.slug} initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: index * 0.06 }}>
                {world.slug === "school-help" ? (
                  <Link href="/school-help"
                    onClick={() => posthog.capture("school_preview_opened", { location: "homepage_learning_worlds" })}
                    className="block h-full rounded-xl outline-offset-4 transition hover:-translate-y-1 hover:shadow-[0_16px_32px_rgba(31,107,255,0.11)]">
                    {content}
                  </Link>
                ) : <div aria-label="Career Skills coming soon" className="h-full cursor-default opacity-90">{content}</div>}
              </motion.div>
            );
          })}
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            href="/signup"
            onClick={() => posthog.capture("signup_clicked", { location: "learning_worlds" })}
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#1677FF] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0E63E8]"
          >
            Join early access for launch updates
          </Link>
        </div>


      </div>
    </section>
  );
}

function StepsSection() {
  const steps = [
    ["Join early access", "Create a free account for launch updates."],
    ["Explore School Help", "Browse class topics and the preview workspace."],
    ["Preview the workspace", "See the future instructor and Magic Canvas layout."],
    ["Get launch updates", "Return when interactive AI lessons are ready."],
  ];

  return (
    <section id="how-it-works" className="scroll-mt-24 bg-white py-24 sm:py-32">
      <div className={shell}>
        <span className="inline-flex rounded-full border border-[#CFE0F8] bg-[#F3F8FF] px-3 py-1 text-[12px] font-medium text-black">
          Get started
        </span>
        <h2 className="mt-5 max-w-[520px] text-[34px] font-medium leading-[48px] tracking-[-0.9px] text-black sm:text-[36px]">
          Explore GAHN in a few simple steps.
        </h2>

        <div className="mt-14 grid gap-8 md:grid-cols-4">
          {steps.map(([title, text], index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="relative border-t border-[#D8E6FA] pt-6"
            >
              <span className="block h-3 w-3 rounded-full bg-[#1677FF] shadow-[0_0_0_7px_#EAF3FF]" />
              <h3 className="mt-6 text-[15px] font-medium text-black">{title}</h3>
              <p className="mt-2 text-[13px] leading-6 text-black">{text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CapabilityGrid() {
  const items = [
    {
      title: "Saved notes",
      text: "Keep useful lesson notes attached to the learner account.",
      icon: NotebookTabs,
    },
    {
      title: "Mastery checks",
      text: "Use practice and retries before marking a concept understood.",
      icon: Target,
    },
    {
      title: "Homework upload",
      text: "Use school files and screenshots as part of guided help.",
      icon: Upload,
    },
    {
      title: "Study guides",
      text: "Turn lesson material into organized review resources.",
      icon: FileText,
    },
  ];

  return (
    <section className="bg-[#F3F8FF] py-24 sm:py-32">
      <div className={shell}>
        <span className="inline-flex rounded-full border border-[#D9D9DE] bg-white px-3 py-1 text-[12px] font-medium text-black">
          Designed for modern learning
        </span>
        <h2 className="mt-5 max-w-[620px] text-[34px] font-medium leading-[48px] tracking-[-0.9px] text-black sm:text-[36px]">
          Everything you need to keep your work organized.
        </h2>
        <p className="mt-5 max-w-[560px] text-[15.75px] leading-7 text-black">
          Preview how classwork, practice, and study materials will eventually stay in one School Help workspace.
        </p>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45 }}
                className="rounded-lg bg-white p-5 shadow-[0_0_0_1px_rgba(31,107,255,0.14)] transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="grid h-10 w-10 place-items-center rounded-lg bg-[#EEF4FF] text-[#1F6BFF]">
                  <Icon className="h-4.5 w-4.5" />
                </div>
                <h3 className="mt-5 text-[15px] font-medium text-black">{item.title}</h3>
                <p className="mt-2 text-[13px] leading-6 text-black">{item.text}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FaqItem({
  question,
  answer,
  open,
  onToggle,
}: {
  question: string;
  answer: string;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-[#EEEEF0]">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-5 py-6 text-left"
        aria-expanded={open}
      >
        <span className="text-[16px] font-medium text-black">{question}</span>
        <ChevronDown className={cx("h-4 w-4 text-black transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <p className="-mt-2 max-w-[650px] pb-6 text-[14px] leading-7 text-black">
          {answer}
        </p>
      )}
    </div>
  );
}

function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-24 bg-white py-24 sm:py-32">
      <div className={cx(shell, "grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20")}>
        <div>
          <span className="inline-flex rounded-full border border-[#EEEEF0] bg-[#F3F8FF] px-3 py-1 text-[12px] font-medium text-black">
            FAQ
          </span>
          <h2 className="mt-5 text-[34px] font-medium leading-[48px] tracking-[-0.9px] text-black sm:text-[36px]">
            Questions, answered.
          </h2>
          <p className="mt-4 text-[14px] leading-6 text-black">
            Still have questions?{" "}
            <Link href="/contact" className="font-medium text-[#1F6BFF]">
              Contact us
            </Link>
            .
          </p>
        </div>

        <div className="border-t border-[#EEEEF0]">
          {faqs.map((item, index) => (
            <FaqItem
              key={item.q}
              question={item.q}
              answer={item.a}
              open={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ClosingCta() {
  return (
    <section className="bg-[#0B4FD6] py-24 text-white sm:py-28">
      <div className={cx(shell, "text-center")}>
        <h2 className="mx-auto max-w-[650px] text-[36px] font-medium leading-[48px] tracking-[-0.9px] sm:text-[38px]">
          Join GAHN AI early access.
        </h2>
        <p className="mx-auto mt-5 max-w-[560px] text-[15.75px] leading-7 text-white">
          GAHN AI is in development. Create a free account now and get notified when the full AI instructor experience launches.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/signup" onClick={() => posthog.capture("signup_clicked", { location: "homepage" })}
            className="inline-flex h-10 items-center justify-center rounded-full bg-[#1677FF] px-6 text-[14px] font-medium text-white transition-colors hover:bg-[#0E63E8]"
          >
            Join early access
          </Link>
          <Link
            href="/pricing"
            className="inline-flex h-10 items-center justify-center rounded-full border border-white/30 px-6 text-[14px] font-medium text-white transition-colors hover:border-white/60"
          >
            View pricing
          </Link>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-white py-12">
      <div className={shell}>
        <div className="grid gap-10 md:grid-cols-[1fr_auto] md:items-start">
          <Logo />
          <nav className="flex flex-wrap gap-x-7 gap-y-3 text-[13px] text-black">
            {footerLinks.map((item) => (
              <Link key={item.label} href={item.href} className="hover:text-black">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="mt-10 border-t border-[#EEEEF0] pt-6 text-[12px] text-black">
          (c) 2026 GAHN AI. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <main id="top" className="sequence-marketing min-h-screen bg-white text-black">
      <SiteHeader />
      <Hero />
      <DifferenceSection />
      <WorldsSection />
      <EarlyAccessVoices />
      <FaqSection />
      <ClosingCta />
      <Footer />
    </main>
  );
}
