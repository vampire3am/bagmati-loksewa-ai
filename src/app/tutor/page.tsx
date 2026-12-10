"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Bot, Send, Sparkles, ExternalLink, BadgeCheck, BookOpen } from "lucide-react";
import { useApp } from "@/components/AppContext";

interface Citation {
  title: string;
  citation: string;
  sourceUrl: string;
  verified: boolean;
}

interface ChatMsg {
  id: string;
  role: "USER" | "ASSISTANT";
  content: string;
  citations?: Citation[];
  provider?: string;
}

const QUICK_PROMPTS = [
  { label: "सजिलो भाषामा बुझाइदिनुहोस्", prompt: "नेपालको संविधानमा तीन तहका सरकार बीच सहकारिता, सहअस्तित्व र समन्वय (धारा २३२) सजिलो भाषामा बुझाइदिनुहोस्।", mode: "explain" },
  { label: "१० अङ्कको उत्तर", prompt: "बागमती प्रदेशमा सार्वजनिक सेवा प्रवाह प्रभावकारी बनाउने उपायहरूबारे १० अङ्कको नमुना परीक्षा उत्तर दिनुहोस्।", mode: "ten_mark" },
  { label: "कानुनी प्रावधान", prompt: "भ्रष्टाचार निवारण ऐन, २०५९ र सुशासन ऐन, २०६४ का प्रमुख दफा र बागमती प्रदेशमा लागू हुने प्रावधान व्याख्या गर्नुहोस्।", mode: "legal" },
  { label: "अभ्यास MCQ बनाउनुहोस्", prompt: "बागमती प्रदेश लोक सेवा आयोग ऐन, २०७७ र अन्तरसरकारी वित्त व्यवस्थापन ऐन, २०७४ बाट अभ्यास MCQ बनाउनुहोस्।", mode: "mcq" },
  { label: "द्रुत पुनरावलोकन नोट", prompt: "POSDCORB, Max Weber, F.W. Taylor र Henri Fayol को व्यवस्थापन सिद्धान्तको छोटो पुनरावलोकन नोट बनाउनुहोस्।", mode: "revision" },
];

