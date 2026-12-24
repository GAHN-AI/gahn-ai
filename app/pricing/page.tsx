"use client";

import Image from "next/image";

import Link from "next/link";
import { useState } from "react";
import { useBrowserSearch } from "@/lib/useBrowserPreferences";
import { ArrowLeft, ArrowRight, Clock3 } from "lucide-react";

type Plan = {
  id: "explore" | "learner_plus" | "mastery" | "career_pro";
  name: string;
  price: string;
  description: string;
  available: boolean;
  featured?: boolean;
  features: string[];
};

const plans: Plan[] = [
  {
    id: "explore",
    name: "Free Plan",
    price: "$0",
    description:
      "Explore both Learning Worlds and preview the learning experience for free.",
    available: true,
    features: [
      "Free early-access account",
      "Explore 2 Learning Worlds: Career Skills and School Help",
      "Browse career paths and grade-level school curricula",
      "Preview the instructor and Magic Canvas workspace",
      "Receive launch updates by email",
    ],
  },
  {
    id: "learner_plus",
    name: "Learner Plus",
    price: "$29",
    description:
      "Add live AI instruction, homework help, mastery checks, and stronger study tools.",
    available: false,
    featured: true,
    features: [
      "Everything in Free Plan, including both Learning Worlds",
      "100 live instructor minutes per month · up to 25 minutes per session",
      "Private live video lessons in both learning worlds (planned)",
      "Adaptive re-teaching and guided practice (planned)",
      "Understanding checks and retries before advancing (planned)",
      "Guided school homework help from worksheets, PDFs and screenshots (planned)",
      "Personalized review of mistakes and weak concepts (planned)",
      "Personalized study guides and review questions (planned)",
    ],
  },
  {
    id: "mastery",
    name: "Mastery",
    price: "$79",
    description:
      "For learners who want more instructor time and deeper tools for difficult material.",
    available: false,
    features: [
      "Everything in Learner Plus for both worlds",
      "270 live instructor minutes per month · up to 45 minutes per session",
      "Magic Canvas diagrams, demonstrations and interactive exercises (planned)",
      "Interactive workspace for practical career exercises (planned)",
      "Guided practice using tools relevant to your chosen field (planned)",
      "Deeper worksheet and document analysis (planned)",
      "Review continuity across sessions (planned)",
      "Progress reports showing completed lessons and skills to review (planned)",
    ],
  },
  {
    id: "career_pro",
    name: "Career Pro",
    price: "$149",
    description:
      "Career focused learning with projects, simulations, interview practice, and professional tools.",
    available: false,
    features: [
      "Everything in Mastery for both worlds",
      "540 live instructor minutes per month · up to 90 minutes per session",
      "Structured career courses from beginner to advanced (planned)",
      "Portfolio projects and applied practice (planned)",
      "Career simulations for real work scenarios (planned)",
      "Mock interview practice (planned)",
      "Guided practice with professional tools (planned)",
      "Completion certificates for career programs (planned)",
    ],
  },
];

const comparisonRows = [
  ["Both Learning Worlds and curriculum previews", "Included", "Included", "Included", "Included"],
  ["Interactive lessons", "Not launched", "Planned", "Planned", "Planned"],
  ["Included AI tutor minutes per billing month", "Not included", "100 (proposed)", "270 (proposed)", "540 (proposed)"],
  ["Maximum duration per live tutor session", "Not included", "25 minutes", "45 minutes", "90 minutes"],
  ["Homework file uploads", "Not included", "Planned", "Planned", "Planned"],
  ["Study guides and review questions", "Not included", "Planned", "Planned", "Planned"],
  ["Advanced Magic Canvas", "Not included", "Not included", "Planned", "Planned"],
  ["Advanced learner analytics", "Not included", "Not included", "Planned", "Planned"],
  ["Career projects and simulations", "Not included", "Not included", "Not included", "Planned"],
  ["Interview practice", "Not included", "Not included", "Not included", "Planned"],
];

