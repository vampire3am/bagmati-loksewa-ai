"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Circle } from "lucide-react";
import { useApp } from "@/components/AppContext";

interface DashboardData {
  syllabus: {
    summary: {
      totalPapers: number;
      totalSubjects: number;
      totalUnits: number;
      completedUnits: number;
      remainingUnits: number;
      completionPct: number;
      textbookCoveragePct: number;
    };
    version: {
      effectiveDateBS: string;
      sourceUrl: string;
      totalMarks: number;
    };
  } | null;
  analytics: {
    overview: {
      mcqAccuracyPct: number;
      totalMcqAttempts: number;
      dueFlashcards: number;
      totalStudyHours: number;
      streakDays: number;
    };
    recommendations: string[];
  } | null;
  planner: {
    daysRemaining: number;
    items: { id: string; title: string; itemType: string; plannedMinutes: number; completed: boolean }[];
  } | null;
  affairs: {
    items: {
      id: string;
      titleNe: string;
      titleEn: string;
      sourceName: string;
      sourceUrl: string;
      publishedDate: string;
      category: string;
    }[];
    lastSync: { syncedAt: string; status: string } | null;
  } | null;
}

const EXAM_ROWS = [
  {
    num: "I",
    titleNe: "प्रशासनिक अभिरुचि परीक्षण (AAT)",
    titleEn: "Administrative Aptitude Test",
    metaNe: "१०० वस्तुगत प्रश्न · ९० मिनेट · −२०% कट्टा · १००% मेरिटमा जोडिने",
    metaEn: "100 MCQs · 90 min · −20% rule · 100% merit carry-over",
    marks: "100",
    href: "/mcq",
  },
  {
    num: "II",
    titleNe: "शासन प्रणाली",
    titleEn: "Governance System",
    metaNe: "१० विषयगत प्रश्न × १० अङ्क · ३ घण्टा · संविधान, कानुन र सुशासन",
    metaEn: "10 subjective Qs × 10m · 3 hrs · Constitution, Law & Governance",
    marks: "100",
    href: "/library",
  },
  {
    num: "III",
    titleNe: "समसामयिक विषयहरू",
    titleEn: "Contemporary Issues",
    metaNe: "१० विषयगत प्रश्न × १० अङ्क · सामाजिक, आर्थिक, वातावरण र विकास",
    metaEn: "10 subjective Qs × 10m · Social, Economy, Environment & Development",
    marks: "100",
    href: "/current-affairs",
  },
  {
    num: "IV",
    titleNe: "सेवा सम्बन्धी (सामान्य प्रशासन)",
    titleEn: "Service-Related (General Admin)",
    metaNe: "१० विषयगत प्रश्न × १० अङ्क · कार्यालय, बागमती ऐन र आर्थिक प्रशासन",
    metaEn: "10 subjective Qs × 10m · Office Mgmt, Bagmati Acts & Public Finance",
    marks: "100",
    href: "/laws",
  },
  {
    num: "V",
    titleNe: "IT सीप, सामूहिक परीक्षण र अन्तर्वार्ता",
    titleEn: "IT Skill, Group Test & Interview",
    metaNe: "युनिकोड टाइपिङ (१०) · Leaderless Group (१०) · मौखिक अन्तर्वार्ता (३०)",
    metaEn: "Unicode Typing (10) · Leaderless Group (10) · Individual Oral (30)",
    marks: "50",
    href: "/mock-exam",
  },
];

