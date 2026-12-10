"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  BadgeCheck,
  Bookmark,
  Bot,
  CheckCircle2,
  ExternalLink,
  Scale,
  Save,
} from "lucide-react";
import { useApp } from "@/components/AppContext";

interface TopicPayload {
  topic: {
    id: string;
    slug: string;
    unitId: string;
    unitCode: string;
    titleNe: string;
    titleEn: string;
    verificationStatus: string;
    isOfficialSyllabus: boolean;
    paper: { code: string; titleNe: string };
    section: { titleNe: string };
    subtopicsNe: string[];
    subtopicsEn: string[];
    content: {
      introduction: { ne: string; en: string };
      learningObjectives: { ne: string[]; en: string[] };
      detailedExplanation: { ne: string; en: string };
      definitions: { termNe: string; termEn: string; meaningNe: string; meaningEn: string }[];
      importantConcepts: { titleNe: string; titleEn: string; detailNe: string; detailEn: string }[];
      historicalBackground: { ne: string; en: string };
      constitutionalLegalProvisions: { provision: string; detailNe: string; detailEn: string }[];
      comparisonTables: { captionNe: string; captionEn: string; headers: string[]; rows: string[][] }[];
      nepalExamples: string[];
      bagmatiExamples: string[];
      advantagesDisadvantages: { advantagesNe: string[]; disadvantagesNe: string[] };
      challenges: string[];
      opportunities: string[];
      governmentInitiatives: string[];
      analyticalDiscussion: { ne: string; en: string };
      examNotes: string[];
      importantFacts: string[];
      shortQuestions: { qNe: string; qEn: string; marks: number; modelOutlineNe: string }[];
      longQuestions: { qNe: string; qEn: string; marks: number; modelOutlineNe: string }[];
      summary: { ne: string; en: string };
      revisionChecklist: string[];
      references: { label: string; url: string; retrievedDate: string }[];
    };
    mcqs: {
      id: string;
      questionNe: string;
      questionEn: string;
      options: { ne: string; en: string }[];
      correctIndex: number;
      explanationNe: string;
    }[];
    relatedLaws: { slug: string; titleNe: string; yearBS: string }[];
  };
  progress: { status: string; masteryPercent: number; revisionCount: number; notes: string };
  bookmarked: boolean;
}

