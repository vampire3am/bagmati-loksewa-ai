"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, XCircle, Shuffle, Bookmark, RotateCcw, Clock } from "lucide-react";
import { useApp } from "@/components/AppContext";

interface McqItem {
  id: string;
  unitCode: string;
  unitTitleNe: string;
  subjectArea: string;
  difficulty: string;
  questionNe: string;
  questionEn: string;
  options: { ne: string; en: string }[];
  correctIndex: number;
  explanationNe: string;
  explanationEn: string;
  source: string;
  isPreviousYear: boolean;
}

export default function McqPage() {
  const { lang } = useApp();
  const [questions, setQuestions] = useState<McqItem[]>([]);
  const [negPct, setNegPct] = useState(20);
  const [subject, setSubject] = useState("ALL");
  const [difficulty, setDifficulty] = useState("ALL");
  const [incorrectOnly, setIncorrectOnly] = useState(false);
  const [timedMode, setTimedMode] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(600);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [bookmarked, setBookmarked] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(true);

  const loadQuestions = async (shuffle = false) => {
    setLoading(true);
    const params = new URLSearchParams();
    if (subject !== "ALL") params.set("subjectArea", subject);
    if (difficulty !== "ALL") params.set("difficulty", difficulty);
    if (incorrectOnly) params.set("incorrect", "true");
    if (shuffle) params.set("shuffle", "true");
    const res = await fetch(`/api/mcqs?${params.toString()}`, { cache: "no-store" });
    const data = await res.json();
    setQuestions(data.questions || []);
    setNegPct(data.negativeMarkingPct ?? 20);
    setAnswers({});
    setLoading(false);
  };

  useEffect(() => {
    loadQuestions(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subject, difficulty, incorrectOnly]);

  useEffect(() => {
    if (!timedMode) return;
    const timer = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [timedMode]);

  const selectOption = async (q: McqItem, idx: number) => {
    if (answers[q.id] !== undefined) return;
    setAnswers((prev) => ({ ...prev, [q.id]: idx }));
    await fetch("/api/mcqs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        questionId: q.id,
        selectedIndex: idx,
        mode: timedMode ? "TIMED" : "PRACTICE",
      }),
    });
  };

  const toggleBookmark = async (q: McqItem) => {
    const res = await fetch("/api/bookmarks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ itemType: "MCQ", itemId: q.id, label: q.questionNe.slice(0, 120) }),
    });
    if (res.ok) {
      const d = await res.json();
      setBookmarked((prev) => ({ ...prev, [q.id]: d.bookmarked }));
    }
  };

  const attempted = Object.keys(answers).length;
  const correct = questions.filter((q) => answers[q.id] === q.correctIndex).length;
  const wrong = attempted - correct;
  const netScore = Number(Math.max(0, correct - wrong * (negPct / 100)).toFixed(2));

  return (
    <div className="space-y-5">
      <div className="card-surface p-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="heading-fluid font-extrabold">
            {lang === "en" ? "MCQ Question Bank (Paper I & Subject-Wise)" : "वस्तुगत प्रश्न बैंक (MCQ Practice Engine)"}
          </h1>
          <p className="text-xs sm:text-sm text-muted mt-1">
            आधिकारिक नियम: प्रत्येक गलत उत्तरमा <strong>{negPct}% अङ्क कट्टा</strong> हुन्छ (प्रशासक प्यानलबाट सम्पादनयोग्य)। अभ्यास प्रश्नहरूलाई कहिल्यै नक्कली विगत वर्षको प्रश्न भनिँदैन।
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <div className="px-3 py-2 rounded-xl subtle-surface font-bold">
            सही: <span className="text-emerald-600">{correct}</span> • गलत:{" "}
            <span className="text-rose-600">{wrong}</span> • खुद अङ्क:{" "}
            <span className="text-blue-700 dark:text-blue-400">{netScore}</span>
          </div>
          {timedMode && (
            <div className="px-3 py-2 rounded-xl bg-rose-100 text-rose-900 dark:bg-rose-950 dark:text-rose-300 font-mono font-bold inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {Math.floor(secondsLeft / 60)}:{String(secondsLeft % 60).padStart(2, "0")}
            </div>
          )}
        </div>
      </div>

      {/* Filters Toolbar */}
      <div className="card-surface p-4 flex flex-wrap items-center gap-2.5 text-xs">
        <select
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="px-3 py-2 rounded-xl subtle-surface font-semibold"
        >
          <option value="ALL">सबै विषय क्षेत्र</option>
          <option value="NEPAL_BAGMATI_GK">नेपाल र बागमती GK</option>
          <option value="GOVERNANCE">शासन प्रणाली र संविधान</option>
          <option value="LAW">ऐन तथा कानुन</option>
          <option value="PUBLIC_ADMIN">सार्वजनिक प्रशासन र व्यवस्थापन</option>
          <option value="ADMIN_APTITUDE">अभिरुचि परीक्षण (IQ/Aptitude)</option>
          <option value="LANGUAGE_COMPETENCY">नेपाली र अङ्ग्रेजी भाषा</option>
          <option value="ECONOMICS">अर्थशास्त्र र आर्थिक प्रशासन</option>
          <option value="OFFICE_MGMT">कार्यालय र ICT</option>
          <option value="IT_SKILL_INTERVIEW">IT सीप परीक्षण</option>
        </select>

        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
          className="px-3 py-2 rounded-xl subtle-surface font-semibold"
        >
          <option value="ALL">सबै स्तर</option>
          <option value="LEVEL_1">Level I (60% भार)</option>
          <option value="LEVEL_2">Level II (40% भार)</option>
          <option value="HARD">कठिन (Hard)</option>
        </select>

        <button
          type="button"
          onClick={() => setIncorrectOnly((v) => !v)}
          className={`px-3 py-2 rounded-xl font-bold transition ${
            incorrectOnly ? "bg-rose-700 text-white" : "subtle-surface"
          }`}
        >
          गलत भएका प्रश्न मात्र
        </button>

        <button
          type="button"
          onClick={() => {
            setTimedMode((v) => !v);
            setSecondsLeft(600);
          }}
          className={`px-3 py-2 rounded-xl font-bold transition ${
            timedMode ? "bg-amber-600 text-white" : "subtle-surface"
          }`}
        >
          {timedMode ? "टाइमर बन्द" : "१० मिनेट टाइमर मोड"}
        </button>

        <button
          type="button"
          onClick={() => loadQuestions(true)}
          className="px-3 py-2 rounded-xl subtle-surface font-bold inline-flex items-center gap-1 hover:border-blue-500"
        >
          <Shuffle className="w-3.5 h-3.5" /> Random
        </button>

        <button
          type="button"
          onClick={() => setAnswers({})}
          className="px-3 py-2 rounded-xl subtle-surface font-bold inline-flex items-center gap-1 hover:border-blue-500"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>

      {/* Question Cards */}
      {loading ? (
        <div className="card-surface p-8 text-center text-muted">प्रश्नहरू लोड हुँदैछन्...</div>
      ) : questions.length === 0 ? (
        <div className="card-surface p-8 text-center text-muted">
          यो फिल्टरमा कुनै प्रश्न भेटिएन। फिल्टर परिवर्तन गरी पुनः हेर्नुहोस्।
        </div>
      ) : (
        <div className="space-y-4">
          {questions.map((q, qIdx) => {
            const chosen = answers[q.id];
            return (
              <div key={q.id} className="card-surface p-5 space-y-3.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2 text-[11px]">
                    <span className="font-mono font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-300">
                      #{qIdx + 1} • {q.unitCode}
                    </span>
                    <span className="px-2 py-0.5 rounded subtle-surface font-semibold">{q.difficulty}</span>
                    <span className="text-muted">
                      {q.isPreviousYear ? "आधिकारिक विगत वर्ष" : "पाठ्यक्रम आधारित अभ्यास"}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleBookmark(q)}
                    aria-label="Bookmark question"
                    className={`p-1.5 rounded-lg ${
                      bookmarked[q.id] ? "text-amber-500" : "text-muted hover:text-amber-500"
                    }`}
                  >
                    <Bookmark className="w-4 h-4" />
                  </button>
                </div>

                <h2 className="font-bold text-sm sm:text-base">
                  {lang === "en" ? q.questionEn : q.questionNe}
                </h2>
                {lang === "bilingual" && <div className="text-xs text-muted">{q.questionEn}</div>}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {q.options.map((opt, idx) => {
                    const isSelected = chosen === idx;
                    const isRight = idx === q.correctIndex;
                    let cls = "subtle-surface hover:border-blue-500";
                    if (chosen !== undefined) {
                      if (isRight) cls = "border-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 border-2 font-bold";
                      else if (isSelected) cls = "border-rose-600 bg-rose-50 dark:bg-rose-950/50 border-2";
                    }
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => selectOption(q, idx)}
                        className={`p-3 rounded-xl text-left text-xs sm:text-sm flex items-center justify-between gap-2 transition ${cls}`}
                      >
                        <span>
                          <strong>{String.fromCharCode(65 + idx)}.</strong> {lang === "en" ? opt.en : opt.ne}
                        </span>
                        {chosen !== undefined && isRight && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                        {chosen !== undefined && isSelected && !isRight && <XCircle className="w-4 h-4 text-rose-600 shrink-0" />}
                      </button>
                    );
                  })}
                </div>

                {chosen !== undefined && (
                  <div className="p-3.5 rounded-xl bg-blue-50/80 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900 text-xs sm:text-sm space-y-1">
                    <div>
                      <strong>विस्तृत व्याख्या:</strong> {lang === "en" ? q.explanationEn : q.explanationNe}
                    </div>
                    <div className="text-[11px] text-muted">स्रोत: {q.source}</div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