export default function StudentDashboardPage() {
  const { lang, user } = useApp();
  const isEn = lang === "en";
  const [data, setData] = useState<DashboardData>({
    syllabus: null,
    analytics: null,
    planner: null,
    affairs: null,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/syllabus").then((r) => r.json()).catch(() => null),
      fetch("/api/analytics").then((r) => r.json()).catch(() => null),
      fetch("/api/planner").then((r) => r.json()).catch(() => null),
      fetch("/api/current-affairs").then((r) => r.json()).catch(() => null),
    ]).then(([syllabus, analytics, planner, affairs]) => {
      setData({ syllabus, analytics, planner, affairs });
      setLoading(false);
    });
  }, []);

  const toggleTask = async (id: string) => {
    await fetch("/api/planner", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "toggle", id }),
    });
    const planner = await fetch("/api/planner").then((r) => r.json());
    setData((prev) => ({ ...prev, planner }));
  };

  const summary = data.syllabus?.summary;
  const ov = data.analytics?.overview;
  const firstName = user?.name?.split(/[\s(]/)[0] || (isEn ? "Aspirant" : "परीक्षार्थी");

  return (
    <div className="space-y-10 reveal">
      {/* Quiet Editorial Header — No Heavy Gradient Box */}
      <section className="pb-8 hairline-b flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-crimson)]" />
            <span>
              {isEn
                ? `Official Syllabus ${data.syllabus?.version?.effectiveDateBS ?? "2079/08/11"} · 450 Marks Integrated Plan`
                : `आधिकारिक पाठ्यक्रम ${data.syllabus?.version?.effectiveDateBS ?? "२०७९/०८/११"} · ४५० पूर्णङ्क एकीकृत योजना`}
            </span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-normal tracking-tight leading-[1.12]">
            {isEn ? (
              <>
                Namaste, <span className="italic">{firstName}</span>.
              </>
            ) : (
              <span className="font-bold">नमस्ते, {firstName}।</span>
            )}
          </h1>
          <p className="text-sm text-muted max-w-[54ch]">
            {isEn
              ? "Your calm workspace for Bagmati Province Section Officer (7th Level) — continue reading, generate unlimited practice MCQs, or test yourself under real 20% negative-marking rules."
              : "बागमती प्रदेश अधिकृतस्तर सातौँ तहको शान्त अध्ययन कक्ष — डिजिटल पाठ्यपुस्तक, असीमित Gemini MCQ र वास्तविक २०% नेगेटिभ मार्किङ नमुना परीक्षा।"}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Link
            href="/library"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--brand)] text-[var(--bg-surface)] text-xs font-semibold hover:opacity-90 transition-expo"
          >
            <span>{isEn ? "Open Study Library" : "पाठ्यपुस्तक खोल्नुहोस्"}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/tutor"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[var(--border-color)] text-xs font-semibold hover:border-[var(--text-primary)] transition-expo"
          >
            <span>{isEn ? "Ask AI Tutor" : "AI ट्युटर"}</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-muted" />
          </Link>
          <Link
            href="/mock-exam"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[var(--border-color)] text-xs font-semibold hover:border-[var(--text-primary)] transition-expo"
          >
            <span>{isEn ? "Mock Exam" : "नमुना परीक्षा"}</span>
          </Link>
        </div>
      </section>

      {/* Unified Architectural Metrics Strip (Zero Rainbow Icon Cards) */}
      <section className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[var(--border-color)] hairline-b pb-8 tabular-nums">
        <div className="py-3 lg:py-0 lg:pr-6 space-y-1.5">
          <div className="text-[11px] uppercase tracking-wider text-muted">
            {isEn ? "Syllabus Mastery" : "पाठ्यक्रम प्रगति"}
          </div>
          <div className="font-display text-3xl sm:text-4xl">
            {loading ? "—" : `${summary?.completedUnits ?? 0}`}
            <span className="text-lg text-muted font-sans"> / {summary?.totalUnits ?? 101}</span>
          </div>
          <div className="w-full h-[2px] bg-[var(--border-color)] overflow-hidden">
            <div
              className="h-full bg-[var(--accent-crimson)] transition-all"
              style={{ width: `${Math.max(3, summary?.completionPct ?? 0)}%` }}
            />
          </div>
          <div className="text-[11px] text-muted">
            {summary?.completionPct ?? 0}% {isEn ? "completed" : "पूरा"}
          </div>
        </div>

        <div className="py-3 lg:py-0 lg:px-6 space-y-1.5">
          <div className="text-[11px] uppercase tracking-wider text-muted">
            {isEn ? "Exam Countdown" : "परीक्षा बाँकी दिन"}
          </div>
          <div className="font-display text-3xl sm:text-4xl">
            {loading ? "—" : `${data.planner?.daysRemaining ?? 75}`}
            <span className="text-base text-muted font-sans ml-1">{isEn ? "days" : "दिन"}</span>
          </div>
          <div className="text-[11px] text-muted">
            {isEn ? `${ov?.streakDays ?? 7}-day streak` : `${ov?.streakDays ?? 7} दिन निरन्तर`} ·{" "}
            {ov?.totalStudyHours ?? 0} {isEn ? "hrs logged" : "घण्टा"}
          </div>
        </div>

        <div className="py-3 lg:py-0 lg:px-6 space-y-1.5">
          <div className="text-[11px] uppercase tracking-wider text-muted">
            {isEn ? "MCQ Accuracy" : "MCQ शुद्धता"}
          </div>
          <div className="font-display text-3xl sm:text-4xl">
            {loading ? "—" : `${ov?.mcqAccuracyPct ?? 0}%`}
          </div>
          <Link
            href="/mcq"
            className="text-[11px] text-muted hover:text-crimson inline-flex items-center gap-1 transition-colors"
          >
            {isEn
              ? `${ov?.totalMcqAttempts ?? 0} attempts · Practice unlimited`
              : `${ov?.totalMcqAttempts ?? 0} अभ्यास · असीमित MCQ`}
            <ArrowUpRight className="w-3 h-3" />
          </Link>
        </div>

        <div className="py-3 lg:py-0 lg:pl-6 space-y-1.5">
          <div className="text-[11px] uppercase tracking-wider text-muted">
            {isEn ? "Due Flashcards" : "बाँकी फ्ल्यासकार्ड"}
          </div>
          <div className="font-display text-3xl sm:text-4xl">
            {loading ? "—" : ov?.dueFlashcards ?? 15}
          </div>
          <Link
            href="/flashcards"
            className="text-[11px] text-muted hover:text-crimson inline-flex items-center gap-1 transition-colors"
          >
            {isEn ? "Begin SM-2 review" : "SM-2 पुनरावलोकन सुरु"}
            <ArrowUpRight className="w-3 h-3" />
          </Link>
        </div>
      </section>

      {/* Main 2-Column Editorial Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        {/* Left Column: Today's Study Targets + 450-Mark Exam Ledger */}
        <div className="lg:col-span-7 space-y-10">
          {/* Today's Targets */}
          <section className="space-y-4">
            <div className="flex items-baseline justify-between pb-3 hairline-b">
              <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                {isEn ? "Today's Focus" : "आजका अध्ययन लक्ष्यहरू"}
              </h2>
              <Link
                href="/planner"
                className="text-xs font-medium text-muted hover:text-[var(--text-primary)] inline-flex items-center gap-1 transition-colors"
              >
                {isEn ? "Full schedule" : "पूर्ण तालिका"} <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            <div className="divide-y divide-[var(--border-color)]">
              {(data.planner?.items ?? []).slice(0, 5).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleTask(item.id)}
                  className="w-full py-3.5 text-left flex items-center justify-between gap-4 group hover:pl-1 transition-expo"
                >
                  <span className="flex items-center gap-3 min-w-0">
                    {item.completed ? (
                      <span className="w-4 h-4 rounded-full bg-[var(--brand)] text-[var(--bg-surface)] flex items-center justify-center shrink-0">
                        <Check className="w-2.5 h-2.5" />
                      </span>
                    ) : (
                      <Circle className="w-4 h-4 text-muted/60 group-hover:text-crimson shrink-0 transition-colors" />
                    )}
                    <span
                      className={`text-sm truncate ${
                        item.completed ? "line-through text-muted" : "font-medium"
                      }`}
                    >
                      {item.title}
                    </span>
                  </span>
                  <span className="text-xs font-mono text-muted tabular-nums shrink-0">
                    {item.plannedMinutes}m
                  </span>
                </button>
              ))}
              {!loading && (data.planner?.items?.length ?? 0) === 0 && (
                <p className="py-4 text-sm text-muted">
                  {isEn
                    ? "No study tasks scheduled yet. Generate a 7-day plan in Study Planner."
                    : "आजको लक्ष्य खाली छ। अध्ययन तालिकाबाट स्वचालित ७-दिने योजना बनाउनुहोस्।"}
                </p>
              )}
            </div>
          </section>

          {/* 450-Mark Examination Ledger */}
          <section className="space-y-4">
            <div className="flex items-baseline justify-between pb-3 hairline-b">
              <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                {isEn ? "Official 450-Mark Exam Structure" : "आधिकारिक ४५० पूर्णङ्क परीक्षा संरचना"}
              </h2>
              <a
                href={data.syllabus?.version?.sourceUrl || "https://spsc.bagamati.gov.np/category/seventhlevel"}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium text-crimson hover:underline inline-flex items-center gap-1"
              >
                {isEn ? "Official PDF" : "आधिकारिक PDF"} <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>

            <div className="divide-y divide-[var(--border-color)]">
              {EXAM_ROWS.map((row) => (
                <Link
                  key={row.num}
                  href={row.href}
                  className="py-3.5 flex items-start justify-between gap-4 group hover:pl-1 transition-expo"
                >
                  <div className="flex items-baseline gap-3.5 min-w-0">
                    <span className="font-display italic text-base text-muted w-5 shrink-0">
                      {row.num}
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold group-hover:text-crimson transition-colors">
                        {isEn ? row.titleEn : row.titleNe}
                      </div>
                      <div className="text-xs text-muted mt-0.5">
                        {isEn ? row.metaEn : row.metaNe}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-mono font-semibold text-muted tabular-nums pt-0.5 shrink-0">
                    {row.marks}
                  </span>
                </Link>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column: Quiet AI Guidance + Live SPSC Notices */}
        <div className="lg:col-span-5 lg:pl-8 lg:border-l border-[var(--border-color)] space-y-10">
          <section className="space-y-4">
            <div className="flex items-baseline justify-between pb-3 hairline-b">
              <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                {isEn ? "Recommended Next Steps" : "व्यक्तिगत अध्ययन सुझाव"}
              </h2>
              <Link
                href="/analytics"
                className="text-xs font-medium text-muted hover:text-[var(--text-primary)] transition-colors"
              >
                {isEn ? "Analytics →" : "विश्लेषण →"}
              </Link>
            </div>
            <ul className="space-y-3 text-sm leading-relaxed">
              {(data.analytics?.recommendations ?? []).map((rec, i) => (
                <li key={i} className="flex items-start gap-2.5 text-muted">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-crimson)] mt-2 shrink-0" />
                  <span className="text-[var(--text-primary)]/90 text-[13px]">{rec}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2 flex flex-wrap gap-2 text-xs">
              <Link
                href="/laws"
                className="px-3.5 py-1.5 rounded-full border border-[var(--border-color)] font-medium hover:border-[var(--text-primary)] transition-colors"
              >
                {isEn ? "Federal & Bagmati Laws" : "ऐन-कानुन कोष"}
              </Link>
              <Link
                href="/mcq"
                className="px-3.5 py-1.5 rounded-full border border-[var(--border-color)] font-medium hover:border-[var(--text-primary)] transition-colors"
              >
                {isEn ? "Unlimited AI MCQs" : "असीमित MCQ"}
              </Link>
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex items-baseline justify-between pb-3 hairline-b">
              <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                {isEn ? "Official SPSC Notices & GK" : "आधिकारिक समसामयिक सूचना"}
              </h2>
              <Link
                href="/current-affairs"
                className="text-xs font-medium text-muted hover:text-[var(--text-primary)] transition-colors"
              >
                {isEn ? "View all →" : "सबै →"}
              </Link>
            </div>

            <div className="divide-y divide-[var(--border-color)]">
              {(data.affairs?.items ?? []).slice(0, 4).map((item) => (
                <div key={item.id} className="py-3.5 space-y-1">
                  <div className="text-[13px] font-medium leading-snug">
                    {isEn ? item.titleEn : item.titleNe}
                  </div>
                  <div className="flex items-center justify-between gap-2 text-[11px] text-muted">
                    <span className="truncate">{item.sourceName}</span>
                    <a
                      href={item.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-crimson inline-flex items-center gap-0.5 shrink-0 transition-colors"
                    >
                      {isEn ? "Source" : "स्रोत"} <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {data.affairs?.lastSync && (
              <div className="text-[11px] text-muted font-mono">
                {isEn ? "Last synced:" : "अन्तिम सिङ्क:"}{" "}
                {new Date(data.affairs.lastSync.syncedAt).toLocaleString()}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