function TutorInner() {
  const searchParams = useSearchParams();
  const { lang } = useApp();
  const [messages, setMessages] = useState<ChatMsg[]>([]);
  const [conversationId, setConversationId] = useState<string | undefined>();
  const [input, setInput] = useState("");
  const [level, setLevel] = useState<"beginner" | "intermediate" | "advanced">("intermediate");
  const [mode, setMode] = useState<"explain" | "mcq" | "ten_mark" | "compare" | "revision" | "legal">("explain");
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const q = searchParams.get("q");
    if (q) setInput(q);
    fetch("/api/ai/tutor")
      .then((r) => r.json())
      .then((d) => {
        if (d.conversations?.[0]?.messages?.length) {
          setConversationId(d.conversations[0].id);
          setMessages(d.conversations[0].messages);
        }
      })
      .catch(() => {});
  }, [searchParams]);

  const sendPrompt = async (customPrompt?: string, customMode?: typeof mode) => {
    const text = (customPrompt ?? input).trim();
    if (!text || loading) return;
    setLoading(true);
    setInput("");
    const optimistic: ChatMsg = { id: `tmp-${Date.now()}`, role: "USER", content: text };
    setMessages((prev) => [...prev, optimistic]);

    try {
      const res = await fetch("/api/ai/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: text,
          conversationId,
          unitId: searchParams.get("unitId"),
          level,
          language: lang,
          mode: customMode ?? mode,
        }),
      });
      const data = await res.json();
      if (res.ok && data.message) {
        setConversationId(data.conversationId);
        setNotice(data.verificationNotice || "");
        setMessages((prev) => [...prev, data.message]);
      } else {
        setMessages((prev) => [
          ...prev,
          { id: `err-${Date.now()}`, role: "ASSISTANT", content: data.error || "त्रुटि भयो। पुनः प्रयास गर्नुहोस्।" },
        ]);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4 max-w-5xl mx-auto">
      <div className="card-surface p-4 sm:p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <h1 className="heading-fluid font-extrabold flex items-center gap-2">
            <Bot className="w-6 h-6 text-blue-700 dark:text-blue-400" />
            {lang === "en" ? "AI Personal Loksewa Tutor (RAG Verified)" : "AI व्यक्तिगत लोकसेवा ट्युटर (प्रमाणित ज्ञानकोष RAG)"}
          </h1>
          <p className="text-xs text-muted mt-0.5">
            प्लेटफर्मको प्रमाणित आधिकारिक पाठ्यक्रम, बागमती ऐन-कानुन र पाठ्यपुस्तक डेटाबेसबाट स्रोत उद्धरण सहित उत्तर दिन्छ।
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <select
            aria-label="Explanation depth"
            value={level}
            onChange={(e) => setLevel(e.target.value as typeof level)}
            className="px-2.5 py-1.5 rounded-lg subtle-surface font-semibold"
          >
            <option value="beginner">स्तर: आधारभूत (Beginner)</option>
            <option value="intermediate">स्तर: परीक्षा-केन्द्रित (Intermediate)</option>
            <option value="advanced">स्तर: उच्च विश्लेषणात्मक (Advanced)</option>
          </select>
          <select
            aria-label="Response mode"
            value={mode}
            onChange={(e) => setMode(e.target.value as typeof mode)}
            className="px-2.5 py-1.5 rounded-lg subtle-surface font-semibold"
          >
            <option value="explain">व्याख्या (Explain)</option>
            <option value="ten_mark">१० अङ्कको उत्तर</option>
            <option value="revision">छोटो पुनरावलोकन नोट</option>
            <option value="mcq">अभ्यास MCQ</option>
            <option value="legal">कानुनी विश्लेषण</option>
            <option value="compare">अवधारणा तुलना</option>
          </select>
          <button
            type="button"
            onClick={() => {
              setConversationId(undefined);
              setMessages([]);
            }}
            className="px-2.5 py-1.5 rounded-lg subtle-surface font-semibold hover:border-blue-500"
          >
            नयाँ संवाद
          </button>
        </div>
      </div>

      {/* Quick Prompt Chips */}
      <div className="flex flex-wrap gap-2">
        {QUICK_PROMPTS.map((qp) => (
          <button
            key={qp.label}
            type="button"
            onClick={() => sendPrompt(qp.prompt, qp.mode as typeof mode)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full subtle-surface hover:border-blue-500 transition"
          >
            <Sparkles className="w-3.5 h-3.5 text-rose-600" /> {qp.label}
          </button>
        ))}
      </div>

      {/* Chat Transcript */}
      <div className="card-surface p-4 sm:p-5 min-h-[380px] max-h-[58dvh] overflow-y-auto space-y-4">
        {messages.length === 0 && (
          <div className="text-center py-12 space-y-2 text-muted">
            <BookOpen className="w-10 h-10 mx-auto text-blue-600 opacity-70" />
            <div className="font-bold text-sm text-[var(--text-primary)]">
              बागमती अधिकृत सातौँ तह तयारीमा आज कुन विषय पढ्न चाहनुहुन्छ?
            </div>
            <p className="text-xs max-w-md mx-auto">
              नेपाली वा English मा कुनै पनि प्रश्न सोध्नुहोस् — जस्तै: संविधानका धारा, बागमती प्रदेश ऐन, १० अङ्क उत्तर ढाँचा, वा व्यवस्थापन सिद्धान्त।
            </p>
          </div>
        )}

        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex flex-col ${m.role === "USER" ? "items-end" : "items-start"}`}
          >
            <div
              className={`max-w-[92%] sm:max-w-[82%] rounded-2xl p-4 text-sm whitespace-pre-wrap leading-relaxed ${
                m.role === "USER"
                  ? "bg-blue-900 text-white rounded-br-sm"
                  : "subtle-surface rounded-bl-sm"
              }`}
            >
              {m.content}
              {m.role === "ASSISTANT" && m.citations && m.citations.length > 0 && (
                <div className="mt-3 pt-2.5 border-t border-[var(--border-color)] space-y-1">
                  <div className="text-[11px] font-bold text-muted flex items-center gap-1">
                    <BadgeCheck className="w-3.5 h-3.5 text-emerald-600" /> उद्धृत प्रमाणित स्रोतहरू (RAG Citations):
                  </div>
                  {m.citations.slice(0, 3).map((cit, i) => (
                    <div key={i} className="text-[11px] flex items-center justify-between gap-2">
                      <span className="truncate">{cit.title} — {cit.citation}</span>
                      <a
                        href={cit.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 dark:text-blue-400 hover:underline shrink-0 inline-flex items-center gap-0.5"
                      >
                        स्रोत <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                    </div>
                  ))}
                </div>
              )}
              {m.provider && (
                <div className="mt-2 text-[10px] text-muted">Provider: {m.provider}</div>
              )}
            </div>
          </div>
        ))}
        {loading && (
          <div className="text-xs text-muted animate-pulse">
            प्रमाणित ज्ञानकोष खोज्दै र उत्तर तयार पार्दैछ...
          </div>
        )}
      </div>

      {notice && (
        <div className="text-[11px] text-muted px-2">{notice}</div>
      )}

      {/* Input Composer */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendPrompt();
        }}
        className="flex gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="प्रश्न लेख्नुहोस्... (उदा: 'अन्तरसरकारी वित्त व्यवस्थापन ऐन २०७४ का मुख्य बुँदा बुझाइदिनुहोस्')"
          className="flex-1 px-4 py-3 rounded-xl card-surface text-sm"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="px-5 py-3 rounded-xl bg-blue-900 hover:bg-blue-800 disabled:opacity-50 text-white font-bold text-sm inline-flex items-center gap-1.5 transition"
        >
          <Send className="w-4 h-4" /> सोध्नुहोस्
        </button>
      </form>
    </div>
  );
}

export default function TutorPage() {
  return (
    <Suspense fallback={<div className="card-surface p-8 text-center text-muted">AI ट्युटर लोड हुँदैछ...</div>}>
      <TutorInner />
    </Suspense>
  );
}
