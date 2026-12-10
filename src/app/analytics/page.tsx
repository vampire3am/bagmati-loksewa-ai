"use client";

import React, { useEffect, useState } from "react";
import { BarChart3, TrendingUp, AlertTriangle, Award, Flame } from "lucide-react";
import { useApp } from "@/components/AppContext";

interface AnalyticsData {
  overview: {
    totalUnits: number;
    completedUnits: number;
    syllabusCompletionPct: number;
    totalMcqAttempts: number;
    mcqAccuracyPct: number;
    mockCount: number;
    avgMockScore: number;
    dueFlashcards: number;
    flashcardRetentionPct: number;
    totalStudyHours: number;
    streakDays: number;
  };
  subjects: {
    subjectArea: string;
    labelNe: string;
    labelEn: string;
    color: string;
    totalUnits: number;
    completedUnits: number;
    mcqAttempts: number;
    accuracyPct: number;
  }[];
  weakestSubjects: { labelNe: string; completedUnits: number; totalUnits: number }[];
  strongestSubjects: { labelNe: string; completedUnits: number; totalUnits: number }[];
  dailyTrend: { date: string; minutes: number }[];
  mockTrend: { date: string; score: number; accuracyPct: number }[];
  recommendations: string[];
}

export default function AnalyticsPage() {
  const { lang } = useApp();
  const [data, setData] = useState<AnalyticsData | null>(null);

  useEffect(() => {
    fetch("/api/analytics", { cache: "no-store" })
      .then((r) => r.json())
      .then(setData);
  }, []);

  if (!data) {
    return <div className="card-surface p-8 text-center text-muted">प्रगति विश्लेषण लोड हुँदैछ...</div>;
  }

  const ov = data.overview;
  const maxMins = Math.max(60, ...data.dailyTrend.map((d) => d.minutes));

  return (
    <div className="space-y-6">
      <div className="card-surface p-5 sm:p-6">
        <h1 className="heading-fluid font-extrabold flex items-center gap-2">
          <BarChart3 className="w-6 h-6 text-blue-700" />
          {lang === "en" ? "Performance Analytics & Readiness Dashboard" : "प्रगति विश्लेषण तथा परीक्षा तयारी ड्यासबोर्ड"}
        </h1>
        <p className="text-xs sm:text-sm text-muted mt-1">
          तपाईंको वास्तविक अध्ययन डेटा, MCQ शुद्धता, फ्ल्यासकार्ड धारण र विषयगत सबल/कमजोर क्षेत्रको विश्लेषण।
        </p>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {[
          { label: "पाठ्यक्रम पूरा", value: `${ov.syllabusCompletionPct}%`, sub: `${ov.completedUnits}/${ov.totalUnits} एकाइ` },
          { label: "MCQ शुद्धता", value: `${ov.mcqAccuracyPct}%`, sub: `${ov.totalMcqAttempts} अभ्यास` },
          { label: "नमुना परीक्षा", value: ov.mockCount, sub: `औसत अङ्क: ${ov.avgMockScore}` },
          { label: "फ्ल्यासकार्ड धारण", value: `${ov.flashcardRetentionPct}%`, sub: `बाँकी: ${ov.dueFlashcards}` },
          { label: "कुल अध्ययन", value: `${ov.totalStudyHours} घण्टा`, sub: "लग गरिएको समय" },
          { label: "अध्ययन स्ट्रीक", value: `${ov.streakDays} दिन`, sub: "निरन्तरता" },
        ].map((k) => (
          <div key={k.label} className="card-surface p-4 text-center">
            <div className="text-xl font-extrabold text-blue-900 dark:text-blue-400">{k.value}</div>
            <div className="text-xs font-bold mt-0.5">{k.label}</div>
            <div className="text-[11px] text-muted">{k.sub}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* 7-Day Study Time Bar Chart */}
        <div className="card-surface p-5 space-y-4">
          <h2 className="font-extrabold text-sm sm:text-base flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-emerald-600" />
            पछिल्लो ७ दिनको अध्ययन समय (मिनेटमा)
          </h2>
          <div className="flex items-end justify-between gap-2 h-44 pt-4">
            {data.dailyTrend.map((d) => {
              const pct = Math.max(6, Math.round((d.minutes / maxMins) * 100));
              return (
                <div key={d.date} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                  <span className="text-[10px] font-bold text-muted">{d.minutes}m</span>
                  <div
                    className="w-full max-w-[38px] rounded-t-lg bg-gradient-to-t from-blue-900 to-blue-500 transition-all"
                    style={{ height: `${pct}%` }}
                  />
                  <span className="text-[10px] font-mono text-muted">{d.date}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Strongest vs Weakest & Recommendations */}
        <div className="card-surface p-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900">
              <div className="text-xs font-bold text-emerald-800 dark:text-emerald-300 flex items-center gap-1">
                <Award className="w-4 h-4" /> सबल विषयहरू
              </div>
              <ul className="mt-2 space-y-1 text-xs">
                {data.strongestSubjects.map((s) => (
                  <li key={s.labelNe} className="flex justify-between gap-2">
                    <span className="truncate">{s.labelNe}</span>
                    <strong>{s.completedUnits}/{s.totalUnits}</strong>
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-3.5 rounded-xl bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900">
              <div className="text-xs font-bold text-rose-800 dark:text-rose-300 flex items-center gap-1">
                <AlertTriangle className="w-4 h-4" /> ध्यान दिनुपर्ने विषयहरू
              </div>
              <ul className="mt-2 space-y-1 text-xs">
                {data.weakestSubjects.map((s) => (
                  <li key={s.labelNe} className="flex justify-between gap-2">
                    <span className="truncate">{s.labelNe}</span>
                    <strong>{s.completedUnits}/{s.totalUnits}</strong>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-xs font-bold flex items-center gap-1">
              <Flame className="w-4 h-4 text-amber-500" /> कार्यमूलक सुझावहरू (Actionable Recommendations)
            </div>
            {data.recommendations.map((r, i) => (
              <div key={i} className="p-2.5 rounded-xl subtle-surface text-xs">
                {r}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Subject-wise Progress Bars */}
      <div className="card-surface p-5 space-y-3">
        <h2 className="font-extrabold text-sm sm:text-base">विषय क्षेत्र अनुसार पाठ्यक्रम प्रगति र MCQ शुद्धता</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {data.subjects.map((s) => {
            const pct = s.totalUnits > 0 ? Math.round((s.completedUnits / s.totalUnits) * 100) : 0;
            return (
              <div key={s.subjectArea} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold">{lang === "en" ? s.labelEn : s.labelNe}</span>
                  <span className="text-muted">
                    {s.completedUnits}/{s.totalUnits} एकाइ ({pct}%) • MCQ: {s.accuracyPct}%
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${Math.max(4, pct)}%`, backgroundColor: s.color }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
