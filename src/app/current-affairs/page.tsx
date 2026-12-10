"use client";

import React, { useEffect, useState } from "react";
import { Newspaper, RefreshCw, ExternalLink, BadgeCheck, Clock } from "lucide-react";
import { useApp } from "@/components/AppContext";

interface AffairItem {
  id: string;
  titleNe: string;
  titleEn: string;
  category: string;
  period: string;
  summaryNe: string;
  summaryEn: string;
  examRelevanceNe: string;
  examRelevanceEn: string;
  mappedUnitCode: string;
  sourceName: string;
  sourceUrl: string;
  publishedDate: string;
  retrievedAt: string;
  verificationStatus: string;
  mcqs: { questionNe: string; options: string[]; correctIndex: number }[];
}

export default function CurrentAffairsPage() {
  const { lang } = useApp();
  const [items, setItems] = useState<AffairItem[]>([]);
  const [lastSync, setLastSync] = useState<{ syncedAt: string; status: string; message: string } | null>(null);
  const [category, setCategory] = useState("ALL");
  const [period, setPeriod] = useState("ALL");
  const [syncing, setSyncing] = useState(false);
  const [quizAns, setQuizAns] = useState<Record<string, number>>({});

  const load = async () => {
    const params = new URLSearchParams();
    if (category !== "ALL") params.set("category", category);
    if (period !== "ALL") params.set("period", period);
    const res = await fetch(`/api/current-affairs?${params.toString()}`, { cache: "no-store" });
    const data = await res.json();
    setItems(data.items || []);
    setLastSync(data.lastSync || null);
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category, period]);

  const triggerLiveSync = async () => {
    setSyncing(true);
    try {
      await fetch("/api/current-affairs", { method: "POST" });
      await load();
    } finally {
      setSyncing(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="card-surface p-5 sm:p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="heading-fluid font-extrabold flex items-center gap-2">
            <Newspaper className="w-6 h-6 text-emerald-600" />
            {lang === "en" ? "Live Current Affairs & Daily Bagmati GK" : "समसामयिक घटनाक्रम तथा दैनिक बागमती GK"}
          </h1>
          <p className="text-xs sm:text-sm text-muted mt-1">
            आधिकारिक सरकारी स्रोत (spsc.bagamati.gov.np, NPC, MoF, NRB, बागमती प्रदेश सरकार) बाट मात्र प्रमाणित अद्यावधिक।
          </p>
          {lastSync && (
            <div className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full subtle-surface">
              <Clock className="w-3.5 h-3.5 text-blue-600" />
              अन्तिम सिङ्क: {new Date(lastSync.syncedAt).toLocaleString()} ({lastSync.status})
            </div>
          )}
        </div>
        <button
          type="button"
          onClick={triggerLiveSync}
          disabled={syncing}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 disabled:opacity-60 text-white text-xs font-bold transition shrink-0"
        >
          <RefreshCw className={`w-4 h-4 ${syncing ? "animate-spin" : ""}`} />
          {syncing ? "spsc.bagamati.gov.np सिङ्क हुँदैछ..." : "आधिकारिक पोर्टल प्रत्यक्ष सिङ्क"}
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 text-xs">
        {[
          { id: "ALL", label: "सबै अवधि" },
          { id: "DAILY", label: "दैनिक (Daily)" },
          { id: "WEEKLY", label: "साप्ताहिक (Weekly)" },
          { id: "MONTHLY", label: "मासिक (Monthly)" },
        ].map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setPeriod(p.id)}
            className={`px-3 py-1.5 rounded-xl font-bold ${
              period === p.id ? "bg-blue-900 text-white" : "subtle-surface"
            }`}
          >
            {p.label}
          </button>
        ))}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="px-3 py-1.5 rounded-xl subtle-surface font-bold"
        >
          <option value="ALL">सबै विषय वर्ग</option>
          <option value="BAGMATI_PROVINCE">बागमती प्रदेश विशेष</option>
          <option value="NATIONAL">राष्ट्रिय समाचार</option>
          <option value="INTERNATIONAL">अन्तर्राष्ट्रिय</option>
          <option value="POLICY_LAW">नयाँ नीति र कानुन</option>
          <option value="ECONOMY">आर्थिक सूचक</option>
          <option value="GOV_DECISION">सरकारी निर्णय</option>
        </select>
      </div>

      {/* Feed */}
      <div className="space-y-4">
        {items.map((item) => (
          <article key={item.id} className="card-surface p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-300">
                  {item.category}
                </span>
                <span className="font-mono font-bold text-muted">{item.mappedUnitCode}</span>
                <span className="inline-flex items-center gap-1 text-blue-700 dark:text-blue-400 font-semibold">
                  <BadgeCheck className="w-3.5 h-3.5" /> {item.verificationStatus}
                </span>
              </div>
              <span className="text-muted">मिति: {item.publishedDate}</span>
            </div>

            <h2 className="font-extrabold text-base sm:text-lg">
              {lang === "en" ? item.titleEn : item.titleNe}
            </h2>
            <p className="text-sm leading-relaxed">
              {lang === "en" ? item.summaryEn : item.summaryNe}
            </p>
            <div className="p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 text-xs">
              <strong>परीक्षा सान्दर्भिकता:</strong> {lang === "en" ? item.examRelevanceEn : item.examRelevanceNe}
            </div>

            {item.mcqs.length > 0 && (
              <div className="p-3.5 rounded-xl subtle-surface space-y-2">
                <div className="text-xs font-bold text-blue-900 dark:text-blue-400">दैनिक GK क्विज:</div>
                {item.mcqs.map((mq, idx) => {
                  const key = `${item.id}-${idx}`;
                  const chosen = quizAns[key];
                  return (
                    <div key={key} className="space-y-2">
                      <div className="text-xs sm:text-sm font-semibold">{mq.questionNe}</div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                        {mq.options.map((opt, oIdx) => (
                          <button
                            key={oIdx}
                            type="button"
                            onClick={() => setQuizAns((prev) => ({ ...prev, [key]: oIdx }))}
                            className={`p-2 rounded-lg text-left text-xs border transition ${
                              chosen === undefined
                                ? "border-[var(--border-color)] hover:border-blue-500"
                                : oIdx === mq.correctIndex
                                ? "border-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 font-bold"
                                : chosen === oIdx
                                ? "border-rose-600 bg-rose-50 dark:bg-rose-950/60"
                                : "border-[var(--border-color)] opacity-70"
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--border-color)] text-xs">
              <span className="text-muted">स्रोत: {item.sourceName}</span>
              <a
                href={item.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-bold text-blue-700 dark:text-blue-400 hover:underline"
              >
                मूल आधिकारिक लिङ्क <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