export default function TextbookReaderPage() {
  const params = useParams<{ slug: string }>();
  const { lang } = useApp();
  const [data, setData] = useState<TopicPayload | null>(null);
  const [notes, setNotes] = useState("");
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});
  const [savingMsg, setSavingMsg] = useState("");
  const [aiStudyMode, setAiStudyMode] = useState<"deep_notes" | "ten_mark_solved" | "bagmati_examples" | "legal_breakdown" | "quick_revision">("deep_notes");
  const [aiStudyLoading, setAiStudyLoading] = useState(false);
  const [aiStudyContent, setAiStudyContent] = useState<{ text: string; provider: string } | null>(null);

  const generateDeepMaterial = async () => {
    if (!data || aiStudyLoading) return;
    setAiStudyLoading(true);
    try {
      const res = await fetch("/api/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "study_material",
          unitCode: data.topic.unitCode,
          topicTitle: `${data.topic.titleNe} (${data.topic.titleEn})`,
          focusMode: aiStudyMode,
          language: lang,
        }),
      });
      const j = await res.json();
      if (res.ok && j.content) {
        setAiStudyContent({ text: j.content, provider: j.provider });
      }
    } finally {
      setAiStudyLoading(false);
    }
  };

  useEffect(() => {
    if (!params?.slug) return;
    fetch(`/api/topics/${params.slug}`, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((res) => {
        if (res) {
          setData(res);
          setNotes(res.progress?.notes || "");
        }
      });
  }, [params?.slug]);

  if (!data) {
    return <div className="card-surface p-8 text-center text-muted">अध्याय लोड हुँदैछ...</div>;
  }

  const { topic, progress } = data;
  const c = topic.content;
  const bi = (ne: string, en: string) =>
    lang === "ne" ? ne : lang === "en" ? en : `${ne}\n\n${en}`;

  const updateProgress = async (status: string) => {
    setSavingMsg("सेभ हुँदैछ...");
    const res = await fetch("/api/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ unitId: topic.unitId, status, notes, minutesSpent: 15 }),
    });
    if (res.ok) {
      const updated = await res.json();
      setData((prev) => (prev ? { ...prev, progress: updated.progress } : prev));
      setSavingMsg("प्रगति सुरक्षित भयो ✓");
      setTimeout(() => setSavingMsg(""), 2500);
    }
  };

  const toggleBookmark = async () => {
    const res = await fetch("/api/bookmarks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ itemType: "TOPIC", itemId: topic.slug, label: `${topic.unitCode}: ${topic.titleNe}` }),
    });
    if (res.ok) {
      const j = await res.json();
      setData((prev) => (prev ? { ...prev, bookmarked: j.bookmarked } : prev));
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Breadcrumb & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/library" className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 dark:text-blue-400 hover:underline">
          <ArrowLeft className="w-4 h-4" /> पुस्तकालयमा फर्कनुहोस्
        </Link>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={toggleBookmark}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition ${
              data.bookmarked
                ? "bg-amber-500 text-white"
                : "subtle-surface hover:border-amber-500"
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" /> {data.bookmarked ? "बुकमार्क गरिएको" : "बुकमार्क"}
          </button>
          <Link
            href={`/tutor?unitId=${topic.unitId}&q=${encodeURIComponent(`यो विषय (${topic.titleNe}) मलाई सजिलो भाषामा बुझाइदिनुहोस् र १० अङ्कको नमुना उत्तर दिनुहोस्।`)}`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-900 text-white text-xs font-bold hover:bg-blue-800 transition"
          >
            <Bot className="w-3.5 h-3.5" /> AI ट्युटरलाई सोध्नुहोस्
          </Link>
        </div>
      </div>

      {/* Chapter Title Card */}
      <article className="card-surface p-5 sm:p-8 space-y-6">
        <header className="space-y-2 border-b border-[var(--border-color)] pb-5">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-mono font-bold px-2.5 py-0.5 rounded-md bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-300">
              {topic.unitCode}
            </span>
            <span className="text-muted">{topic.paper.titleNe}</span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-semibold">
              <BadgeCheck className="w-3.5 h-3.5" /> {topic.verificationStatus}
            </span>
          </div>
          <h1 className="heading-fluid font-extrabold">
            {lang === "en" ? topic.titleEn : topic.titleNe}
          </h1>
          {lang === "bilingual" && <div className="text-sm text-muted font-medium">{topic.titleEn}</div>}

          <div className="flex flex-wrap items-center gap-2 pt-3">
            {["IN_PROGRESS", "COMPLETED", "REVISED"].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => updateProgress(st)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                  progress.status === st
                    ? "bg-emerald-600 text-white"
                    : "subtle-surface hover:border-emerald-500"
                }`}
              >
                {st === "IN_PROGRESS" ? "अध्ययनरत" : st === "COMPLETED" ? "अध्ययन पूरा ✓" : "पुनरावलोकन पूरा ★"}
              </button>
            ))}
            {savingMsg && <span className="text-xs text-emerald-600 font-semibold">{savingMsg}</span>}
          </div>
        </header>

        {/* Unlimited Gemini Deep Study Material Generator */}
        <section className="p-4 rounded-xl subtle-surface border-l-4 border-[var(--accent-crimson)] space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div>
              <div className="font-bold text-sm">✨ असीमित विस्तृत अध्ययन सामग्री (Unlimited Gemini Deep Study Engine)</div>
              <div className="text-xs text-muted">
                यस अध्यायको गहिरो नोट, १० अङ्कका हल गरिएका नमुना उत्तर, बागमती केस स्टडी वा कानुनी विश्लेषण तुरुन्तै बनाउनुहोस्।
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <select
                value={aiStudyMode}
                onChange={(e) => setAiStudyMode(e.target.value as typeof aiStudyMode)}
                className="px-2.5 py-2 rounded-lg card-surface font-semibold"
              >
                <option value="deep_notes">विस्तृत पाठ्यपुस्तक नोट</option>
                <option value="ten_mark_solved">१० अङ्क हल गरिएका २ उत्तर</option>
                <option value="bagmati_examples">बागमती प्रदेश केस स्टडी</option>
                <option value="legal_breakdown">सङ्घीय र प्रदेश कानुन विश्लेषण</option>
                <option value="quick_revision">१-पाना द्रुत पुनरावलोकन</option>
              </select>
              <button
                type="button"
                onClick={generateDeepMaterial}
                disabled={aiStudyLoading}
                className="px-4 py-2 rounded-lg bg-[var(--brand)] text-[var(--bg-surface)] font-bold hover:opacity-90 disabled:opacity-50"
              >
                {aiStudyLoading ? "तयार हुँदैछ..." : "उत्पादन गर्नुहोस्"}
              </button>
            </div>
          </div>
          {aiStudyContent && (
            <div className="p-4 rounded-xl card-surface text-sm whitespace-pre-wrap leading-relaxed space-y-2">
              <div className="text-[11px] font-mono text-crimson">Generated by {aiStudyContent.provider}</div>
              <div>{aiStudyContent.text}</div>
            </div>
          )}
        </section>

        {/* 1. Introduction */}
        <section className="space-y-2">
          <h2 className="font-extrabold text-base text-blue-900 dark:text-blue-400">१. परिचय (Introduction)</h2>
          <p className="text-sm sm:text-base whitespace-pre-line">{bi(c.introduction.ne, c.introduction.en)}</p>
        </section>

        {/* 2. Learning Objectives */}
        <section className="p-4 rounded-xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200/70 dark:border-blue-900 space-y-2">
          <h2 className="font-extrabold text-sm text-blue-900 dark:text-blue-300">२. सिकाइ उद्देश्यहरू (Learning Objectives)</h2>
          <ul className="list-disc pl-5 text-sm space-y-1">
            {(lang === "en" ? c.learningObjectives.en : c.learningObjectives.ne).map((o, i) => (
              <li key={i}>{o}</li>
            ))}
          </ul>
        </section>

        {/* 3. Detailed Explanation */}
        <section className="space-y-2">
          <h2 className="font-extrabold text-base text-blue-900 dark:text-blue-400">३. विस्तृत व्याख्या (Detailed Explanation)</h2>
          <p className="text-sm sm:text-base whitespace-pre-line leading-relaxed">
            {bi(c.detailedExplanation.ne, c.detailedExplanation.en)}
          </p>
        </section>

        {/* 4. Definitions & Important Concepts */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl subtle-surface space-y-2">
            <h3 className="font-bold text-sm">४. प्रमुख परिभाषाहरू (Definitions)</h3>
            {c.definitions.map((d, i) => (
              <div key={i} className="text-xs sm:text-sm">
                <strong>{lang === "en" ? d.termEn : d.termNe}:</strong>{" "}
                {lang === "en" ? d.meaningEn : d.meaningNe}
              </div>
            ))}
          </div>
          <div className="p-4 rounded-xl subtle-surface space-y-2">
            <h3 className="font-bold text-sm">५. ऐतिहासिक पृष्ठभूमि (Historical Background)</h3>
            <p className="text-xs sm:text-sm">{lang === "en" ? c.historicalBackground.en : c.historicalBackground.ne}</p>
          </div>
        </section>

        {/* 6. Official Subtopics & Key Concepts */}
        <section className="space-y-2">
          <h2 className="font-extrabold text-base text-blue-900 dark:text-blue-400">६. पाठ्यक्रमका मुख्य अवधारणाहरू (Key Concepts)</h2>
          <div className="space-y-2">
            {c.importantConcepts.map((ic, i) => (
              <div key={i} className="p-3.5 rounded-xl subtle-surface text-sm">
                <div className="font-bold text-xs text-rose-700 dark:text-rose-400">
                  {lang === "en" ? ic.titleEn : ic.titleNe}
                </div>
                <div className="mt-1">{lang === "en" ? ic.detailEn : ic.detailNe}</div>
              </div>
            ))}
          </div>
        </section>

        {/* 7. Constitutional & Legal Provisions */}
        <section className="space-y-2">
          <h2 className="font-extrabold text-base text-blue-900 dark:text-blue-400 flex items-center gap-2">
            <Scale className="w-4 h-4" /> ७. संवैधानिक तथा कानुनी व्यवस्था (Constitutional & Legal Provisions)
          </h2>
          <div className="space-y-2">
            {c.constitutionalLegalProvisions.map((p, i) => (
              <div key={i} className="p-3.5 rounded-xl border-l-4 border-rose-600 subtle-surface text-sm">
                <div className="font-bold">{p.provision}</div>
                <div className="text-xs sm:text-sm text-muted mt-0.5">
                  {lang === "en" ? p.detailEn : p.detailNe}
                </div>
              </div>
            ))}
          </div>
          {topic.relatedLaws.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-2">
              {topic.relatedLaws.map((law) => (
                <Link
                  key={law.slug}
                  href="/laws"
                  className="text-xs font-bold px-3 py-1 rounded-full bg-rose-50 text-rose-800 dark:bg-rose-950 dark:text-rose-300"
                >
                  ⚖️ {law.titleNe}
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* 8. Comparison Tables */}
        {c.comparisonTables.map((tbl, idx) => (
          <section key={idx} className="space-y-2">
            <h2 className="font-extrabold text-base text-blue-900 dark:text-blue-400">
              ८. तालिका तथा तुलना: {lang === "en" ? tbl.captionEn : tbl.captionNe}
            </h2>
            <div className="overflow-x-auto rounded-xl border border-[var(--border-color)]">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-blue-950 text-white">
                  <tr>
                    {tbl.headers.map((h, i) => (
                      <th key={i} className="p-3 font-bold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tbl.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="border-t border-[var(--border-color)] even:bg-slate-50/50 dark:even:bg-slate-800/30">
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} className="p-3 align-top">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ))}

        {/* 9. Nepal & Bagmati Province Real-World Examples */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 space-y-2">
            <h3 className="font-bold text-sm text-emerald-900 dark:text-emerald-300">९. नेपालका व्यावहारिक उदाहरण</h3>
            <ul className="list-disc pl-5 text-xs sm:text-sm space-y-1">
              {c.nepalExamples.map((e, i) => <li key={i}>{e}</li>)}
            </ul>
          </div>
          <div className="p-4 rounded-xl bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900 space-y-2">
            <h3 className="font-bold text-sm text-rose-900 dark:text-rose-300">१०. बागमती प्रदेश विशेष उदाहरण</h3>
            <ul className="list-disc pl-5 text-xs sm:text-sm space-y-1">
              {c.bagmatiExamples.map((e, i) => <li key={i}>{e}</li>)}
            </ul>
          </div>
        </section>

        {/* 10. Pros/Cons, Challenges, Opportunities & Gov Initiatives */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="p-4 rounded-xl subtle-surface space-y-1.5">
            <h3 className="font-bold">सबल पक्ष (Advantages)</h3>
            <ul className="list-disc pl-5 space-y-1">{c.advantagesDisadvantages.advantagesNe.map((a, i) => <li key={i}>{a}</li>)}</ul>
            <h3 className="font-bold pt-2">सीमा/चुनौती (Challenges)</h3>
            <ul className="list-disc pl-5 space-y-1">{c.challenges.map((a, i) => <li key={i}>{a}</li>)}</ul>
          </div>
          <div className="p-4 rounded-xl subtle-surface space-y-1.5">
            <h3 className="font-bold">अवसरहरू (Opportunities)</h3>
            <ul className="list-disc pl-5 space-y-1">{c.opportunities.map((a, i) => <li key={i}>{a}</li>)}</ul>
            <h3 className="font-bold pt-2">सरकारी पहल (Government Initiatives)</h3>
            <ul className="list-disc pl-5 space-y-1">{c.governmentInitiatives.map((a, i) => <li key={i}>{a}</li>)}</ul>
          </div>
        </section>

        {/* 11. Analytical Discussion & Exam-Oriented Notes */}
        <section className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-900 space-y-3">
          <h2 className="font-extrabold text-sm text-amber-900 dark:text-amber-300">
            ११. विश्लेषणात्मक छलफल र परीक्षा केन्द्रित टिपोट (Exam-Oriented Notes)
          </h2>
          <p className="text-xs sm:text-sm">{lang === "en" ? c.analyticalDiscussion.en : c.analyticalDiscussion.ne}</p>
          <ul className="list-disc pl-5 text-xs sm:text-sm space-y-1">
            {c.examNotes.map((n, i) => <li key={i}>{n}</li>)}
          </ul>
          <div className="pt-2 border-t border-amber-200/60 dark:border-amber-800/50">
            <div className="font-bold text-xs mb-1">महत्वपूर्ण तथ्यहरू (Important Facts):</div>
            <ul className="list-disc pl-5 text-xs space-y-1">
              {c.importantFacts.map((f, i) => <li key={i}>{f}</li>)}
            </ul>
          </div>
        </section>

        {/* 12. Subjective Short & Long Practice Questions */}
        <section className="space-y-3">
          <h2 className="font-extrabold text-base text-blue-900 dark:text-blue-400">
            १२. सम्भावित विषयगत प्रश्नोत्तर ढाँचा (५ र १० अङ्क)
          </h2>
          {[...c.shortQuestions, ...c.longQuestions].map((sq, i) => (
            <div key={i} className="p-4 rounded-xl subtle-surface space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-300">
                  {sq.marks} अङ्क
                </span>
                <Link href="/mock-exam" className="text-xs font-bold text-rose-700 dark:text-rose-400 hover:underline">
                  उत्तर लेखेर AI मूल्याङ्कन गर्नुहोस् →
                </Link>
              </div>
              <div className="font-bold text-sm">{lang === "en" ? sq.qEn : sq.qNe}</div>
              <div className="text-xs text-muted">
                <strong>उत्तर ढाँचा:</strong> {sq.modelOutlineNe}
              </div>
            </div>
          ))}
        </section>

        {/* 13. Inline Chapter MCQs */}
        {topic.mcqs.length > 0 && (
          <section className="space-y-3">
            <h2 className="font-extrabold text-base text-blue-900 dark:text-blue-400">
              १३. अध्याय अभ्यास MCQ ({topic.mcqs.length})
            </h2>
            {topic.mcqs.map((q) => {
              const chosen = mcqAnswers[q.id];
              return (
                <div key={q.id} className="p-4 rounded-xl subtle-surface space-y-2.5">
                  <div className="font-bold text-sm">{lang === "en" ? q.questionEn : q.questionNe}</div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt, idx) => {
                      const isSelected = chosen === idx;
                      const isCorrect = idx === q.correctIndex;
                      let cls = "border-[var(--border-color)] hover:border-blue-500";
                      if (chosen !== undefined) {
                        if (isCorrect) cls = "border-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 font-bold";
                        else if (isSelected) cls = "border-rose-600 bg-rose-50 dark:bg-rose-950/50";
                      }
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setMcqAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                          className={`p-2.5 rounded-lg border text-left text-xs sm:text-sm transition ${cls}`}
                        >
                          {String.fromCharCode(65 + idx)}. {lang === "en" ? opt.en : opt.ne}
                        </button>
                      );
                    })}
                  </div>
                  {chosen !== undefined && (
                    <div className="text-xs p-2.5 rounded-lg bg-blue-50 dark:bg-blue-950/40">
                      <strong>व्याख्या:</strong> {q.explanationNe}
                    </div>
                  )}
                </div>
              );
            })}
          </section>
        )}

        {/* 14. Summary, Revision Checklist & Personal Notes */}
        <section className="space-y-4 pt-4 border-t border-[var(--border-color)]">
          <div>
            <h2 className="font-extrabold text-base text-blue-900 dark:text-blue-400">१४. सारांश (Summary)</h2>
            <p className="text-sm mt-1">{lang === "en" ? c.summary.en : c.summary.ne}</p>
          </div>

          <div className="p-4 rounded-xl subtle-surface space-y-2">
            <h3 className="font-bold text-sm">पुनरावलोकन जाँचसूची (Revision Checklist)</h3>
            {c.revisionChecklist.map((item, idx) => (
              <label key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(checkedItems[idx])}
                  onChange={() => setCheckedItems((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                  className="w-4 h-4 rounded"
                />
                <span className={checkedItems[idx] ? "line-through text-muted" : ""}>{item}</span>
              </label>
            ))}
          </div>

          <div className="space-y-2">
            <label className="font-bold text-sm block">मेरो व्यक्तिगत नोट (Personal Revision Notes)</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              placeholder="यो अध्यायका मुख्य धारा, तथ्य वा स्मरण सूत्र यहाँ लेखेर सुरक्षित गर्नुहोस्..."
              className="w-full p-3 rounded-xl subtle-surface text-sm"
            />
            <button
              type="button"
              onClick={() => updateProgress(progress.status === "NOT_STARTED" ? "IN_PROGRESS" : progress.status)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-900 text-white text-xs font-bold hover:bg-blue-800 transition"
            >
              <Save className="w-3.5 h-3.5" /> नोट सुरक्षित गर्नुहोस्
            </button>
          </div>

          {/* References */}
          <div className="pt-3 border-t border-[var(--border-color)] space-y-1.5">
            <h3 className="font-bold text-xs uppercase tracking-wider text-muted">सन्दर्भ स्रोतहरू (Verified References)</h3>
            {c.references.map((ref, idx) => (
              <div key={idx} className="text-xs flex items-center justify-between gap-2">
                <a href={ref.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1">
                  {ref.label} <ExternalLink className="w-3 h-3" />
                </a>
                <span className="text-muted text-[11px] shrink-0">Retrieved: {ref.retrievedDate}</span>
              </div>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}
