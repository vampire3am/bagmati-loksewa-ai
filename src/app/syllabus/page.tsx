"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Circle,
  Clock,
  ExternalLink,
  BookOpen,
  ChevronDown,
  ChevronUp,
  BadgeCheck,
} from "lucide-react";
import { useApp } from "@/components/AppContext";

interface SyllabusUnit {
  id: string;
  code: string;
  subjectArea: string;
  titleNe: string;
  titleEn: string;
  subtopicsNe: string[];
  subtopicsEn: string[];
  isOfficialSyllabus: boolean;
  textbookTopic: { slug: string; verificationStatus: string } | null;
  _count: { mcqQuestions: number; flashcards: number };
  progress: { status: string; masteryPercent: number; revisionCount: number };
}

interface SyllabusPaper {
  id: string;
  paperNumber: number;
  code: string;
  phase: string;
  titleNe: string;
  titleEn: string;
  fullMarks: number;
  passMarks: number;
  durationMinutes: number;
  questionFormatNe: string;
  questionFormatEn: string;
  negativeMarkingPct: number;
  sections: {
    id: string;
    code: string;
    titleNe: string;
    titleEn: string;
    marks: number;
    questionCount: number;
    units: SyllabusUnit[];
  }[];
}

export default function SyllabusPage() {
  const { lang } = useApp();
  const [data, setData] = useState<{
    version: {
      titleNe: string;
      titleEn: string;
      effectiveDateBS: string;
      sourceUrl: string;
      portalPageUrl: string;
      notesNe: string;
      notesEn: string;
      papers: SyllabusPaper[];
    };
    summary: {
      totalPapers: number;
      totalSubjects: number;
      totalUnits: number;
      completedUnits: number;
      inProgressUnits: number;
      revisedUnits: number;
      remainingUnits: number;
      completionPct: number;
      textbookCoveragePct: number;
      humanVerifiedUnits: number;
      unitsWithMcqs: number;
    };
  } | null>(null);
  const [openPapers, setOpenPapers] = useState<Record<string, boolean>>({
    "PAPER-1-AAT": true,
    "PAPER-2-GOV": true,
  });

  const load = async () => {
    const res = await fetch("/api/syllabus", { cache: "no-store" });
    if (res.ok) setData(await res.json());
  };

  useEffect(() => {
    load();
  }, []);

  const cycleStatus = async (unit: SyllabusUnit) => {
    const next =
      unit.progress.status === "NOT_STARTED"
        ? "IN_PROGRESS"
        : unit.progress.status === "IN_PROGRESS"
        ? "COMPLETED"
        : unit.progress.status === "COMPLETED"
        ? "REVISED"
        : "NOT_STARTED";
    await fetch("/api/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ unitId: unit.id, status: next }),
    });
    load();
  };

  if (!data) {
    return <div className="card-surface p-8 text-center text-muted">आधिकारिक पाठ्यक्रम लोड हुँदैछ...</div>;
  }

  const { version, summary } = data;

  return (
    <div className="space-y-6">
      {/* Header & Official Source Attribution */}
      <div className="card-surface p-5 sm:p-6">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-2.5 py-1 rounded-full">
              <BadgeCheck className="w-4 h-4" />
              <span>आधिकारिक प्रमाणित पाठ्यक्रम • लागू मिति: {version.effectiveDateBS}</span>
            </div>
            <h1 className="heading-fluid font-extrabold">
              {lang === "en" ? version.titleEn : version.titleNe}
            </h1>
            <p className="text-xs sm:text-sm text-muted">
              {lang === "en" ? version.notesEn : version.notesNe}
            </p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <a
              href={version.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-700 hover:bg-rose-600 text-white text-xs font-bold transition"
            >
              आधिकारिक PDF डाउनलोड <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href={version.portalPageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl subtle-surface text-xs font-bold hover:border-blue-500 transition"
            >
              SPSC पोर्टल <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Syllabus Coverage Dashboard */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {[
          { label: "कुल पत्र/चरण", value: summary.totalPapers },
          { label: "विषय क्षेत्र", value: summary.totalSubjects },
          { label: "कुल एकाइ", value: summary.totalUnits },
          { label: "पूरा एकाइ", value: `${summary.completedUnits} (${summary.completionPct}%)` },
          { label: "बाँकी एकाइ", value: summary.remainingUnits },
          { label: "पुनरावलोकन (Revised)", value: summary.revisedUnits },
        ].map((kpi) => (
          <div key={kpi.label} className="card-surface p-3.5 text-center">
            <div className="text-xl font-extrabold text-blue-900 dark:text-blue-400">{kpi.value}</div>
            <div className="text-[11px] text-muted mt-0.5">{kpi.label}</div>
          </div>
        ))}
      </div>

      {/* Paper-by-Paper Official Hierarchy */}
      <div className="space-y-4">
        {version.papers.map((paper) => {
          const isOpen = Boolean(openPapers[paper.code]);
          return (
            <div key={paper.id} className="card-surface overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenPapers((prev) => ({ ...prev, [paper.code]: !isOpen }))}
                className="w-full p-4 sm:p-5 flex items-center justify-between gap-4 text-left hover:bg-slate-100/60 dark:hover:bg-slate-800/40 transition"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-300">
                      {paper.code}
                    </span>
                    <span className="text-xs font-semibold text-rose-700 dark:text-rose-400">
                      पूर्णङ्क: {paper.fullMarks} • उत्तीर्णङ्क: {paper.passMarks} • समय: {paper.durationMinutes} मिनेट
                    </span>
                    {paper.negativeMarkingPct > 0 && (
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300">
                        -{paper.negativeMarkingPct}% Negative Marking
                      </span>
                    )}
                  </div>
                  <h2 className="font-extrabold text-base sm:text-lg">
                    {lang === "en" ? paper.titleEn : paper.titleNe}
                  </h2>
                  <div className="text-xs text-muted">
                    {lang === "en" ? paper.questionFormatEn : paper.questionFormatNe}
                  </div>
                </div>
                {isOpen ? <ChevronUp className="w-5 h-5 shrink-0" /> : <ChevronDown className="w-5 h-5 shrink-0" />}
              </button>

              {isOpen && (
                <div className="border-t border-[var(--border-color)] p-4 sm:p-5 space-y-5">
                  {paper.sections.map((section) => (
                    <div key={section.id} className="space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-1.5 border-b border-[var(--border-color)]">
                        <h3 className="font-bold text-sm sm:text-base text-blue-900 dark:text-blue-300">
                          {lang === "en" ? section.titleEn : section.titleNe}
                        </h3>
                        <span className="text-xs font-semibold text-muted">
                          {section.marks} अङ्क ({section.questionCount} प्रश्न)
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {section.units.map((unit) => {
                          const st = unit.progress.status;
                          return (
                            <div
                              key={unit.id}
                              className="p-3.5 rounded-xl subtle-surface flex flex-col justify-between gap-3"
                            >
                              <div>
                                <div className="flex items-start justify-between gap-2">
                                  <div className="flex items-center gap-2">
                                    <button
                                      type="button"
                                      onClick={() => cycleStatus(unit)}
                                      title="Click to cycle study status"
                                      className="shrink-0 mt-0.5"
                                    >
                                      {st === "COMPLETED" || st === "REVISED" ? (
                                        <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                                      ) : st === "IN_PROGRESS" ? (
                                        <Clock className="w-5 h-5 text-amber-500" />
                                      ) : (
                                        <Circle className="w-5 h-5 text-slate-400" />
                                      )}
                                    </button>
                                    <div>
                                      <span className="text-[10px] font-mono font-bold text-muted">
                                        {unit.code}
                                      </span>
                                      <div className="font-bold text-sm leading-snug">
                                        {lang === "en" ? unit.titleEn : unit.titleNe}
                                      </div>
                                    </div>
                                  </div>
                                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-800 shrink-0">
                                    {st === "REVISED"
                                      ? "Revised"
                                      : st === "COMPLETED"
                                      ? "Done"
                                      : st === "IN_PROGRESS"
                                      ? "Studying"
                                      : "Pending"}
                                  </span>
                                </div>
                                <ul className="mt-2 space-y-1 text-xs text-muted list-disc pl-5">
                                  {(lang === "en" ? unit.subtopicsEn : unit.subtopicsNe)
                                    .slice(0, 2)
                                    .map((sub, idx) => (
                                      <li key={idx} className="line-clamp-2">
                                        {sub}
                                      </li>
                                    ))}
                                </ul>
                              </div>

                              <div className="flex items-center justify-between pt-2 border-t border-[var(--border-color)] text-xs">
                                <span className="text-muted">
                                  MCQ: {unit._count.mcqQuestions} • Cards: {unit._count.flashcards}
                                </span>
                                {unit.textbookTopic && (
                                  <Link
                                    href={`/library/${unit.textbookTopic.slug}`}
                                    className="inline-flex items-center gap-1 font-bold text-blue-700 dark:text-blue-400 hover:underline"
                                  >
                                    <BookOpen className="w-3.5 h-3.5" />
                                    {lang === "en" ? "Open Chapter" : "अध्याय पढ्नुहोस्"}
                                  </Link>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