function PlanCard({
  plan,
  checkoutLoading,
  onLearnerPlus,
}: {
  plan: Plan;
  checkoutLoading: boolean;
  onLearnerPlus: () => void;
}) {
  const isFree = plan.id === "explore";
  const isPlus = plan.id === "learner_plus";

  return (
    <article
      className={
        "flex min-h-[610px] flex-col rounded-[18px] border bg-white p-6 shadow-[0_10px_28px_rgba(15,23,42,0.05)] " +
        (plan.featured
          ? "border-[#1677FF] ring-1 ring-[#1677FF]/20"
          : "border-[#D9E2EF]")
      }
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="text-sm font-black text-[#0B1739]">{plan.name}</p>
        </div>
        <span
          className={
            "shrink-0 rounded-full px-3 py-1 text-[11px] font-black " +
            (plan.available
              ? "bg-[#EAF3FF] text-[#1677FF]"
              : "bg-[#F2F4F7] text-[#667085]")
          }
        >
          {plan.available ? "EARLY ACCESS" : "COMING LATER"}
        </span>
      </div>

      <p className="mt-3 min-h-[96px] text-sm leading-6 text-black">
        {plan.description}
      </p>

      <div className="mt-6 flex items-end gap-2">
        <span className="text-5xl font-black tracking-[-0.055em] text-[#0B1739]">
          {plan.price}
        </span>
        <span className="pb-1.5 text-sm font-semibold text-black">/month</span>
      </div>

      <div className="mt-6">
        {isFree ? (
          <Link
            href="/signup"
            className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#1677FF] px-5 text-sm font-black text-white transition hover:bg-[#0F67E8]"
          >
            Join early access
            <ArrowRight className="h-4 w-4" />
          </Link>
        ) : isPlus && plan.available ? (
          <button
            type="button"
            onClick={onLearnerPlus}
            disabled={checkoutLoading}
            className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#1677FF] px-5 text-sm font-black text-white transition hover:bg-[#0F67E8] disabled:cursor-wait disabled:opacity-60"
          >
            {checkoutLoading ? "Opening checkout..." : "Choose Learner Plus"}
            <ArrowRight className="h-4 w-4" />
          </button>
        ) : (
          <button
            type="button"
            disabled
            className="flex h-12 w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-[#D9E2EF] bg-[#F7F9FC] px-5 text-sm font-black text-[#667085]"
          >
            <Clock3 className="h-4 w-4" />
            Not available yet
          </button>
        )}
      </div>

      <div className="my-6 h-px bg-[#E6ECF3]" />

      <p className="text-sm font-black text-[#0B1739]">
        {isFree ? "Included in this plan" : "What this plan adds"}
      </p>

      <ul className="mt-4 grid list-disc gap-3.5 pl-5 marker:text-slate-400">
        {plan.features.map((feature) => (
          <li key={feature} className="pl-1">
            <span className="text-sm font-medium leading-6 text-black">
              {feature}
            </span>
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function PricingPage() {
  const [checkoutError, setCheckoutError] = useState("");
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const browserSearch = useBrowserSearch();
  const returnToDashboard = new URLSearchParams(browserSearch).get("from") === "dashboard";

  async function startLearnerPlusCheckout() {
    setCheckoutLoading(true);
    setCheckoutError("");

    try {
      const response = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: "learner_plus" }),
      });

      const data = await response.json();

      if (response.status === 401) {
        window.location.href = "/login?next=/pricing";
        return;
      }

      if (!response.ok || !data.url) {
        setCheckoutError(
          data.error || "Learner Plus checkout is not available right now."
        );
        return;
      }

      window.location.href = data.url;
    } catch {
      setCheckoutError("Learner Plus checkout is not available right now.");
    } finally {
      setCheckoutLoading(false);
    }
  }

  return (
    <main id="main-content" className="min-h-screen bg-white font-sans text-black">
      <header className="border-b border-[#D9E2EF] bg-white">
        <nav className="mx-auto flex min-h-[74px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <Link href="/" className="flex items-center gap-3">
            <Image unoptimized width={64} height={64}
              src="/logo/websiteicon.png"
              alt="GAHN AI"
              className="h-10 w-10 rounded-full object-cover"
            />
            <div>
              <p className="text-lg font-black text-[#0B1739]">GAHN AI</p>
              <p className="text-[8px] font-black uppercase tracking-[0.16em] text-black">
                Global AI Human Helper Network
              </p>
            </div>
          </Link>

          <Link
            href={returnToDashboard ? "/dashboard" : "/"}
            className="inline-flex items-center gap-2 rounded-lg border border-[#D9E2EF] bg-white px-4 py-2.5 text-sm font-bold text-black transition hover:bg-[#F7F9FC]"
          >
            <ArrowLeft className="h-4 w-4" />
            Go back
          </Link>
        </nav>
      </header>

      <section className="bg-white">
        <div className="mx-auto max-w-5xl px-5 pb-10 pt-14 text-center sm:px-8 sm:pt-16">
          <p className="text-sm font-black text-[#1677FF]">GAHN AI PRICING</p>
          <h1 className="mx-auto mt-3 max-w-3xl text-4xl font-black tracking-[-0.045em] text-[#0B1739] sm:text-5xl">
            Choose the learning plan that fits you
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-base font-medium leading-7 text-black">
            Early access is free. Interactive lessons and paid plans are not launched yet. Paid plans show proposed monthly minutes and session limits, subject to final provider pricing.
          </p>
        </div>
      </section>

      <section className="border-y border-[#DCE7F5] bg-[linear-gradient(90deg,#EAF8FF_0%,#EEF4FF_55%,#FFFFFF_100%)] px-5 py-12 sm:px-8">
        <div className="mx-auto grid max-w-[1380px] gap-5 md:grid-cols-2 xl:grid-cols-4">
          {plans.map((plan) => (
            <PlanCard
              key={plan.id}
              plan={plan}
              checkoutLoading={checkoutLoading}
              onLearnerPlus={startLearnerPlusCheckout}
            />
          ))}
        </div>

        {checkoutError && (
          <div className="mx-auto mt-6 max-w-[1380px] rounded-xl border border-[#BFD7FF] bg-white p-4 text-sm font-bold leading-6 text-black">
            {checkoutError}
          </div>
        )}
      </section>

      <section className="px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-[1180px]">
          <div className="text-center">
            <p className="text-sm font-black text-[#1677FF]">COMPARE PLANS</p>
            <h2 className="mt-3 text-3xl font-black tracking-[-0.035em] text-[#0B1739]">
              See exactly what changes between plans
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-black">
              Paid plans are previews, not purchasable subscriptions. The proposed time allowances below are subject to confirmation before checkout opens.
            </p>
          </div>

          <div role="region" aria-label="Plan comparison; scroll horizontally on small screens" tabIndex={0} className="mt-10 overflow-x-auto rounded-[18px] border border-[#D9E2EF] bg-white">
            <table className="w-full min-w-[900px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#D9E2EF] bg-[#F7FAFF]">
                  <th className="px-5 py-4 text-sm font-black text-[#0B1739]">Feature</th>
                  {plans.map((plan) => (
                    <th key={plan.id} className="px-5 py-4 text-sm font-black text-[#0B1739]">
                      {plan.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row[0]} className="border-b border-[#EDF1F6] last:border-b-0">
                    {row.map((cell, index) => (
                      <td
                        key={cell + index}
                        className={
                          "px-5 py-4 text-sm " +
                          (index === 0
                            ? "font-bold text-[#0B1739]"
                            : "font-medium text-black")
                        }
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-[#0B5CFF] px-5 py-14 text-white sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-7 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-black uppercase tracking-[0.14em] text-white">
              One learning system
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-[-0.035em]">
              Explore GAHN AI before interactive lessons launch.
            </h2>
            <p className="mt-4 text-base leading-7 text-white">
              Paid AI instructor plans are coming later. The full learning experience is still in development.
            </p>
          </div>

          <Link
            href="/signup"
            className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-6 text-sm font-black text-[#0B5CFF] transition hover:bg-[#F3F7FF]"
          >
            Join early access
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
