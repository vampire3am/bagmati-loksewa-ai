"use client";

import React, { useEffect, useState } from "react";
import { Layers, Plus, RotateCw, Sparkles, Check } from "lucide-react";
import { useApp } from "@/components/AppContext";

interface FlashcardItem {
  id: string;
  category: string;
  frontNe: string;
  frontEn: string;
  backNe: string;
  backEn: string;
  hintNe: string;
  unitCode: string | null;
  isDue: boolean;
  review: { easeFactor: number; intervalDays: number; repetitions: number; dueAt: string };
}

const CATEGORIES = [
  "ALL",
  "Constitution",
  "Legal Provisions",
  "Public Administration",
  "Governance",
  "Nepal GK",
  "Bagmati GK",
  "Economics",
  "International Organizations",
  "Important Dates",
  "Current Affairs",
  "Administrative Terminology",
  "Definitions",
];

export default function FlashcardsPage() {
  const { lang } = useApp();
  const [cards, setCards] = useState<FlashcardItem[]>([]);
  const [dueCount, setDueCount] = useState(0);
  const [category, setCategory] = useState("ALL");
  const [dueOnly, setDueOnly] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [showCreator, setShowCreator] = useState(false);
  const [form, setForm] = useState({ category: "Bagmati GK", frontNe: "", backNe: "", hintNe: "" });
  const [statusMsg, setStatusMsg] = useState("");
  const [generatingAi, setGeneratingAi] = useState(false);

  const generateAiFlashcards = async () => {
    if (generatingAi) return;
    setGeneratingAi(true);
    try {
      const targetCat = category === "ALL" ? "Bagmati GK" : category;
      const res = await fetch("/api/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "flashcards", category: targetCat, count: 8 }),
      });
      const d = await res.json();
      if (res.ok && d.generated) {
        setStatusMsg(`✨ Gemini AI (${d.provider}) बाट ${d.generated} नयाँ "${targetCat}" फ्ल्यासकार्ड Neon मा थपियो!`);
        await load();
      } else {
        setStatusMsg(d.error || "फ्ल्यासकार्ड उत्पादन हुन सकेन।");
      }
    } finally {
      setGeneratingAi(false);
    }
  };

  const load = async () => {
    const params = new URLSearchParams();
    if (category !== "ALL") params.set("category", category);
    if (dueOnly) params.set("dueOnly", "true");
    try {
      const res = await fetch(`/api/flashcards?${params.toString()}`, { cache: "no-store" });
      const data = await res.json();
      setCards(data.flashcards || []);
      setDueCount(data.dueCount || 0);
      setCurrentIdx(0);
      setFlipped(false);
      localStorage.setItem("bagmati_offline_flashcards", JSON.stringify(data.flashcards || []));
    } catch {
      const cached = localStorage.getItem("bagmati_offline_flashcards");
      if (cached) setCards(JSON.parse(cached));
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category, dueOnly]);

  const current = cards[currentIdx];

  const rateCard = async (rating: number) => {
    if (!current) return;
    const res = await fetch("/api/flashcards", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "review", flashcardId: current.id, rating }),
    });
    if (res.ok) {
      const d = await res.json();
      setStatusMsg(`SM-2 अद्यावधिक: अर्को पुनरावलोकन ${d.review.intervalDays} दिनपछि (EF: ${d.review.easeFactor})`);
      setTimeout(() => setStatusMsg(""), 3000);
    }
    setFlipped(false);
    setCurrentIdx((prev) => (prev + 1 < cards.length ? prev + 1 : 0));
  };

  const createCard = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.frontNe.trim() || !form.backNe.trim()) return;
    const res = await fetch("/api/flashcards", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "create", ...form }),
    });
    if (res.ok) {
      setForm({ category: "Bagmati GK", frontNe: "", backNe: "", hintNe: "" });
      setShowCreator(false);
      load();
    }
  };

  return (
    <div className="space-y-5 max-w-4xl mx-auto">
      <div className="card-surface p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="heading-fluid font-extrabold flex items-center gap-2">
            <Layers className="w-6 h-6 text-amber-600" />
            {lang === "en" ? "SM-2 Spaced Repetition Flashcards" : "स्मार्ट फ्ल्यासकार्ड प्रणाली (SM-2 Spaced Repetition)"}
          </h1>
          <p className="text-xs text-muted mt-1">
            आज पुनरावलोकन बाँकी (Due): <strong>{dueCount}</strong> • अफलाइन क्यास समर्थित (PWA Offline Ready)
          </p>
        </div>
        <div className="flex flex-wrap gap-2 shrink-0">
          <button
            type="button"
            onClick={generateAiFlashcards}
            disabled={generatingAi}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--accent-crimson)] text-white text-xs font-bold hover:opacity-90 disabled:opacity-50 transition"
          >
            <Sparkles className="w-4 h-4" /> {generatingAi ? "बनाउँदैछ..." : "AI बाट +८ कार्ड बनाउनुहोस्"}
          </button>
          <button
            type="button"
            onClick={() => setShowCreator((v) => !v)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--brand)] text-[var(--bg-surface)] text-xs font-bold hover:opacity-90 transition"
          >
            <Plus className="w-4 h-4" /> नयाँ कार्ड थप्नुहोस्
          </button>
        </div>
      </div>

      {showCreator && (
        <form onSubmit={createCard} className="card-surface p-5 space-y-3">
          <h2 className="font-bold text-sm">व्यक्तिगत फ्ल्यासकार्ड सिर्जना</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="px-3 py-2 rounded-xl subtle-surface text-sm"
            >
              {CATEGORIES.filter((c) => c !== "ALL").map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <input
              type="text"
              value={form.hintNe}
              onChange={(e) => setForm({ ...form, hintNe: e.target.value })}
              placeholder="सङ्केत (Hint — ऐच्छिक)"
              className="px-3 py-2 rounded-xl subtle-surface text-sm"
            />
          </div>
          <input
            type="text"
            required
            value={form.frontNe}
            onChange={(e) => setForm({ ...form, frontNe: e.target.value })}
            placeholder="अगाडिको प्रश्न (Front Question)"
            className="w-full px-3 py-2 rounded-xl subtle-surface text-sm"
          />
          <textarea
            required
            rows={2}
            value={form.backNe}
            onChange={(e) => setForm({ ...form, backNe: e.target.value })}
            placeholder="पछाडिको उत्तर (Back Answer)"
            className="w-full px-3 py-2 rounded-xl subtle-surface text-sm"
          />
          <button type="submit" className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold inline-flex items-center gap-1.5">
            <Check className="w-4 h-4" /> सुरक्षित गर्नुहोस्
          </button>
        </form>
      )}

      {/* Category Chips */}
      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={() => setDueOnly((v) => !v)}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
            dueOnly ? "bg-rose-700 text-white" : "subtle-surface"
          }`}
        >
          बाँकी मात्र (Due: {dueCount})
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCategory(c)}
            className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold ${
              category === c ? "bg-blue-900 text-white" : "subtle-surface"
            }`}
          >
            {c === "ALL" ? "सबै १२ वर्ग" : c}
          </button>
        ))}
      </div>

      {/* Flip Card Stage */}
      {current ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs text-muted px-1">
            <span>
              कार्ड {currentIdx + 1} / {cards.length} • वर्ग: <strong>{current.category}</strong>
            </span>
            <span>Ease: {current.review.easeFactor} • Interval: {current.review.intervalDays}d</span>
          </div>

          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            className="w-full min-h-[260px] card-surface p-6 sm:p-10 flex flex-col items-center justify-center text-center gap-4 hover:border-blue-500 transition cursor-pointer shadow-md"
          >
            <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-300">
              {flipped ? "उत्तर (Back)" : "प्रश्न (Front) — उल्टाउन क्लिक गर्नुहोस्"}
            </span>
            <div className="text-lg sm:text-xl font-extrabold leading-relaxed max-w-2xl">
              {flipped
                ? lang === "en"
                  ? current.backEn
                  : current.backNe
                : lang === "en"
                ? current.frontEn
                : current.frontNe}
            </div>
            {!flipped && current.hintNe && (
              <div className="text-xs text-amber-700 dark:text-amber-400 inline-flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" /> सङ्केत: {current.hintNe}
              </div>
            )}
            <div className="text-xs text-muted inline-flex items-center gap-1 mt-2">
              <RotateCw className="w-3.5 h-3.5" /> Flip Card
            </div>
          </button>

          {/* SM-2 Rating Controls */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {[
              { rating: 0, label: "थाहा भएन (Don't Know)", sub: "१ दिनमा पुनः", cls: "bg-rose-600 hover:bg-rose-500 text-white" },
              { rating: 3, label: "कठिन (Hard)", sub: "छिटो दोहोर्‍याउने", cls: "bg-amber-600 hover:bg-amber-500 text-white" },
              { rating: 4, label: "मध्यम (Medium)", sub: "नियमित अन्तराल", cls: "bg-blue-700 hover:bg-blue-600 text-white" },
              { rating: 5, label: "सजिलो / थाहा छ (Easy)", sub: "लामो अन्तराल", cls: "bg-emerald-600 hover:bg-emerald-500 text-white" },
            ].map((btn) => (
              <button
                key={btn.rating}
                type="button"
                onClick={() => rateCard(btn.rating)}
                className={`p-3 rounded-xl font-bold text-xs sm:text-sm transition text-center ${btn.cls}`}
              >
                <div>{btn.label}</div>
                <div className="text-[10px] opacity-85 font-normal mt-0.5">{btn.sub}</div>
              </button>
            ))}
          </div>
          {statusMsg && (
            <div className="text-center text-xs font-bold text-emerald-600 dark:text-emerald-400">
              {statusMsg}
            </div>
          )}
        </div>
      ) : (
        <div className="card-surface p-10 text-center text-muted">
          यो वर्गमा पुनरावलोकन गर्न बाँकी कार्ड छैनन्!
        </div>
      )}
    </div>
  );
}
