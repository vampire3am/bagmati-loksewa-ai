"use client";

import React, { useEffect, useState } from "react";
import { ClipboardCheck, Clock, Flag, CheckCircle2, AlertTriangle, Keyboard, Sparkles, Award } from "lucide-react";
import { useApp } from "@/components/AppContext";
import { computeIntegratedMerit450, scoreOfficialTyping } from "@/lib/scoring";

interface ObjQuestion {
  id: string;
  unitCode: string;
  subjectArea: string;
  questionNe: string;
  questionEn: string;
  options: { ne: string; en: string }[];
  correctIndex: number;
  explanationNe: string;
}

interface SubjQuestion {
  no: number;
  section: string;
  marks: number;
  qNe: string;
  qEn: string;
}

interface MockItem {
  id: string;
  titleNe: string;
  titleEn: string;
  examType: "OBJECTIVE" | "SUBJECTIVE";
  durationMinutes: number;
  fullMarks: number;
  passMarks: number;
  negativeMarkingPct: number;
  paper: { code: string; paperNumber: number; titleNe: string };
  questions: (ObjQuestion | SubjQuestion)[];
}

export default function MockExamPage() {
  const { lang } = useApp();
  const [mocks, setMocks] = useState<MockItem[]>([]);
  const [tab, setTab] = useState<"OBJECTIVE" | "SUBJECTIVE" | "MERIT_450" | "IT_SKILL">("OBJECTIVE");
  const [activeMock, setActiveMock] = useState<MockItem | null>(null);
  const [generatingPaper, setGeneratingPaper] = useState<string | null>(null);
  const [genNotice, setGenNotice] = useState("");

  // Objective exam runner state
  const [qIdx, setQIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(5400);
  const [objResult, setObjResult] = useState<{
    score: number;
    maxScore: number;
    correctCount: number;
    wrongCount: number;
    skippedCount: number;
    accuracyPct: number;
    negativeDeduction: number;
    passed: boolean;
    scaledOutOf100: number;
  } | null>(null);

  // Subjective writing state
  const [selectedSubjQ, setSelectedSubjQ] = useState<{ paperCode: string; qNe: string; qEn: string; marks: number } | null>(null);
  const [subjAnswer, setSubjAnswer] = useState("");
  const [subjFeedback, setSubjFeedback] = useState<{
    practiceScore: number;
    maxMarks: number;
    disclaimer: string;
    structureScore: number;
    relevanceScore: number;
    clarityScore: number;
    completenessScore: number;
    strengths: string[];
    improvements: string[];
    modelStructureTip: string;
    provider?: string;
  } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Official 450-Mark Integrated Merit Simulator
  const [meritInputs, setMeritInputs] = useState({
    paper1: 72,
    paper2: 64,
    paper3: 62,
    paper4: 66,
    itSkill: 8.5,
    groupTest: 7.5,
    interview: 22,
  });

  // Official IT Skill Test Typing WPM Calculator (Syllabus Pages 18-19)
  const [typingLang, setTypingLang] = useState<"ne" | "en">("ne");
  const [totalWordsTyped, setTotalWordsTyped] = useState(140);
  const [wrongWords, setWrongWords] = useState(10);

  const loadMocks = async () => {
    const res = await fetch("/api/mocks", { cache: "no-store" });
    if (res.ok) {
      const d = await res.json();
      setMocks(d.mocks || []);
    }
  };

  useEffect(() => {
    loadMocks();
  }, []);

  useEffect(() => {
    if (!activeMock || activeMock.examType !== "OBJECTIVE" || objResult) return;
    const timer = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          submitObjective();
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeMock, objResult]);

  const generateNewMockPaper = async (paperCode: "PAPER-1-AAT" | "PAPER-2-GOV" | "PAPER-3-CONTEMP" | "PAPER-4-SERVICE") => {
    setGeneratingPaper(paperCode);
    setGenNotice("");
    try {
      const res = await fetch("/api/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "mock_paper", paperCode, questionCount: 25 }),
      });
      const d = await res.json();
      if (res.ok) {
        setGenNotice(`✨ नयाँ आधिकारिक ढाँचाको नमुना प्रश्नपत्र (${paperCode}) तयार भई सूचीमा थपियो!`);
        await loadMocks();
      } else {
        setGenNotice(d.error || "नमुना परीक्षा तयार हुन सकेन।");
      }
    } finally {
      setGeneratingPaper(null);
    }
  };

  const startObjective = (m: MockItem) => {
    setActiveMock(m);
    setQIdx(0);
    setAnswers({});
    setFlagged({});
    setObjResult(null);
    setSecondsLeft(m.durationMinutes * 60);
  };

  const submitObjective = async () => {
    if (!activeMock) return;
    const timeTakenSec = activeMock.durationMinutes * 60 - secondsLeft;
    const res = await fetch("/api/mocks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "OBJECTIVE",
        mockExamId: activeMock.id,
        answers,
        timeTakenSec,
      }),
    });
    if (res.ok) {
      const data = await res.json();
      const scaled = data.officialScore?.scaledOutOf100 ?? Math.round((data.attempt.score / Math.max(1, data.attempt.maxScore)) * 100);
      setObjResult({
        score: data.attempt.score,
        maxScore: data.attempt.maxScore,
        correctCount: data.attempt.correctCount,
        wrongCount: data.attempt.wrongCount,
        skippedCount: data.attempt.skippedCount,
        accuracyPct: data.attempt.accuracyPct,
        negativeDeduction: data.negativeDeduction,
        passed: data.passed,
        scaledOutOf100: scaled,
      });
      setMeritInputs((prev) => ({ ...prev, paper1: scaled }));
    }
  };

  const submitSubjective = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSubjQ || !subjAnswer.trim()) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/mocks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "SUBJECTIVE",
          paperCode: selectedSubjQ.paperCode,
          questionNe: selectedSubjQ.qNe,
          questionEn: selectedSubjQ.qEn,
          marks: selectedSubjQ.marks,
          answerText: subjAnswer,
          language: lang === "en" ? "en" : "ne",
        }),
      });
      if (res.ok) {
        const d = await res.json();
        setSubjFeedback(d.feedback);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const typingEval = scoreOfficialTyping(typingLang, totalWordsTyped, wrongWords);
  const meritEval = computeIntegratedMerit450(meritInputs);

  const objMocks = mocks.filter((m) => m.examType === "OBJECTIVE");
  const subjMocks = mocks.filter((m) => m.examType === "SUBJECTIVE");

  return (
    <div className="space-y-6">
      <div className="card-surface p-5 sm:p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="heading-fluid font-extrabold flex items-center gap-2">
            <ClipboardCheck className="w-6 h-6 text-crimson" />
            {lang === "en" ? "Mock Exam Center & Official 450-Mark Scoring" : "नमुना परीक्षा केन्द्र तथा आधिकारिक ४५०-अङ्क मूल्याङ्कन"}
          </h1>
          <p className="text-xs sm:text-sm text-muted mt-1">
            प्रथम पत्र २०% नेगेटिभ मार्किङ (१००% अङ्क दोस्रो चरणमा जोडिने), Gemini AI विषयगत परीक्षक, र ४५० पूर्णङ्क मेरिट सिमुलेटर।
          </p>
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          {[
            { id: "OBJECTIVE", label: "प्रथम पत्र (वस्तुगत)" },
            { id: "SUBJECTIVE", label: "द्वितीय–चौथो (विषयगत)" },
            { id: "MERIT_450", label: "४५०-अङ्क मेरिट गणना" },
            { id: "IT_SKILL", label: "IT टाइपिङ अङ्क" },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setTab(t.id as typeof tab);
                setActiveMock(null);
              }}
              className={`px-3.5 py-2 rounded-xl font-bold ${
                tab === t.id ? "bg-[var(--brand)] text-[var(--bg-surface)]" : "subtle-surface"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {genNotice && (
        <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 text-xs font-bold">
          {genNotice}
        </div>
      )}

      {/* TAB 1: OBJECTIVE MOCK SIMULATOR */}
      {tab === "OBJECTIVE" && !activeMock && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => generateNewMockPaper("PAPER-1-AAT")}
              disabled={generatingPaper !== null}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--accent-crimson)] text-white text-xs font-bold hover:opacity-90 disabled:opacity-50"
            >
              <Sparkles className="w-3.5 h-3.5" />
              {generatingPaper === "PAPER-1-AAT" ? "नयाँ सेट बन्दैछ..." : "असीमित नयाँ प्रथम पत्र नमुना सेट बनाउनुहोस्"}
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {objMocks.map((m) => (
              <div key={m.id} className="card-surface p-5 space-y-3">
                <div className="text-xs font-bold text-crimson">
                  {m.paper.code} • समय: {m.durationMinutes} मिनेट • −{m.negativeMarkingPct}% Negative Marking
                </div>
                <h2 className="font-extrabold text-base">{lang === "en" ? m.titleEn : m.titleNe}</h2>
                <p className="text-xs text-muted">
                  प्रश्न संख्या: {m.questions.length} • उत्तीर्णङ्क: {m.passMarks} (४०% अनिवार्य)
                </p>
                <button
                  type="button"
                  onClick={() => startObjective(m)}
                  className="px-4 py-2.5 rounded-xl bg-[var(--brand)] text-[var(--bg-surface)] text-xs font-bold hover:opacity-90 transition"
                >
                  परीक्षा सुरु गर्नुहोस् →
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ACTIVE OBJECTIVE SIMULATOR */}
      {tab === "OBJECTIVE" && activeMock && !objResult && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
          <div className="lg:col-span-3 card-surface p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-3">
              <div className="font-bold text-sm">
                प्रश्न {qIdx + 1} / {activeMock.questions.length}
              </div>
              <div className="px-3 py-1 rounded-lg bg-rose-100 text-rose-900 dark:bg-rose-950 dark:text-rose-300 font-mono font-bold text-sm inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                {Math.floor(secondsLeft / 60)}:{String(secondsLeft % 60).padStart(2, "0")}
              </div>
            </div>

            {(() => {
              const q = activeMock.questions[qIdx] as ObjQuestion;
              if (!q) return null;
              return (
                <div className="space-y-4">
                  <div className="text-xs font-mono text-muted">{q.unitCode} • {q.subjectArea}</div>
                  <h2 className="font-bold text-base sm:text-lg">
                    {lang === "en" ? q.questionEn : q.questionNe}
                  </h2>
                  <div className="space-y-2.5">
                    {q.options.map((opt, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                        className={`w-full p-3.5 rounded-xl text-left text-sm border transition ${
                          answers[q.id] === idx
                            ? "border-[var(--accent-crimson)] bg-rose-50/70 dark:bg-rose-950/40 border-2 font-bold"
                            : "subtle-surface hover:border-[var(--text-primary)]"
                        }`}
                      >
                        <strong>{String.fromCharCode(65 + idx)}.</strong> {lang === "en" ? opt.en : opt.ne}
                      </button>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-4 border-t border-[var(--border-color)]">
                    <button
                      type="button"
                      onClick={() => setFlagged((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}
                      className={`px-3 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1 ${
                        flagged[q.id] ? "bg-amber-500 text-white" : "subtle-surface"
                      }`}
                    >
                      <Flag className="w-3.5 h-3.5" /> {flagged[q.id] ? "समीक्षामा चिह्नित" : "पछिका लागि चिह्न"}
                    </button>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        disabled={qIdx === 0}
                        onClick={() => setQIdx((i) => Math.max(0, i - 1))}
                        className="px-3.5 py-2 rounded-xl subtle-surface text-xs font-bold disabled:opacity-40"
                      >
                        ← अघिल्लो
                      </button>
                      {qIdx + 1 < activeMock.questions.length ? (
                        <button
                          type="button"
                          onClick={() => setQIdx((i) => i + 1)}
                          className="px-4 py-2 rounded-xl bg-[var(--brand)] text-[var(--bg-surface)] text-xs font-bold"
                        >
                          अर्को प्रश्न →
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={submitObjective}
                          className="px-4 py-2 rounded-xl bg-emerald-700 text-white text-xs font-bold"
                        >
                          परीक्षा बुझाउनुहोस् ✓
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>

          <div className="card-surface p-4 space-y-3 h-fit">
            <h3 className="font-bold text-xs uppercase text-muted">प्रश्न नेभिगेसन (Palette)</h3>
            <div className="grid grid-cols-5 gap-1.5">
              {(activeMock.questions as ObjQuestion[]).map((q, i) => {
                const ans = answers[q.id] !== undefined;
                const flg = flagged[q.id];
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setQIdx(i)}
                    className={`h-9 rounded-lg text-xs font-bold transition ${i === qIdx ? "ring-2 ring-[var(--accent-crimson)]" : ""} ${
                      flg ? "bg-amber-500 text-white" : ans ? "bg-emerald-600 text-white" : "subtle-surface"
                    }`}
                  >
                    {i + 1}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={submitObjective}
              className="w-full py-2.5 rounded-xl bg-[var(--accent-crimson)] text-white text-xs font-bold mt-2"
            >
              अहिले नै नतिजा हेर्नुहोस्
            </button>
          </div>
        </div>
      )}

      {/* OBJECTIVE RESULT REPORT */}
      {tab === "OBJECTIVE" && activeMock && objResult && (
        <div className="card-surface p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-extrabold flex items-center gap-2">
              <CheckCircle2 className="w-6 h-6 text-emerald-600" />
              आधिकारिक प्रणाली अनुसार प्रथम पत्र नतिजा
            </h2>
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold ${
                objResult.passed
                  ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                  : "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300"
              }`}
            >
              {objResult.passed ? "प्रथम चरण उत्तीर्ण (≥४०%)" : "असफल (<४०% उत्तीर्णङ्क)"}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center tabular-nums">
            <div className="p-3.5 rounded-xl subtle-surface">
              <div className="text-2xl font-extrabold text-crimson">
                {objResult.score} / {objResult.maxScore}
              </div>
              <div className="text-[11px] text-muted">खुद प्राप्ताङ्क (Scaled: {objResult.scaledOutOf100}/100)</div>
            </div>
            <div className="p-3.5 rounded-xl subtle-surface">
              <div className="text-2xl font-extrabold text-emerald-600">{objResult.correctCount}</div>
              <div className="text-[11px] text-muted">सही उत्तर (+1.00)</div>
            </div>
            <div className="p-3.5 rounded-xl subtle-surface">
              <div className="text-2xl font-extrabold text-rose-600">{objResult.wrongCount}</div>
              <div className="text-[11px] text-muted">गलत (−{objResult.negativeDeduction} कट्टा)</div>
            </div>
            <div className="p-3.5 rounded-xl subtle-surface">
              <div className="text-2xl font-extrabold">{objResult.skippedCount}</div>
              <div className="text-[11px] text-muted">छोडिएको (0.00)</div>
            </div>
            <div className="p-3.5 rounded-xl subtle-surface">
              <div className="text-2xl font-extrabold">{objResult.accuracyPct}%</div>
              <div className="text-[11px] text-muted">शुद्धता</div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setActiveMock(null);
                setObjResult(null);
              }}
              className="px-4 py-2 rounded-xl bg-[var(--brand)] text-[var(--bg-surface)] text-xs font-bold"
            >
              सबै नमुना परीक्षामा फर्कनुहोस्
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveMock(null);
                setObjResult(null);
                setTab("MERIT_450");
              }}
              className="px-4 py-2 rounded-xl subtle-surface text-xs font-bold"
            >
              ४५०-अङ्क मेरिट सिमुलेटरमा हेर्नुहोस् →
            </button>
          </div>
        </div>
      )}

      {/* TAB 2: SUBJECTIVE ANSWER WRITING & GEMINI EXAMINER */}
      {tab === "SUBJECTIVE" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2 justify-end text-xs">
            {(["PAPER-2-GOV", "PAPER-3-CONTEMP", "PAPER-4-SERVICE"] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => generateNewMockPaper(code)}
                disabled={generatingPaper !== null}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl subtle-surface hover:border-[var(--accent-crimson)] font-bold"
              >
                <Sparkles className="w-3.5 h-3.5 text-crimson" />
                {generatingPaper === code ? "बन्दैछ..." : `+१० प्रश्न ${code} AI सेट`}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="space-y-4">
              {subjMocks.map((m) => (
                <div key={m.id} className="card-surface p-5 space-y-3">
                  <div className="text-xs font-bold text-crimson">
                    {m.paper.code} • ३ घण्टा • १०० पूर्णङ्क (उत्तीर्णङ्क ४०)
                  </div>
                  <h2 className="font-extrabold text-sm sm:text-base">{m.titleNe}</h2>
                  <div className="space-y-2">
                    {(m.questions as SubjQuestion[]).map((sq) => (
                      <button
                        key={`${m.id}-${sq.no}`}
                        type="button"
                        onClick={() => {
                          setSelectedSubjQ({ paperCode: m.paper.code, qNe: sq.qNe, qEn: sq.qEn, marks: sq.marks });
                          setSubjFeedback(null);
                        }}
                        className={`w-full text-left p-3 rounded-xl border text-xs sm:text-sm transition ${
                          selectedSubjQ?.qNe === sq.qNe
                            ? "border-[var(--accent-crimson)] bg-rose-50/50 dark:bg-rose-950/40 font-semibold"
                            : "subtle-surface hover:border-[var(--text-primary)]"
                        }`}
                      >
                        <span className="font-bold text-crimson">
                          [{sq.section} • {sq.marks} अङ्क]
                        </span>{" "}
                        {lang === "en" ? sq.qEn : sq.qNe}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="card-surface p-5 space-y-4 h-fit sticky top-20">
              <h2 className="font-extrabold text-base">Gemini AI विषयगत परीक्षक (१० अङ्क मूल्याङ्कन)</h2>
              {selectedSubjQ ? (
                <form onSubmit={submitSubjective} className="space-y-3">
                  <div className="p-3 rounded-xl subtle-surface text-xs sm:text-sm font-bold">
                    ({selectedSubjQ.marks} अङ्क) {lang === "en" ? selectedSubjQ.qEn : selectedSubjQ.qNe}
                  </div>
                  <textarea
                    rows={10}
                    value={subjAnswer}
                    onChange={(e) => setSubjAnswer(e.target.value)}
                    placeholder="आफ्नो उत्तर नेपाली वा English मा परिचय, संवैधानिक/कानुनी धारा, बुँदागत विश्लेषण, बागमती प्रदेश उदाहरण र निष्कर्ष सहित लेख्नुहोस्..."
                    className="w-full p-3.5 rounded-xl subtle-surface text-sm"
                  />
                  <div className="flex items-center justify-between text-xs text-muted">
                    <span>शब्द संख्या: {subjAnswer.trim() ? subjAnswer.trim().split(/\s+/).length : 0}</span>
                    <button
                      type="submit"
                      disabled={submitting || subjAnswer.trim().length < 15}
                      className="px-4 py-2 rounded-xl bg-[var(--brand)] text-[var(--bg-surface)] disabled:opacity-50 font-bold"
                    >
                      {submitting ? "Gemini परीक्षक जाँच्दैछ..." : "AI परीक्षक मूल्याङ्कन लिनुहोस्"}
                    </button>
                  </div>
                </form>
              ) : (
                <p className="text-sm text-muted">बायाँतर्फबाट द्वितीय, तृतीय वा चौथो पत्रको कुनै पनि प्रश्न छान्नुहोस्।</p>
              )}

              {subjFeedback && (
                <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-300 dark:border-amber-800 space-y-3 text-xs sm:text-sm">
                  <div className="flex items-center gap-2 text-amber-900 dark:text-amber-300 font-bold text-xs">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    {subjFeedback.disclaimer}
                  </div>
                  <div className="flex items-baseline justify-between">
                    <div className="text-xl font-extrabold">
                      अभ्यास प्राप्ताङ्क: {subjFeedback.practiceScore} / {subjFeedback.maxMarks}
                    </div>
                    {subjFeedback.provider && (
                      <span className="text-[10px] font-mono text-muted">{subjFeedback.provider}</span>
                    )}
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
                    <div className="p-2 rounded-lg subtle-surface">संरचना (20%): <strong>{subjFeedback.structureScore}/10</strong></div>
                    <div className="p-2 rounded-lg subtle-surface">कानुनी शुद्धता (30%): <strong>{subjFeedback.relevanceScore}/10</strong></div>
                    <div className="p-2 rounded-lg subtle-surface">स्पष्टता (20%): <strong>{subjFeedback.clarityScore}/10</strong></div>
                    <div className="p-2 rounded-lg subtle-surface">पूर्णता (30%): <strong>{subjFeedback.completenessScore}/10</strong></div>
                  </div>
                  <div>
                    <div className="font-bold text-emerald-700 dark:text-emerald-400">सबल पक्ष:</div>
                    <ul className="list-disc pl-5 text-xs space-y-0.5">
                      {subjFeedback.strengths.map((s, i) => <li key={i}>{s}</li>)}
                    </ul>
                  </div>
                  <div>
                    <div className="font-bold text-rose-700 dark:text-rose-400">सुधारका क्षेत्र:</div>
                    <ul className="list-disc pl-5 text-xs space-y-0.5">
                      {subjFeedback.improvements.map((s, i) => <li key={i}>{s}</li>)}
                    </ul>
                  </div>
                  <div className="text-xs text-muted pt-1 border-t border-amber-200 dark:border-amber-800">
                    {subjFeedback.modelStructureTip}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: OFFICIAL 450-MARK INTEGRATED MERIT CALCULATOR */}
      {tab === "MERIT_450" && (
        <div className="card-surface p-6 max-w-4xl space-y-6">
          <div className="space-y-1">
            <h2 className="font-extrabold text-lg flex items-center gap-2">
              <Award className="w-5 h-5 text-crimson" />
              आधिकारिक ४५० पूर्णङ्क एकीकृत परीक्षा मेरिट क्याल्कुलेटर (पाठ्यक्रम पृष्ठ १–३)
            </h2>
            <p className="text-xs text-muted">
              आधिकारिक द्रष्टव्य १२ अनुसार बागमती प्रदेशमा <strong>प्रथम पत्रको शतप्रतिशत (100%) अङ्क</strong> दोस्रो चरणको लिखित परीक्षामा जोडिन्छ र प्रत्येक लिखित पत्रमा न्यूनतम ४० अङ्क अनिवार्य हुन्छ।
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            {[
              { key: "paper1", label: "प्रथम पत्र: AAT (पूर्णङ्क १००, उत्तीर्ण ४०)", max: 100 },
              { key: "paper2", label: "द्वितीय पत्र: शासन प्रणाली (१००, उत्तीर्ण ४०)", max: 100 },
              { key: "paper3", label: "तृतीय पत्र: समसामयिक (१००, उत्तीर्ण ४०)", max: 100 },
              { key: "paper4", label: "चौथो पत्र: सेवा सम्बन्धी (१००, उत्तीर्ण ४०)", max: 100 },
              { key: "itSkill", label: "IT सीप परीक्षण (पूर्णङ्क १०)", max: 10 },
              { key: "groupTest", label: "सामूहिक परीक्षण LGD (पूर्णङ्क १०)", max: 10 },
              { key: "interview", label: "व्यक्तिगत अन्तर्वार्ता (पूर्णङ्क ३०)", max: 30 },
            ].map((field) => (
              <label key={field.key} className="p-3 rounded-xl subtle-surface space-y-1.5 font-bold">
                <span className="block text-[11px] text-muted">{field.label}</span>
                <input
                  type="number"
                  step="0.5"
                  min={0}
                  max={field.max}
                  value={meritInputs[field.key as keyof typeof meritInputs]}
                  onChange={(e) =>
                    setMeritInputs((prev) => ({
                      ...prev,
                      [field.key]: Math.min(field.max, Math.max(0, Number(e.target.value))),
                    }))
                  }
                  className="w-full px-3 py-2 rounded-lg card-surface text-base font-extrabold tabular-nums"
                />
              </label>
            ))}
          </div>

          <div className="p-5 rounded-2xl subtle-surface border-l-4 border-[var(--accent-crimson)] space-y-3">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 tabular-nums">
              <div>
                <div className="text-[11px] text-muted">लिखित कुल (Paper I–IV)</div>
                <div className="text-2xl font-extrabold">{meritEval.writtenTotal} / 400</div>
              </div>
              <div>
                <div className="text-[11px] text-muted">अन्तिम चरण (IT+LGD+Int)</div>
                <div className="text-2xl font-extrabold">{meritEval.finalPhaseTotal} / 50</div>
              </div>
              <div>
                <div className="text-[11px] text-muted">अन्तिम कुल मेरिट योग</div>
                <div className="text-2xl font-extrabold text-crimson">{meritEval.grandTotal} / 450</div>
              </div>
              <div>
                <div className="text-[11px] text-muted">समग्र प्रतिशत</div>
                <div className="text-2xl font-extrabold">{meritEval.overallPercentage}%</div>
              </div>
            </div>
            <div className="pt-3 hairline-t text-sm font-bold">
              स्थिति: {lang === "en" ? meritEval.qualificationStatusEn : meritEval.qualificationStatusNe}
            </div>
            {meritEval.failedPapers.length > 0 && (
              <div className="text-xs text-rose-600 font-semibold">
                न्यूनतम ४० अङ्क नपुगेका पत्र: {meritEval.failedPapers.join(", ")}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 4: OFFICIAL IT SKILL TEST RUBRIC (PAGES 18-19) */}
      {tab === "IT_SKILL" && (
        <div className="card-surface p-6 max-w-2xl space-y-4">
          <h2 className="font-extrabold text-base flex items-center gap-2">
            <Keyboard className="w-5 h-5 text-crimson" />
            आधिकारिक सूचना प्रविधि सीप परीक्षण टाइपिङ अङ्क क्याल्कुलेटर (पाठ्यक्रम पृष्ठ १८–१९)
          </h2>
          <p className="text-xs text-muted">
            आधिकारिक सूत्र: <code>शुद्ध शब्द/मिनेट = (Total words typed - Wrong words) / 5</code> (समय: ५ मिनेट; नेपालीमा Traditional Nepali Unicode अनिवार्य)।
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setTypingLang("ne")}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold ${typingLang === "ne" ? "bg-[var(--brand)] text-[var(--bg-surface)]" : "subtle-surface"}`}
            >
              देवनागरी टाइपिङ (२५+ WPM = २.५० अङ्क)
            </button>
            <button
              type="button"
              onClick={() => setTypingLang("en")}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold ${typingLang === "en" ? "bg-[var(--brand)] text-[var(--bg-surface)]" : "subtle-surface"}`}
            >
              English Typing (30+ WPM = 2.50 Marks)
            </button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <label className="text-xs font-bold space-y-1">
              <span>५ मिनेटमा टाइप गरिएका कुल शब्द</span>
              <input
                type="number"
                min={0}
                value={totalWordsTyped}
                onChange={(e) => setTotalWordsTyped(Number(e.target.value))}
                className="w-full p-2.5 rounded-xl subtle-surface text-sm"
              />
            </label>
            <label className="text-xs font-bold space-y-1">
              <span>गलत शब्द संख्या (Wrong words)</span>
              <input
                type="number"
                min={0}
                value={wrongWords}
                onChange={(e) => setWrongWords(Number(e.target.value))}
                className="w-full p-2.5 rounded-xl subtle-surface text-sm"
              />
            </label>
          </div>
          <div className="p-4 rounded-xl subtle-surface flex items-center justify-between tabular-nums">
            <div>
              <div className="text-xs text-muted">शुद्ध गति (Correct Words/Min)</div>
              <div className="text-2xl font-extrabold">{typingEval.netWpm} WPM</div>
            </div>
            <div className="text-right">
              <div className="text-xs text-muted">प्राप्त हुने आधिकारिक अङ्क</div>
              <div className="text-2xl font-extrabold text-emerald-600">
                {typingEval.marks} / {typingEval.maxMarks.toFixed(2)}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
