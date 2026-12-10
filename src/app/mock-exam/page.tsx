"use client";

import React, { useEffect, useState } from "react";
import { ClipboardCheck, Clock, Flag, CheckCircle2, AlertTriangle, Keyboard } from "lucide-react";
import { useApp } from "@/components/AppContext";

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
  const [tab, setTab] = useState<"OBJECTIVE" | "SUBJECTIVE" | "IT_SKILL">("OBJECTIVE");
  const [activeMock, setActiveMock] = useState<MockItem | null>(null);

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
  } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Official IT Skill Test Typing WPM Calculator (Syllabus Pages 18-19)
  const [typingLang, setTypingLang] = useState<"ne" | "en">("ne");
  const [totalWordsTyped, setTotalWordsTyped] = useState(140);
  const [wrongWords, setWrongWords] = useState(10);

  useEffect(() => {
    fetch("/api/mocks")
      .then((r) => r.json())
      .then((d) => setMocks(d.mocks || []));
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
      setObjResult({
        score: data.attempt.score,
        maxScore: data.attempt.maxScore,
        correctCount: data.attempt.correctCount,
        wrongCount: data.attempt.wrongCount,
        skippedCount: data.attempt.skippedCount,
        accuracyPct: data.attempt.accuracyPct,
        negativeDeduction: data.negativeDeduction,
        passed: data.passed,
      });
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

  // Official Syllabus Page 18-19 Typing Formula
  const netWpm = Math.max(0, Number(((totalWordsTyped - wrongWords) / 5).toFixed(2)));
  const calcTypingMarks = () => {
    if (typingLang === "ne") {
      if (netWpm < 5) return 0;
      if (netWpm >= 25) return 2.5;
      return Number((0.5 + Math.floor((netWpm - 5) / 2.5) * 0.25).toFixed(2));
    }
    if (netWpm < 6) return 0;
    if (netWpm >= 30) return 2.5;
    return Number((0.5 + Math.floor((netWpm - 6) / 3) * 0.25).toFixed(2));
  };

  const objMocks = mocks.filter((m) => m.examType === "OBJECTIVE");
  const subjMocks = mocks.filter((m) => m.examType === "SUBJECTIVE");

  return (
    <div className="space-y-6">
      <div className="card-surface p-5 sm:p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="heading-fluid font-extrabold flex items-center gap-2">
            <ClipboardCheck className="w-6 h-6 text-rose-700" />
            {lang === "en" ? "Mock Examination Center (Papers I–IV + IT Skill)" : "नमुना परीक्षा केन्द्र (प्रथम–चौथो पत्र र IT सीप परीक्षण)"}
          </h1>
          <p className="text-xs sm:text-sm text-muted mt-1">
            बागमती प्रदेश लोक सेवा आयोगको वास्तविक समयसीमा, अङ्कभार र २०% नेगेटिभ मार्किङमा आधारित परीक्षा सिमुलेटर।
          </p>
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          {[
            { id: "OBJECTIVE", label: "प्रथम पत्र (वस्तुगत)" },
            { id: "SUBJECTIVE", label: "द्वितीय–चौथो पत्र (विषयगत)" },
            { id: "IT_SKILL", label: "IT टाइपिङ स्कोर क्याल्कुलेटर" },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setTab(t.id as typeof tab);
                setActiveMock(null);
              }}
              className={`px-3.5 py-2 rounded-xl font-bold ${
                tab === t.id ? "bg-blue-900 text-white" : "subtle-surface"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: OBJECTIVE MOCK SIMULATOR */}
      {tab === "OBJECTIVE" && !activeMock && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {objMocks.map((m) => (
            <div key={m.id} className="card-surface p-5 space-y-3">
              <div className="text-xs font-bold text-rose-700 dark:text-rose-400">
                {m.paper.code} • समय: {m.durationMinutes} मिनेट • -{m.negativeMarkingPct}% Negative Marking
              </div>
              <h2 className="font-extrabold text-base">{lang === "en" ? m.titleEn : m.titleNe}</h2>
              <p className="text-xs text-muted">
                प्रश्न संख्या: {m.questions.length} • उत्तीर्णङ्क: {m.passMarks} ({Math.round((m.passMarks / Math.max(1, m.fullMarks)) * 100)}%)
              </p>
              <button
                type="button"
                onClick={() => startObjective(m)}
                className="px-4 py-2.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold transition"
              >
                परीक्षा सुरु गर्नुहोस् →
              </button>
            </div>
          ))}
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
                            ? "border-blue-700 bg-blue-50 dark:bg-blue-950/60 border-2 font-bold"
                            : "subtle-surface hover:border-blue-400"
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
                      <Flag className="w-3.5 h-3.5" /> {flagged[q.id] ? "समीक्षामा चिह्नित" : "पछिका लागि चिह्न लगाउनुहोस्"}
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
                          className="px-4 py-2 rounded-xl bg-blue-900 text-white text-xs font-bold"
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

          {/* Question Palette */}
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
                    className={`h-9 rounded-lg text-xs font-bold transition ${
                      i === qIdx
                        ? "ring-2 ring-blue-600"
                        : ""
                    } ${
                      flg
                        ? "bg-amber-500 text-white"
                        : ans
                        ? "bg-emerald-600 text-white"
                        : "subtle-surface"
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
              className="w-full py-2.5 rounded-xl bg-rose-700 hover:bg-rose-600 text-white text-xs font-bold mt-2"
            >
              अहिले नै समाप्त गरी नतिजा हेर्नुहोस्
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
              नमुना परीक्षा नतिजा प्रतिवेदन
            </h2>
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold ${
                objResult.passed
                  ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                  : "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300"
              }`}
            >
              {objResult.passed ? "उत्तीर्ण (PASS)" : "थप अभ्यास आवश्यक"}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center">
            <div className="p-3.5 rounded-xl subtle-surface">
              <div className="text-2xl font-extrabold text-blue-700 dark:text-blue-400">
                {objResult.score} / {objResult.maxScore}
              </div>
              <div className="text-[11px] text-muted">कुल प्राप्त अङ्क</div>
            </div>
            <div className="p-3.5 rounded-xl subtle-surface">
              <div className="text-2xl font-extrabold text-emerald-600">{objResult.correctCount}</div>
              <div className="text-[11px] text-muted">सही उत्तर</div>
            </div>
            <div className="p-3.5 rounded-xl subtle-surface">
              <div className="text-2xl font-extrabold text-rose-600">{objResult.wrongCount}</div>
              <div className="text-[11px] text-muted">गलत (-{objResult.negativeDeduction} कट्टा)</div>
            </div>
            <div className="p-3.5 rounded-xl subtle-surface">
              <div className="text-2xl font-extrabold">{objResult.skippedCount}</div>
              <div className="text-[11px] text-muted">छोडिएको</div>
            </div>
            <div className="p-3.5 rounded-xl subtle-surface">
              <div className="text-2xl font-extrabold">{objResult.accuracyPct}%</div>
              <div className="text-[11px] text-muted">शुद्धता</div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setActiveMock(null);
              setObjResult(null);
            }}
            className="px-4 py-2 rounded-xl bg-blue-900 text-white text-xs font-bold"
          >
            सबै नमुना परीक्षामा फर्कनुहोस्
          </button>
        </div>
      )}

      {/* TAB 2: SUBJECTIVE ANSWER WRITING & AI PRACTICE FEEDBACK */}
      {tab === "SUBJECTIVE" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="space-y-4">
            {subjMocks.map((m) => (
              <div key={m.id} className="card-surface p-5 space-y-3">
                <div className="text-xs font-bold text-blue-700 dark:text-blue-400">
                  {m.paper.code} • ३ घण्टा • १०० पूर्णङ्क
                </div>
                <h2 className="font-extrabold text-sm sm:text-base">{m.titleNe}</h2>
                <div className="space-y-2">
                  {(m.questions as SubjQuestion[]).map((sq) => (
                    <button
                      key={sq.no}
                      type="button"
                      onClick={() => {
                        setSelectedSubjQ({ paperCode: m.paper.code, qNe: sq.qNe, qEn: sq.qEn, marks: sq.marks });
                        setSubjFeedback(null);
                      }}
                      className={`w-full text-left p-3 rounded-xl border text-xs sm:text-sm transition ${
                        selectedSubjQ?.qNe === sq.qNe
                          ? "border-blue-600 bg-blue-50 dark:bg-blue-950/50 font-semibold"
                          : "subtle-surface hover:border-blue-400"
                      }`}
                    >
                      <span className="font-bold text-rose-700 dark:text-rose-400">
                        [{sq.section} • {sq.marks} अङ्क]
                      </span>{" "}
                      {lang === "en" ? sq.qEn : sq.qNe}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="card-surface p-5 space-y-4 h-fit">
            <h2 className="font-extrabold text-base">विषयगत उत्तर लेखन अभ्यास (५ / १० अङ्क)</h2>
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
                    className="px-4 py-2 rounded-xl bg-blue-900 hover:bg-blue-800 disabled:opacity-50 text-white font-bold"
                  >
                    {submitting ? "मूल्याङ्कन हुँदैछ..." : "AI अभ्यास प्रतिक्रिया लिनुहोस्"}
                  </button>
                </div>
              </form>
            ) : (
              <p className="text-sm text-muted">बायाँतर्फबाट कुनै पनि द्वितीय, तृतीय वा चौथो पत्रको प्रश्न छान्नुहोस्।</p>
            )}

            {subjFeedback && (
              <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-300 dark:border-amber-800 space-y-3 text-xs sm:text-sm">
                <div className="flex items-center gap-2 text-amber-900 dark:text-amber-300 font-bold text-xs">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  {subjFeedback.disclaimer}
                </div>
                <div className="text-xl font-extrabold">
                  अभ्यास प्राप्ताङ्क: {subjFeedback.practiceScore} / {subjFeedback.maxMarks}
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
                  <div className="p-2 rounded-lg subtle-surface">संरचना: <strong>{subjFeedback.structureScore}/10</strong></div>
                  <div className="p-2 rounded-lg subtle-surface">सान्दर्भिकता: <strong>{subjFeedback.relevanceScore}/10</strong></div>
                  <div className="p-2 rounded-lg subtle-surface">स्पष्टता: <strong>{subjFeedback.clarityScore}/10</strong></div>
                  <div className="p-2 rounded-lg subtle-surface">पूर्णता: <strong>{subjFeedback.completenessScore}/10</strong></div>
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
      )}

      {/* TAB 3: OFFICIAL IT SKILL TEST RUBRIC (PAGES 18-19) */}
      {tab === "IT_SKILL" && (
        <div className="card-surface p-6 max-w-2xl space-y-4">
          <h2 className="font-extrabold text-base flex items-center gap-2">
            <Keyboard className="w-5 h-5 text-blue-700" />
            आधिकारिक सूचना प्रविधि सीप परीक्षण टाइपिङ अङ्क क्याल्कुलेटर (पाठ्यक्रम पृष्ठ १८–१९)
          </h2>
          <p className="text-xs text-muted">
            आधिकारिक सूत्र: <code>शुद्ध शब्द/मिनेट = (Total words typed - Wrong words) / 5</code> (समय: ५ मिनेट; नेपालीमा Traditional Nepali Unicode अनिवार्य)।
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setTypingLang("ne")}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold ${typingLang === "ne" ? "bg-blue-900 text-white" : "subtle-surface"}`}
            >
              देवनागरी टाइपिङ (२५+ WPM = २.५० अङ्क)
            </button>
            <button
              type="button"
              onClick={() => setTypingLang("en")}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold ${typingLang === "en" ? "bg-blue-900 text-white" : "subtle-surface"}`}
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
          <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-950/40 flex items-center justify-between">
            <div>
              <div className="text-xs text-muted">शुद्ध गति (Correct Words/Min)</div>
              <div className="text-2xl font-extrabold">{netWpm} WPM</div>
            </div>
            <div className="text-right">
              <div className="text-xs text-muted">प्राप्त हुने आधिकारिक अङ्क</div>
              <div className="text-2xl font-extrabold text-emerald-600">{calcTypingMarks()} / 2.50</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
