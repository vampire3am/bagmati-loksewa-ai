"use client";

import React, { useEffect, useState } from "react";
import { Scale, Search, ExternalLink, BadgeCheck, ChevronDown, ChevronUp } from "lucide-react";
import { useApp } from "@/components/AppContext";

interface LawItem {
  id: string;
  slug: string;
  titleNe: string;
  titleEn: string;
  yearBS: string;
  jurisdiction: "FEDERAL" | "BAGMATI_PROVINCE";
  isOfficialSyllabus: boolean;
  mappedUnitCode: string;
  purposeNe: string;
  purposeEn: string;
  scopeNe: string;
  scopeEn: string;
  keyProvisions: { section: string; summaryNe: string; summaryEn: string }[];
  definitions: { termNe: string; termEn: string; meaningNe: string }[];
  authorities: string[];
  amendments: string[];
  practicalExamples: string[];
  examQuestions: { type: string; questionNe: string; questionEn: string }[];
  sourceUrl: string;
}

export default function LawsPage() {
  const { lang } = useApp();
  const [laws, setLaws] = useState<LawItem[]>([]);
  const [jurisdiction, setJurisdiction] = useState("ALL");
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const params = new URLSearchParams();
    if (jurisdiction !== "ALL") params.set("jurisdiction", jurisdiction);
    if (query.trim()) params.set("q", query.trim());
    fetch(`/api/laws?${params.toString()}`)
      .then((r) => r.json())
      .then((d) => setLaws(d.laws || []));
  }, [jurisdiction, query]);

  return (
    <div className="space-y-6">
      <div className="card-surface p-5 sm:p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="heading-fluid font-extrabold flex items-center gap-2">
            <Scale className="w-6 h-6 text-rose-700" />
            {lang === "en" ? "Nepal & Bagmati Legal Framework Library" : "सङ्घीय तथा बागमती प्रदेश कानुन कोष"}
          </h1>
          <p className="text-xs sm:text-sm text-muted mt-1">
            पाठ्यक्रम द्रष्टव्य १० अनुसार परीक्षा मितिभन्दा ३ महिना अगाडिसम्म कायम रहेका सङ्घीय र बागमती प्रदेश ऐनहरू — सङ्घीय र प्रादेशिक कानुन स्पष्ट छुट्याइएको।
          </p>
        </div>
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ऐन वा दफा खोज्नुहोस्..."
            className="w-full pl-9 pr-3 py-2 rounded-xl subtle-surface text-sm"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {[
          { id: "ALL", label: "सबै कानुन" },
          { id: "BAGMATI_PROVINCE", label: "बागमती प्रदेश ऐन (Provincial)" },
          { id: "FEDERAL", label: "सङ्घीय ऐन र संविधान (Federal)" },
        ].map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setJurisdiction(f.id)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
              jurisdiction === f.id ? "bg-blue-900 text-white" : "subtle-surface hover:border-blue-500"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {laws.map((law) => {
          const isOpen = Boolean(expanded[law.id]);
          return (
            <div key={law.id} className="card-surface overflow-hidden">
              <button
                type="button"
                onClick={() => setExpanded((prev) => ({ ...prev, [law.id]: !isOpen }))}
                className="w-full p-5 text-left flex items-start justify-between gap-4 hover:bg-slate-100/50 dark:hover:bg-slate-800/30 transition"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-[11px]">
                    <span
                      className={`font-bold px-2 py-0.5 rounded-md ${
                        law.jurisdiction === "BAGMATI_PROVINCE"
                          ? "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300"
                          : "bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-300"
                      }`}
                    >
                      {law.jurisdiction === "BAGMATI_PROVINCE" ? "बागमती प्रदेश कानुन" : "सङ्घीय कानुन"}
                    </span>
                    <span className="font-mono font-bold text-muted">{law.mappedUnitCode}</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400">
                      <BadgeCheck className="w-3.5 h-3.5" />
                      {law.isOfficialSyllabus ? "आधिकारिक पाठ्यक्रम" : "पूरक सन्दर्भ"}
                    </span>
                  </div>
                  <h2 className="font-extrabold text-base sm:text-lg">
                    {lang === "en" ? law.titleEn : law.titleNe}
                  </h2>
                  <p className="text-xs sm:text-sm text-muted">
                    {lang === "en" ? law.purposeEn : law.purposeNe}
                  </p>
                </div>
                {isOpen ? <ChevronUp className="w-5 h-5 shrink-0" /> : <ChevronDown className="w-5 h-5 shrink-0" />}
              </button>

              {isOpen && (
                <div className="border-t border-[var(--border-color)] p-5 space-y-5 text-sm">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-3.5 rounded-xl subtle-surface">
                      <div className="font-bold text-xs text-muted">प्रमाणीकरण/वर्ष</div>
                      <div className="font-semibold mt-0.5">{law.yearBS}</div>
                    </div>
                    <div className="p-3.5 rounded-xl subtle-surface">
                      <div className="font-bold text-xs text-muted">लागू क्षेत्र (Scope)</div>
                      <div className="text-xs sm:text-sm mt-0.5">{lang === "en" ? law.scopeEn : law.scopeNe}</div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-bold text-sm mb-2 text-blue-900 dark:text-blue-400">प्रमुख दफा तथा प्रावधानहरू</h3>
                    <div className="space-y-2">
                      {law.keyProvisions.map((kp, idx) => (
                        <div key={idx} className="p-3 rounded-xl subtle-surface border-l-4 border-blue-700">
                          <span className="font-bold">{kp.section}:</span>{" "}
                          {lang === "en" ? kp.summaryEn : kp.summaryNe}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl subtle-surface space-y-1.5">
                      <h4 className="font-bold text-xs uppercase text-muted">जिम्मेवार निकाय (Authorities)</h4>
                      <ul className="list-disc pl-5 text-xs sm:text-sm space-y-1">
                        {law.authorities.map((a, i) => <li key={i}>{a}</li>)}
                      </ul>
                    </div>
                    <div className="p-4 rounded-xl subtle-surface space-y-1.5">
                      <h4 className="font-bold text-xs uppercase text-muted">संशोधन र अद्यावधिक अवस्था</h4>
                      <ul className="list-disc pl-5 text-xs sm:text-sm space-y-1">
                        {law.amendments.map((a, i) => <li key={i}>{a}</li>)}
                      </ul>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900 space-y-1.5">
                    <h4 className="font-bold text-xs text-rose-900 dark:text-rose-300">व्यावहारिक र बागमती प्रदेश उदाहरण</h4>
                    <ul className="list-disc pl-5 text-xs sm:text-sm space-y-1">
                      {law.practicalExamples.map((ex, i) => <li key={i}>{ex}</li>)}
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-bold text-xs uppercase text-muted">सम्भावित परीक्षा प्रश्नहरू</h4>
                    {law.examQuestions.map((eq, i) => (
                      <div key={i} className="p-3 rounded-xl subtle-surface text-xs sm:text-sm">
                        <span className="font-bold text-blue-700 dark:text-blue-400">[{eq.type}]</span>{" "}
                        {lang === "en" ? eq.questionEn : eq.questionNe}
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-end">
                    <a
                      href={law.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      आधिकारिक कानुन स्रोत <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
