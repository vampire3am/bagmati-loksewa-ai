"use client";

import React, { useEffect, useState } from "react";
import { ShieldCheck, Upload, Plus, CheckCircle2, RefreshCw, Sliders } from "lucide-react";

interface AdminData {
  stats: {
    totalTopics: number;
    mcqCount: number;
    flashcardCount: number;
    lawCount: number;
    chunkCount: number;
    userCount: number;
    statusCounts: { DRAFT: number; AI_REVIEWED: number; HUMAN_VERIFIED: number; PUBLISHED: number };
  };
  examRules: { paper1NegativeMarkingPct: number; paper1PassMarks?: number; paper1DurationMinutes?: number };
  completenessReport: {
    id: string;
    slug: string;
    unitCode: string;
    paperCode: string;
    titleNe: string;
    isOfficialSyllabus: boolean;
    verificationStatus: string;
    mcqCount: number;
    flashcardCount: number;
  }[];
  users: { id: string; name: string; email: string; role: string; streakDays: number }[];
  syncLogs: { id: string; sourceName: string; status: string; itemsFetched: number; itemsSaved: number; message: string; syncedAt: string }[];
}

export default function AdminPage() {
  const [data, setData] = useState<AdminData | null>(null);
  const [negPct, setNegPct] = useState(20);
  const [msg, setMsg] = useState("");
  const [mcqForm, setMcqForm] = useState({
    unitCode: "P1-A-01",
    questionNe: "",
    opt0: "",
    opt1: "",
    opt2: "",
    opt3: "",
    correctIndex: 0,
    explanationNe: "",
    source: "आधिकारिक पाठ्यक्रम सन्दर्भ",
  });

  const load = async () => {
    const res = await fetch("/api/admin", { cache: "no-store" });
    if (res.ok) {
      const d = await res.json();
      setData(d);
      setNegPct(d.examRules?.paper1NegativeMarkingPct ?? 20);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const flash = (text: string) => {
    setMsg(text);
    setTimeout(() => setMsg(""), 4000);
  };

  const updateWorkflow = async (topicId: string, verificationStatus: string) => {
    const res = await fetch("/api/admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "update_topic_status", topicId, verificationStatus }),
    });
    const j = await res.json();
    if (res.ok) {
      flash(`स्थिति अद्यावधिक भयो: ${verificationStatus}`);
      load();
    } else {
      flash(j.error || "अनुमति अस्वीकृत");
    }
  };

  const saveExamRules = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "update_exam_rules", paper1NegativeMarkingPct: negPct }),
    });
    const j = await res.json();
    if (res.ok) {
      flash(`नेगेटिभ मार्किङ नियम ${negPct}% मा सुरक्षित भयो ✓`);
      load();
    } else {
      flash(j.error || "Failed");
    }
  };

  const addMcq = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "add_mcq",
        unitCode: mcqForm.unitCode,
        questionNe: mcqForm.questionNe,
        options: [mcqForm.opt0, mcqForm.opt1, mcqForm.opt2, mcqForm.opt3],
        correctIndex: mcqForm.correctIndex,
        explanationNe: mcqForm.explanationNe,
        source: mcqForm.source,
      }),
    });
    const j = await res.json();
    if (res.ok) {
      flash("नयाँ प्रमाणित MCQ थपियो र RAG ज्ञानकोषमा अनुक्रमणिका भयो ✓");
      setMcqForm({ ...mcqForm, questionNe: "", opt0: "", opt1: "", opt2: "", opt3: "", explanationNe: "" });
      load();
    } else {
      flash(j.error || "MCQ थप्न सकिएन");
    }
  };

  const uploadFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append("file", file);
    fd.append("category", "OFFICIAL_PDF");
    const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
    const j = await res.json();
    if (res.ok) flash(`फाइल सुरक्षित अपलोड भयो: ${j.asset.originalName} ✓`);
    else flash(j.error || "Upload failed");
  };

  const runLiveSync = async () => {
    await fetch("/api/current-affairs", { method: "POST" });
    flash("आधिकारिक पोर्टल सिङ्क पूरा भयो ✓");
    load();
  };

  if (!data) {
    return <div className="card-surface p-8 text-center text-muted">प्रशासक प्यानल लोड हुँदैछ...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="card-surface p-5 sm:p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="heading-fluid font-extrabold flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-rose-700" />
            प्रशासक प्यानल (Administrator CMS & Content Verification)
          </h1>
          <p className="text-xs sm:text-sm text-muted mt-1">
            प्रमाणीकरण कार्यप्रवाह: <strong>Draft → AI Reviewed → Human Verified → Published</strong> • १०१ आधिकारिक पाठ्यक्रम एकाइ पूर्णता प्रतिवेदन।
          </p>
        </div>
        <button
          type="button"
          onClick={runLiveSync}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-700 text-white text-xs font-bold hover:bg-emerald-600 transition"
        >
          <RefreshCw className="w-4 h-4" /> SPSC सिङ्क चलाउनुहोस्
        </button>
      </div>

      {msg && (
        <div className="p-3.5 rounded-xl bg-emerald-100 text-emerald-950 dark:bg-emerald-950 dark:text-emerald-200 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" /> {msg}
        </div>
      )}

      {/* Platform Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-center">
        {[
          { label: "कुल पाठ्यपुस्तक एकाइ", val: data.stats.totalTopics },
          { label: "Human Verified / Published", val: data.stats.statusCounts.HUMAN_VERIFIED + data.stats.statusCounts.PUBLISHED },
          { label: "AI Reviewed", val: data.stats.statusCounts.AI_REVIEWED },
          { label: "MCQ प्रश्न", val: data.stats.mcqCount },
          { label: "RAG Vector Chunks", val: data.stats.chunkCount },
          { label: "दर्ता प्रयोगकर्ता", val: data.stats.userCount },
        ].map((s) => (
          <div key={s.label} className="card-surface p-3.5">
            <div className="text-xl font-extrabold text-blue-900 dark:text-blue-400">{s.val}</div>
            <div className="text-[11px] text-muted">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Editable Exam Rules + Secure PDF Upload */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <form onSubmit={saveExamRules} className="card-surface p-5 space-y-3">
          <h2 className="font-bold text-sm flex items-center gap-1.5">
            <Sliders className="w-4 h-4 text-blue-700" /> परीक्षा नियम सम्पादन (Negative Marking Rule)
          </h2>
          <div className="flex items-center gap-3">
            <label className="text-xs font-semibold flex-1">
              प्रथम पत्र (MCQ) गलत उत्तर कट्टा प्रतिशत (%):
              <input
                type="number"
                min={0}
                max={50}
                step={5}
                value={negPct}
                onChange={(e) => setNegPct(Number(e.target.value))}
                className="mt-1 w-full px-3 py-2 rounded-xl subtle-surface text-sm font-bold"
              />
            </label>
            <button type="submit" className="mt-5 px-4 py-2.5 rounded-xl bg-blue-900 text-white text-xs font-bold">
              नियम सुरक्षित
            </button>
          </div>
        </form>

        <div className="card-surface p-5 space-y-3">
          <h2 className="font-bold text-sm flex items-center gap-1.5">
            <Upload className="w-4 h-4 text-rose-700" /> आधिकारिक PDF / प्रश्नपत्र सुरक्षित अपलोड
          </h2>
          <p className="text-xs text-muted">अनुमति: PDF, JSON, CSV, TXT (अधिकतम 10MB)।</p>
          <input
            type="file"
            accept=".pdf,.json,.csv,.txt"
            onChange={uploadFile}
            className="block w-full text-xs file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-blue-900 file:text-white file:font-bold"
          />
        </div>
      </div>

      {/* Add Verified MCQ Form */}
      <form onSubmit={addMcq} className="card-surface p-5 space-y-3">
        <h2 className="font-bold text-sm flex items-center gap-1.5">
          <Plus className="w-4 h-4 text-emerald-600" /> नयाँ प्रमाणित MCQ थप्नुहोस् (Auto-Indexes into RAG Vector DB)
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input
            type="text"
            required
            value={mcqForm.unitCode}
            onChange={(e) => setMcqForm({ ...mcqForm, unitCode: e.target.value })}
            placeholder="Syllabus Unit Code (e.g., P1-A-01)"
            className="px-3 py-2 rounded-xl subtle-surface text-xs font-mono"
          />
          <input
            type="text"
            required
            value={mcqForm.source}
            onChange={(e) => setMcqForm({ ...mcqForm, source: e.target.value })}
            placeholder="आधिकारिक स्रोत"
            className="px-3 py-2 rounded-xl subtle-surface text-xs"
          />
          <select
            value={mcqForm.correctIndex}
            onChange={(e) => setMcqForm({ ...mcqForm, correctIndex: Number(e.target.value) })}
            className="px-3 py-2 rounded-xl subtle-surface text-xs font-bold"
          >
            <option value={0}>सही विकल्प: A</option>
            <option value={1}>सही विकल्प: B</option>
            <option value={2}>सही विकल्प: C</option>
            <option value={3}>सही विकल्प: D</option>
          </select>
        </div>
        <input
          type="text"
          required
          value={mcqForm.questionNe}
          onChange={(e) => setMcqForm({ ...mcqForm, questionNe: e.target.value })}
          placeholder="प्रश्न (नेपालीमा)..."
          className="w-full px-3 py-2 rounded-xl subtle-surface text-sm"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <input required value={mcqForm.opt0} onChange={(e) => setMcqForm({ ...mcqForm, opt0: e.target.value })} placeholder="विकल्प A" className="px-3 py-2 rounded-xl subtle-surface text-xs" />
          <input required value={mcqForm.opt1} onChange={(e) => setMcqForm({ ...mcqForm, opt1: e.target.value })} placeholder="विकल्प B" className="px-3 py-2 rounded-xl subtle-surface text-xs" />
          <input required value={mcqForm.opt2} onChange={(e) => setMcqForm({ ...mcqForm, opt2: e.target.value })} placeholder="विकल्प C" className="px-3 py-2 rounded-xl subtle-surface text-xs" />
          <input required value={mcqForm.opt3} onChange={(e) => setMcqForm({ ...mcqForm, opt3: e.target.value })} placeholder="विकल्प D" className="px-3 py-2 rounded-xl subtle-surface text-xs" />
        </div>
        <input
          type="text"
          required
          value={mcqForm.explanationNe}
          onChange={(e) => setMcqForm({ ...mcqForm, explanationNe: e.target.value })}
          placeholder="विस्तृत व्याख्या..."
          className="w-full px-3 py-2 rounded-xl subtle-surface text-xs"
        />
        <button type="submit" className="px-4 py-2 rounded-xl bg-emerald-700 text-white text-xs font-bold">
          MCQ प्रकाशित गर्नुहोस्
        </button>
      </form>

      {/* Content Completeness Report & Verification Workflow Table */}
      <div className="card-surface p-5 space-y-3">
        <h2 className="font-extrabold text-sm sm:text-base">
          आधिकारिक पाठ्यक्रम पूर्णता प्रतिवेदन (Content Completeness Report — {data.completenessReport.length} एकाइ)
        </h2>
        <div className="overflow-x-auto max-h-[420px] overflow-y-auto rounded-xl border border-[var(--border-color)]">
          <table className="w-full text-left text-xs">
            <thead className="bg-blue-950 text-white sticky top-0">
              <tr>
                <th className="p-2.5">कोड</th>
                <th className="p-2.5">शीर्षक</th>
                <th className="p-2.5">MCQ</th>
                <th className="p-2.5">स्थिति</th>
                <th className="p-2.5">कार्यप्रवाह अद्यावधिक</th>
              </tr>
            </thead>
            <tbody>
              {data.completenessReport.map((row) => (
                <tr key={row.id} className="border-t border-[var(--border-color)]">
                  <td className="p-2.5 font-mono font-bold">{row.unitCode}</td>
                  <td className="p-2.5 font-medium">{row.titleNe}</td>
                  <td className="p-2.5">{row.mcqCount}</td>
                  <td className="p-2.5">
                    <span
                      className={`px-2 py-0.5 rounded font-bold text-[10px] ${
                        row.verificationStatus === "HUMAN_VERIFIED" || row.verificationStatus === "PUBLISHED"
                          ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                          : "bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300"
                      }`}
                    >
                      {row.verificationStatus}
                    </span>
                  </td>
                  <td className="p-2.5">
                    <select
                      value={row.verificationStatus}
                      onChange={(e) => updateWorkflow(row.id, e.target.value)}
                      className="px-2 py-1 rounded subtle-surface text-[11px] font-semibold"
                    >
                      <option value="DRAFT">DRAFT</option>
                      <option value="AI_REVIEWED">AI_REVIEWED</option>
                      <option value="HUMAN_VERIFIED">HUMAN_VERIFIED</option>
                      <option value="PUBLISHED">PUBLISHED</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Sync Audit Logs */}
      <div className="card-surface p-5 space-y-3">
        <h2 className="font-extrabold text-sm">आधिकारिक स्रोत सिङ्क लग (Synchronization Audit Logs)</h2>
        <div className="space-y-2 text-xs">
          {data.syncLogs.map((log) => (
            <div key={log.id} className="p-3 rounded-xl subtle-surface flex flex-wrap items-center justify-between gap-2">
              <div>
                <strong>{log.sourceName}</strong> — {log.message}
              </div>
              <span className="text-muted font-mono">
                [{log.status}] {new Date(log.syncedAt).toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
