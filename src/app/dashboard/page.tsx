"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Bot,
  CheckCircle2,
  ClipboardCheck,
  Flame,
  Layers,
  Newspaper,
  Scale,
  ArrowRight,
  Clock,
  Target,
  Award,
  ExternalLink,
} from "lucide-react";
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
    items: { id: string; titleNe: string; titleEn: string; sourceName: string; sourceUrl: string; publishedDate: string; category: string }[];
    lastSync: { syncedAt: string; status: string } | null;
  } | null;
}

export default function HomeDashboard() {
  const { lang, user } = useApp();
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

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-950 via-blue-900 to-rose-900 text-white p-5 sm:p-7 shadow-lg">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-1 rounded-full bg-white/15 backdrop-blur-xs border border-white/20">
              <span>प्रदेश लोक सेवा आयोग, बागमती प्रदेश</span>
              <span>•</span>
              <span>पाठ्यक्रम लागू: {data.syllabus?.version?.effectiveDateBS ?? "२०७९/०८/११"}</span>
            </div>
            <h1 className="heading-fluid font-extrabold tracking-tight">
              {lang === "en"
                ? `Namaste, ${user?.name?.split(" ")[0] || "Officer Aspirant"} — Section Officer (7th Level) Prep`
                : `नमस्ते, ${user?.name?.split(" ")[0] || "परीक्षार्थी"} — अधिकृत सातौँ तह (शाखा अधिकृत) तयारी`}
            </h1>
            <p className="text-sm sm:text-base text-blue-100 leading-relaxed">
              {lang === "en"
                ? "Complete verified preparation ecosystem: 450-mark Integrated Exam Plan, 101 official syllabus chapters, Nepal & Bagmati laws, RAG AI Tutor, SM-2 Flashcards, and Exam Simulator."
                : "प्रशासन सेवा (सामान्य प्रशासन समूह) को ४५० पूर्णङ्कको एकीकृत परीक्षा योजनामा आधारित सम्पूर्ण डिजिटल पाठ्यपुस्तक, बागमती ऐन-कानुन, AI व्यक्तिगत ट्युटर, MCQ र नमुना परीक्षा प्रणाली।"}
            </p>
            <div className="flex flex-wrap gap-2.5 pt-2">
              <Link
                href="/syllabus"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white text-blue-950 font-bold text-sm hover:bg-blue-50 transition shadow-xs"
              >
                <BookOpen className="w-4 h-4" />
                {lang === "en" ? "Explore Official Syllabus" : "आधिकारिक पाठ्यक्रम हेर्नुहोस्"}
              </Link>
              <Link
                href="/tutor"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-sm transition shadow-xs"
              >
                <Bot className="w-4 h-4" />
                {lang === "en" ? "Ask AI Tutor" : "AI ट्युटरलाई सोध्नुहोस्"}
              </Link>
              <Link
                href="/mock-exam"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white font-semibold text-sm border border-white/25 transition"
              >
                <ClipboardCheck className="w-4 h-4" />
                {lang === "en" ? "Start Mock Exam" : "नमुना परीक्षा दिनुहोस्"}
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 shrink-0 min-w-[230px]">
            <div className="rounded-xl bg-white/10 border border-white/20 p-3.5 text-center backdrop-blur-xs">
              <div className="text-2xl font-extrabold">{data.planner?.daysRemaining ?? 75}</div>
              <div className="text-[11px] text-blue-100">
                {lang === "en" ? "Days to Exam" : "परीक्षा बाँकी दिन"}
              </div>
            </div>
            <div className="rounded-xl bg-white/10 border border-white/20 p-3.5 text-center backdrop-blur-xs">
              <div className="text-2xl font-extrabold flex items-center justify-center gap-1">
                <Flame className="w-5 h-5 text-amber-300" />
                {ov?.streakDays ?? user?.streakDays ?? 7}
              </div>
              <div className="text-[11px] text-blue-100">
                {lang === "en" ? "Day Streak" : "निरन्तर अध्ययन दिन"}
              </div>
            </div>
            <div className="col-span-2 rounded-xl bg-white/10 border border-white/20 p-3 text-center">
              <div className="text-xs text-blue-100">
                {lang === "en" ? "Integrated Exam Total" : "एकीकृत परीक्षा पूर्णङ्क"}
              </div>
              <div className="text-sm font-bold text-amber-200 mt-0.5">
                प्रथम १०० + द्वितीय–चौथो ३०० + अन्तिम ५० = ४५० अङ्क
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Metrics Row */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="card-surface p-4">
          <div className="flex items-center justify-between text-xs text-muted font-medium">
            <span>{lang === "en" ? "Syllabus Mastery" : "पाठ्यक्रम प्रगति"}</span>
            <Target className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-extrabold mt-1.5">
            {loading ? "..." : `${summary?.completedUnits ?? 0}/${summary?.totalUnits ?? 101}`}
          </div>
          <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 mt-2 overflow-hidden">
            <div
              className="h-full bg-blue-600 rounded-full transition-all"
              style={{ width: `${summary?.completionPct ?? 0}%` }}
            />
          </div>
          <div className="text-[11px] text-muted mt-1">
            {summary?.completionPct ?? 0}% पूरा • {summary?.textbookCoveragePct ?? 100}% पाठ्यपुस्तक उपलब्ध
          </div>
        </div>

        <div className="card-surface p-4">
          <div className="flex items-center justify-between text-xs text-muted font-medium">
            <span>{lang === "en" ? "MCQ Accuracy" : "MCQ शुद्धता"}</span>
            <Award className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-extrabold mt-1.5">
            {loading ? "..." : `${ov?.mcqAccuracyPct ?? 0}%`}
          </div>
          <div className="text-[11px] text-muted mt-2">
            {ov?.totalMcqAttempts ?? 0} प्रश्न अभ्यास • २०% नेगेटिभ मार्किङ नियम
          </div>
        </div>

        <div className="card-surface p-4">
          <div className="flex items-center justify-between text-xs text-muted font-medium">
            <span>{lang === "en" ? "Due Flashcards" : "बाँकी फ्ल्यासकार्ड"}</span>
            <Layers className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-2xl font-extrabold mt-1.5">
            {loading ? "..." : ov?.dueFlashcards ?? 15}
          </div>
          <Link href="/flashcards" className="text-[11px] font-semibold text-blue-600 dark:text-blue-400 mt-2 inline-flex items-center gap-1 hover:underline">
            SM-2 पुनरावलोकन सुरु <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        <div className="card-surface p-4">
          <div className="flex items-center justify-between text-xs text-muted font-medium">
            <span>{lang === "en" ? "Study Time Logged" : "कुल अध्ययन समय"}</span>
            <Clock className="w-4 h-4 text-rose-600" />
          </div>
          <div className="text-2xl font-extrabold mt-1.5">
            {loading ? "..." : `${ov?.totalStudyHours ?? 0} घण्टा`}
          </div>
          <Link href="/analytics" className="text-[11px] font-semibold text-blue-600 dark:text-blue-400 mt-2 inline-flex items-center gap-1 hover:underline">
            विस्तृत विश्लेषण हेर्नुहोस् <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </section>

      {/* Main 2-Column Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Today's Study Plan + Quick Modules */}
        <div className="lg:col-span-2 space-y-5">
          <div className="card-surface p-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-bold text-base">
                {lang === "en" ? "Today's Study Targets" : "आजका अध्ययन लक्ष्यहरू"}
              </h2>
              <Link href="/planner" className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline">
                {lang === "en" ? "Manage Plan →" : "पूर्ण तालिका →"}
              </Link>
            </div>
            <div className="space-y-2">
              {(data.planner?.items ?? []).slice(0, 5).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleTask(item.id)}
                  className="w-full text-left flex items-center justify-between gap-3 p-3 rounded-xl subtle-surface hover:border-blue-400 transition"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <CheckCircle2
                      className={`w-5 h-5 shrink-0 ${
                        item.completed ? "text-emerald-600" : "text-slate-400"
                      }`}
                    />
                    <span className={`text-sm truncate ${item.completed ? "line-through text-muted" : "font-medium"}`}>
                      {item.title}
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300 shrink-0">
                    {item.plannedMinutes} मिनेट
                  </span>
                </button>
              ))}
              {!loading && (data.planner?.items?.length ?? 0) === 0 && (
                <p className="text-sm text-muted">कुनै लक्ष्य थपिएको छैन। अध्ययन तालिका पृष्ठबाट स्वचालित योजना बनाउनुहोस्।</p>
              )}
            </div>
          </div>

          {/* Official 4-Paper + Final Phase Exam Architecture */}
          <div className="card-surface p-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-bold text-base">
                {lang === "en" ? "Bagmati 7th Level Official Exam Architecture (450 Marks)" : "बागमती अधिकृत सातौँ तह आधिकारिक परीक्षा संरचना (४५० अङ्क)"}
              </h2>
              <a
                href={data.syllabus?.version?.sourceUrl || "https://spsc.bagamati.gov.np/category/seventhlevel"}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-rose-700 dark:text-rose-400 inline-flex items-center gap-1 hover:underline"
              >
                आधिकारिक PDF <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { badge: "प्रथम चरण (वस्तुगत)", title: "प्रथम पत्र: प्रशासनिक अभिरुचि (AAT)", detail: "१०० प्रश्न × १ अङ्क • ९० मिनेट • २०% नेगेटिभ मार्किङ • १००% अङ्क दोस्रो चरणमा जोडिने", href: "/mcq" },
                { badge: "द्वितीय चरण (विषयगत)", title: "द्वितीय पत्र: शासन प्रणाली", detail: "१० प्रश्न × १० अङ्क • ३ घण्टा • संविधान, कानुन, सुशासन, नीति र जनशक्ति", href: "/library" },
                { badge: "द्वितीय चरण (विषयगत)", title: "तृतीय पत्र: समसामयिक विषयहरू", detail: "१० प्रश्न × १० अङ्क • ३ घण्टा • सामाजिक, आर्थिक-वाणिज्य, वातावरण र विकास", href: "/library" },
                { badge: "द्वितीय चरण (विषयगत)", title: "चौथो पत्र: सेवा सम्बन्धी (सामान्य प्रशासन)", detail: "१० प्रश्न × १० अङ्क • ३ घण्टा • कार्यालय, बागमती निकाय/ऐन र आर्थिक प्रशासन", href: "/laws" },
              ].map((card) => (
                <Link key={card.title} href={card.href} className="p-3.5 rounded-xl subtle-surface hover:border-blue-500 transition block">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-rose-700 dark:text-rose-400">
                    {card.badge}
                  </span>
                  <div className="font-bold text-sm mt-1">{card.title}</div>
                  <div className="text-xs text-muted mt-1">{card.detail}</div>
                </Link>
              ))}
            </div>
            <div className="mt-3 p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 text-xs">
              <strong>अन्तिम चरण (५० अङ्क):</strong> सूचना प्रविधि सीप परीक्षण (१० अङ्क — २० मिनेट, Traditional Unicode टाइपिङ २५+ WPM) + सामूहिक परीक्षण (१० अङ्क — ३० मिनेट) + व्यक्तिगत अन्तर्वार्ता (३० अङ्क)।
            </div>
          </div>
        </div>

        {/* Right Rail: AI Recommendations + Live Official Current Affairs */}
        <div className="space-y-5">
          <div className="card-surface p-5">
            <h2 className="font-bold text-base mb-3 flex items-center gap-2">
              <Bot className="w-4 h-4 text-blue-600" />
              {lang === "en" ? "Smart Study Recommendations" : "तपाईंका लागि व्यक्तिगत सुझाव"}
            </h2>
            <ul className="space-y-2.5 text-xs">
              {(data.analytics?.recommendations ?? []).map((rec, i) => (
                <li key={i} className="p-2.5 rounded-xl subtle-surface leading-relaxed">
                  {rec}
                </li>
              ))}
            </ul>
            <div className="grid grid-cols-2 gap-2 mt-4">
              <Link href="/laws" className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl subtle-surface text-xs font-bold hover:border-blue-500 transition">
                <Scale className="w-3.5 h-3.5 text-rose-600" /> ऐन-कानुन कोष
              </Link>
              <Link href="/tutor" className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-blue-900 text-white text-xs font-bold hover:bg-blue-800 transition">
                <Bot className="w-3.5 h-3.5" /> AI ट्युटर
              </Link>
            </div>
          </div>

          <div className="card-surface p-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-bold text-base flex items-center gap-2">
                <Newspaper className="w-4 h-4 text-emerald-600" />
                {lang === "en" ? "Official Updates & GK" : "आधिकारिक समसामयिक"}
              </h2>
              <Link href="/current-affairs" className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline">
                सबै →
              </Link>
            </div>
            <div className="space-y-3">
              {(data.affairs?.items ?? []).slice(0, 3).map((item) => (
                <div key={item.id} className="pb-3 border-b last:border-b-0 border-[var(--border-color)]">
                  <div className="text-xs font-bold leading-snug">
                    {lang === "en" ? item.titleEn : item.titleNe}
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-muted mt-1">
                    <span>{item.sourceName}</span>
                    <a
                      href={item.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      स्रोत ↗
                    </a>
                  </div>
                </div>
              ))}
            </div>
            {data.affairs?.lastSync && (
              <div className="mt-3 text-[10px] text-muted">
                अन्तिम प्रमाणित सिङ्क: {new Date(data.affairs.lastSync.syncedAt).toLocaleString()}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
