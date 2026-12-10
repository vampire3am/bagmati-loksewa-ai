"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { FileArchive, ExternalLink, AlertCircle, BarChart } from "lucide-react";
import { useApp } from "@/components/AppContext";

interface PrevPaper {
  id: string;
  yearBS: string;
  paperCode: string;
  titleNe: string;
  titleEn: string;
  status: string;
  pdfUrl: string | null;
  sourceUrl: string;
  verified: boolean;
  topicFrequency: { topic: string; weight: string }[];
}

export default function PreviousPapersPage() {
  const { lang } = useApp();
  const [papers, setPapers] = useState<PrevPaper[]>([]);

  useEffect(() => {
    fetch("/api/previous-papers")
      .then((r) => r.json())
      .then((d) => setPapers(d.papers || []));
  }, []);

  return (
    <div className="space-y-6">
      <div className="card-surface p-5 sm:p-6">
        <h1 className="heading-fluid font-extrabold flex items-center gap-2">
          <FileArchive className="w-6 h-6 text-blue-700" />
          {lang === "en" ? "Previous Question Papers Repository" : "विगतका आधिकारिक प्रश्नपत्र सङ्ग्रह"}
        </h1>
        <p className="text-xs sm:text-sm text-muted mt-1">
          सामग्री विश्वसनीयता नीति: केवल आधिकारिक रूपमा प्रमाणित प्रश्नपत्र मात्र प्रकाशित गरिन्छ; अप्रमाणित वा काल्पनिक विगत प्रश्न कहिल्यै बनाइँदैन। प्रशासक प्यानलबाट प्रमाणित PDF अपलोड गर्न सकिन्छ।
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {papers.map((p) => (
          <div key={p.id} className="card-surface p-5 space-y-3.5">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-mono font-bold px-2.5 py-0.5 rounded bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-300">
                {p.yearBS} • {p.paperCode}
              </span>
              {p.verified ? (
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold">
                  प्रमाणित PDF उपलब्ध
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300 font-bold">
                  <AlertCircle className="w-3.5 h-3.5" /> Not yet available – awaiting verified source
                </span>
              )}
            </div>

            <h2 className="font-extrabold text-sm sm:text-base">
              {lang === "en" ? p.titleEn : p.titleNe}
            </h2>

            {!p.verified && (
              <div className="p-3 rounded-xl subtle-surface text-xs text-muted">
                <strong>स्थिति:</strong> Not yet available – awaiting verified source. (प्रमाणित आधिकारिक प्रश्नपत्र प्राप्त हुनासाथ प्रशासक प्यानलमार्फत यहाँ प्रकाशन गरिनेछ।)
              </div>
            )}

            <div className="space-y-1.5">
              <div className="text-xs font-bold flex items-center gap-1 text-blue-900 dark:text-blue-400">
                <BarChart className="w-3.5 h-3.5" /> पाठ्यक्रम अनुसार उच्च महत्त्वका क्षेत्रहरू:
              </div>
              <div className="flex flex-wrap gap-1.5">
                {p.topicFrequency.map((tf, i) => (
                  <span key={i} className="text-[11px] px-2.5 py-1 rounded-lg subtle-surface">
                    {tf.topic} • <strong>{tf.weight}</strong>
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-[var(--border-color)] text-xs">
              <a
                href={p.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 dark:text-blue-400 font-bold inline-flex items-center gap-1 hover:underline"
              >
                SPSC आधिकारिक पोर्टल <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <Link href="/admin" className="text-muted hover:text-[var(--text-primary)] underline">
                प्रमाणित PDF अपलोड →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
