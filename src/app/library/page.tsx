"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { BookOpen, Search, BadgeCheck, CheckCircle2 } from "lucide-react";
import { useApp } from "@/components/AppContext";

interface FlatUnit {
  id: string;
  code: string;
  subjectArea: string;
  titleNe: string;
  titleEn: string;
  paperCode: string;
  paperTitleNe: string;
  sectionTitleNe: string;
  slug: string;
  verificationStatus: string;
  status: string;
  mcqCount: number;
}

export default function LibraryPage() {
  const { lang } = useApp();
  const [units, setUnits] = useState<FlatUnit[]>([]);
  const [subjectStats, setSubjectStats] = useState<
    Record<string, { labelNe: string; labelEn: string; total: number; completed: number; color: string }>
  >({});
  const [selectedSubject, setSelectedSubject] = useState("ALL");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/syllabus")
      .then((r) => r.json())
      .then((data) => {
        setSubjectStats(data.subjectStats || {});
        const flat: FlatUnit[] = [];
        for (const p of data.version?.papers || []) {
          for (const s of p.sections || []) {
            for (const u of s.units || []) {
              flat.push({
                id: u.id,
                code: u.code,
                subjectArea: u.subjectArea,
                titleNe: u.titleNe,
                titleEn: u.titleEn,
                paperCode: p.code,
                paperTitleNe: p.titleNe,
                sectionTitleNe: s.titleNe,
                slug: u.textbookTopic?.slug || u.code.toLowerCase(),
                verificationStatus: u.textbookTopic?.verificationStatus || "AI_REVIEWED",
                status: u.progress?.status || "NOT_STARTED",
                mcqCount: u._count?.mcqQuestions || 0,
              });
            }
          }
        }
        setUnits(flat);
        setLoading(false);
      });
  }, []);

  const filtered = useMemo(() => {
    return units.filter((u) => {
      if (selectedSubject !== "ALL" && u.subjectArea !== selectedSubject) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        return `${u.code} ${u.titleNe} ${u.titleEn} ${u.sectionTitleNe}`.toLowerCase().includes(q);
      }
      return true;
    });
  }, [units, selectedSubject, query]);

  return (
    <div className="space-y-6">
      <div className="card-surface p-5 sm:p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="heading-fluid font-extrabold">
            {lang === "en" ? "Complete Subject Digital Textbook Library" : "सम्पूर्ण विषयगत डिजिटल पाठ्यपुस्तक पुस्तकालय"}
          </h1>
          <p className="text-xs sm:text-sm text-muted mt-1">
            सबै १०१ आधिकारिक पाठ्यक्रम एकाइहरू — प्रत्येक अध्यायमा परिचय, विस्तृत व्याख्या, संवैधानिक/कानुनी प्रावधान, बागमती उदाहरण, प्रश्नोत्तर र पुनरावलोकन सूची।
          </p>
        </div>
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={lang === "en" ? "Search chapters, laws, codes..." : "अध्याय, कोड वा विषय खोज्नुहोस्..."}
            className="w-full pl-9 pr-3 py-2 rounded-xl subtle-surface text-sm"
          />
        </div>
      </div>

      {/* Subject Filter Chips */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSelectedSubject("ALL")}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
            selectedSubject === "ALL"
              ? "bg-blue-900 text-white"
              : "subtle-surface hover:border-blue-500"
          }`}
        >
          सबै विषय ({units.length})
        </button>
        {Object.entries(subjectStats).map(([key, meta]) => (
          <button
            key={key}
            type="button"
            onClick={() => setSelectedSubject(key)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
              selectedSubject === key
                ? "bg-blue-900 text-white"
                : "subtle-surface hover:border-blue-500"
            }`}
          >
            {lang === "en" ? meta.labelEn : meta.labelNe} ({meta.total})
          </button>
        ))}
      </div>

      {loading ? (
        <div className="card-surface p-8 text-center text-muted">डिजिटल पाठ्यपुस्तक लोड हुँदैछ...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((u) => (
            <Link
              key={u.id}
              href={`/library/${u.slug}`}
              className="card-surface p-4 hover:border-blue-500 hover:shadow-md transition flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="font-mono font-bold px-2 py-0.5 rounded-md bg-blue-50 text-blue-900 dark:bg-blue-950 dark:text-blue-300">
                    {u.code}
                  </span>
                  <span className="flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-semibold">
                    {u.verificationStatus === "HUMAN_VERIFIED" || u.verificationStatus === "PUBLISHED" ? (
                      <>
                        <BadgeCheck className="w-3.5 h-3.5" /> प्रमाणित
                      </>
                    ) : (
                      <span className="text-amber-600 dark:text-amber-400">AI Reviewed</span>
                    )}
                  </span>
                </div>
                <h2 className="font-bold text-sm sm:text-base mt-2 leading-snug">
                  {lang === "en" ? u.titleEn : u.titleNe}
                </h2>
                <div className="text-xs text-muted mt-1 line-clamp-1">{u.sectionTitleNe}</div>
              </div>

              <div className="flex items-center justify-between pt-2.5 border-t border-[var(--border-color)] text-xs">
                <span className="flex items-center gap-1 text-muted">
                  {(u.status === "COMPLETED" || u.status === "REVISED") && (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  )}
                  MCQ: {u.mcqCount}
                </span>
                <span className="inline-flex items-center gap-1 font-bold text-blue-700 dark:text-blue-400">
                  <BookOpen className="w-3.5 h-3.5" /> पढ्नुहोस् →
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
