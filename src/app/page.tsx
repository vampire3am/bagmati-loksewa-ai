"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, ArrowRight, Sun, Moon } from "lucide-react";
import { useApp, LangMode } from "@/components/AppContext";

const EXAM_LEDGER = [
  {
    code: "I",
    phaseNe: "प्रथम चरण · वस्तुगत",
    phaseEn: "Phase I · Objective",
    titleNe: "प्रशासनिक अभिरुचि परीक्षण (AAT)",
    titleEn: "Administrative Aptitude Test",
    metaNe: "१०० प्रश्न · ९० मिनेट · २०% कट्टा",
    metaEn: "100 MCQs · 90 min · −20% rule",
    marks: "100",
    href: "/mcq",
  },
  {
    code: "II",
    phaseNe: "द्वितीय चरण · विषयगत",
    phaseEn: "Phase II · Subjective",
    titleNe: "शासन प्रणाली",
    titleEn: "Governance System",
    metaNe: "१० प्रश्न × १० अङ्क · ३ घण्टा",
    metaEn: "10 Qs × 10m · 3 hrs",
    marks: "100",
    href: "/library",
  },
  {
    code: "III",
    phaseNe: "द्वितीय चरण · विषयगत",
    phaseEn: "Phase II · Subjective",
    titleNe: "समसामयिक विषयहरू",
    titleEn: "Contemporary Issues",
    metaNe: "सामाजिक · आर्थिक · वातावरण र विकास",
    metaEn: "Social · Economy · Environment",
    marks: "100",
    href: "/current-affairs",
  },
  {
    code: "IV",
    phaseNe: "द्वितीय चरण · सेवा सम्बन्धी",
    phaseEn: "Phase II · Service Group",
    titleNe: "सामान्य प्रशासन तथा आर्थिक प्रशासन",
    titleEn: "General Admin & Financial Admin",
    metaNe: "कार्यालय · बागमती ऐन · बजेट र लेखा",
    metaEn: "Office · Bagmati Acts · Public Finance",
    marks: "100",
    href: "/laws",
  },
  {
    code: "V",
    phaseNe: "अन्तिम चरण · प्रयोगात्मक र मौखिक",
    phaseEn: "Final Phase · Practical & Oral",
    titleNe: "IT सीप, सामूहिक परीक्षण र अन्तर्वार्ता",
    titleEn: "IT Skill, Group Test & Interview",
    metaNe: "युनिकोड टाइपिङ · LGD · व्यक्तिगत अन्तर्वार्ता",
    metaEn: "Unicode Typing · LGD · Oral Board",
    marks: "50",
    href: "/mock-exam",
  },
];

const CAPABILITIES = [
  {
    num: "01",
    titleNe: "सम्पूर्ण आधिकारिक पाठ्यक्रम र डिजिटल पाठ्यपुस्तक",
    titleEn: "100% Official Syllabus & Digital Monograph",
    descNe:
      "बागमती प्रदेश लोक सेवा आयोगको मिति २०७९/०८/११ बाट लागू सम्पूर्ण १०१ एकाइहरू — प्रत्येक अध्यायमा संवैधानिक धारा, तुलनात्मक तालिका, बागमती प्रदेश उदाहरण र पुनरावलोकन जाँचसूची।",
    descEn:
      "Every single one of the 101 official Bagmati PPSC units mapped directly to bilingual chapters with constitutional provisions, comparison tables, Bagmati examples, and checklists.",
    href: "/syllabus",
    ctaNe: "पाठ्यक्रम खोल्नुहोस्",
    ctaEn: "Inspect syllabus",
  },
  {
    num: "02",
    titleNe: "प्रमाणित ज्ञानकोषमा आधारित AI व्यक्तिगत ट्युटर",
    titleEn: "Citation-Grounded RAG Personal Tutor",
    descNe:
      "नेपालको संविधान २०७२, सङ्घीय तथा बागमती प्रदेश ऐन र आधिकारिक पाठ्यपुस्तकबाट प्रत्यक्ष स्रोत उद्धरण सहित १० अङ्क उत्तर ढाँचा, तुलना र सजिलो व्याख्या।",
    descEn:
      "Retrieves verified provisions from the Constitution of Nepal 2072, Bagmati Province statutes, and syllabus chapters to craft 10-mark frameworks, notes, and explanations with citations.",
    href: "/tutor",
    ctaNe: "AI ट्युटर प्रयोग गर्नुहोस्",
    ctaEn: "Open AI tutor",
  },
  {
    num: "03",
    titleNe: "वास्तविक परीक्षा सिमुलेटर र IT टाइपिङ मूल्याङ्कन",
    titleEn: "Examination Simulator & Typing Rubric",
    descNe:
      "९० मिनेटको वस्तुगत नमुना परीक्षा (२०% नेगेटिभ मार्किङ), द्वितीय–चौथो पत्रको विषयगत उत्तर लेखन प्रतिक्रिया र आधिकारिक पृष्ठ १८–१९ अनुसार देवनागरी/अङ्ग्रेजी WPM गणना।",
    descEn:
      "Timed Paper I simulations with exact −20% marking, structured practice feedback for Papers II–IV subjective essays, and the official syllabus WPM formula calculator.",
    href: "/mock-exam",
    ctaNe: "नमुना परीक्षा दिनुहोस्",
    ctaEn: "Launch simulator",
  },
  {
    num: "04",
    titleNe: "SM-2 फ्ल्यासकार्ड र प्रत्यक्ष SPSC सूचना सिङ्क",
    titleEn: "SM-2 Spaced Repetition & Live Portal Sync",
    descNe:
      "संविधान, बागमती सामान्य ज्ञान र ऐनका दफाहरू दीर्घकालीन स्मरणका लागि SM-2 प्रणाली, साथै spsc.bagamati.gov.np बाट प्रमाणित विज्ञापन र सूचनाको प्रत्यक्ष अद्यावधिक।",
    descEn:
      "Scientifically scheduled SM-2 memory decks across 12 exam categories paired with verifiable notice synchronization directly from the Bagmati PPSC portal.",
    href: "/flashcards",
    ctaNe: "पुनरावलोकन सुरु गर्नुहोस्",
    ctaEn: "Review flashcards",
  },
];

export default function MinimalistLandingPage() {
  const { lang, setLang, theme, setTheme } = useApp();
  const isEn = lang === "en";

  return (
    <div className="min-h-dvh bg-[var(--bg-page)] text-[var(--text-primary)] selection:bg-[var(--accent-crimson)]/15">
      {/* Quiet Single-Row Navigation */}
      <header className="sticky top-0 z-30 bg-[var(--bg-page)]/88 backdrop-blur-md hairline-b">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 group">
            <span className="w-7 h-7 rounded-md bg-[var(--brand)] text-[var(--bg-surface)] flex items-center justify-center text-xs font-bold tracking-tight transition-expo group-hover:scale-105">
              बा
            </span>
            <span className="font-bold text-sm tracking-tight">
              {isEn ? "Bagmati Loksewa" : "बागमती लोकसेवा"}
              <span className="text-crimson font-normal ml-1">AI</span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden md:flex items-center gap-7 text-[13px] font-medium text-muted">
            <Link href="/syllabus" className="hover:text-[var(--text-primary)] transition-colors">
              {isEn ? "Syllabus" : "पाठ्यक्रम"}
            </Link>
            <Link href="/library" className="hover:text-[var(--text-primary)] transition-colors">
              {isEn ? "Library" : "पाठ्यपुस्तक"}
            </Link>
            <Link href="/laws" className="hover:text-[var(--text-primary)] transition-colors">
              {isEn ? "Laws" : "ऐन-कानुन"}
            </Link>
            <Link href="/tutor" className="hover:text-[var(--text-primary)] transition-colors">
              {isEn ? "AI Tutor" : "AI ट्युटर"}
            </Link>
            <Link href="/mock-exam" className="hover:text-[var(--text-primary)] transition-colors">
              {isEn ? "Mock Exam" : "नमुना परीक्षा"}
            </Link>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <div role="group" aria-label="Language" className="flex items-center text-xs font-medium border border-[var(--border-color)] rounded-full p-0.5">
              {(
                [
                  { id: "ne", label: "ने" },
                  { id: "en", label: "EN" },
                ] as { id: LangMode; label: string }[]
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setLang(opt.id)}
                  className={`px-2.5 py-1 rounded-full transition-colors ${
                    (opt.id === "ne" && lang !== "en") || lang === opt.id
                      ? "bg-[var(--brand)] text-[var(--bg-surface)]"
                      : "text-muted hover:text-[var(--text-primary)]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label="Toggle color theme"
              className="p-2 rounded-full border border-[var(--border-color)] text-muted hover:text-[var(--text-primary)] transition-colors"
            >
              {theme === "dark" ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>

            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--brand)] text-[var(--bg-surface)] text-xs font-semibold hover:opacity-90 transition-expo"
            >
              <span>{isEn ? "Enter" : "प्रवेश"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Asymmetrical Editorial Hero */}
        <section className="py-16 sm:py-24 lg:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          <div className="lg:col-span-7 space-y-7 reveal">
            <div className="inline-flex items-center gap-2.5 text-xs font-medium text-muted">
              <span className="w-2 h-2 rounded-full bg-[var(--accent-crimson)]" />
              <span>
                {isEn
                  ? "Bagmati Province Public Service Commission · Officer 7th Level"
                  : "प्रदेश लोक सेवा आयोग, बागमती प्रदेश · अधिकृतस्तर सातौँ तह"}
              </span>
            </div>

            <h1 className="hero-display font-display font-normal tracking-tight">
              {isEn ? (
                <>
                  Quiet precision for{" "}
                  <span className="italic text-crimson">Section Officer</span>{" "}
                  mastery.
                </>
              ) : (
                <span className="font-bold tracking-tight block leading-[1.18]">
                  शाखा अधिकृत तयारीको{" "}
                  <span className="text-crimson">प्रामाणिक र शान्त</span>{" "}
                  डिजिटल अध्ययन कक्ष।
                </span>
              )}
            </h1>

            <p className="text-base sm:text-lg text-muted max-w-[56ch] leading-relaxed">
              {isEn
                ? "Built strictly around the official Bagmati Province Administration Service (General Administration) Integrated Examination Plan — uniting a 101-unit digital textbook, verified federal and provincial statutes, a citation-grounded AI tutor, and realistic exam simulations."
                : "प्रशासन सेवा (सामान्य प्रशासन समूह) को ४५० पूर्णङ्कको आधिकारिक एकीकृत पाठ्यक्रममा पूर्णतः आधारित — १०१ एकाइको डिजिटल पाठ्यपुस्तक, बागमती तथा सङ्घीय ऐन कोष, प्रमाणित AI ट्युटर र वास्तविक नमुना परीक्षा प्रणाली।"}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[var(--brand)] text-[var(--bg-surface)] text-sm font-semibold hover:opacity-90 transition-expo"
              >
                <span>{isEn ? "Begin Preparation" : "अध्ययन सुरु गर्नुहोस्"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/syllabus"
                className="inline-flex items-center gap-1.5 px-5 py-3.5 rounded-full border border-[var(--border-color)] text-sm font-semibold hover:border-[var(--text-primary)] transition-expo"
              >
                <span>{isEn ? "Read Official Syllabus" : "आधिकारिक पाठ्यक्रम हेर्नुहोस्"}</span>
                <ArrowUpRight className="w-4 h-4 text-muted" />
              </Link>
            </div>

            {/* Crisp Architectural Metrics Strip */}
            <dl className="pt-8 hairline-t grid grid-cols-3 gap-6 max-w-lg tabular-nums">
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-muted">
                  {isEn ? "Total Marks" : "कुल पूर्णङ्क"}
                </dt>
                <dd className="text-2xl sm:text-3xl font-display mt-1">450</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-muted">
                  {isEn ? "Official Units" : "आधिकारिक एकाइ"}
                </dt>
                <dd className="text-2xl sm:text-3xl font-display mt-1">101</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-muted">
                  {isEn ? "Effective Date" : "पाठ्यक्रम लागू"}
                </dt>
                <dd className="text-xl sm:text-2xl font-display mt-1.5">२०७९/०८/११</dd>
              </div>
            </dl>
          </div>

          {/* Right Column: Interactive Architectural 450-Mark Exam Ledger (No Card Soup) */}
          <div className="lg:col-span-5 lg:pl-6 lg:border-l border-[var(--border-color)] reveal reveal-delay-1">
            <div className="flex items-baseline justify-between pb-4 hairline-b">
              <span className="text-xs font-semibold uppercase tracking-widest text-muted">
                {isEn ? "Integrated Examination Plan" : "एकीकृत परीक्षा योजना"}
              </span>
              <span className="text-xs font-mono text-crimson tabular-nums">450 MARKS</span>
            </div>

            <div className="divide-y divide-[var(--border-color)]">
              {EXAM_LEDGER.map((row) => (
                <Link
                  key={row.code}
                  href={row.href}
                  className="group py-4 flex items-start justify-between gap-4 hover:pl-1.5 transition-expo"
                >
                  <div className="flex items-baseline gap-3.5 min-w-0">
                    <span className="font-display italic text-lg text-muted w-6 shrink-0">
                      {row.code}
                    </span>
                    <div className="min-w-0">
                      <div className="text-[11px] text-muted">
                        {isEn ? row.phaseEn : row.phaseNe}
                      </div>
                      <div className="font-semibold text-sm sm:text-base mt-0.5 group-hover:text-crimson transition-colors">
                        {isEn ? row.titleEn : row.titleNe}
                      </div>
                      <div className="text-xs text-muted mt-0.5">
                        {isEn ? row.metaEn : row.metaNe}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0 pt-1 tabular-nums">
                    <span className="text-sm font-semibold">{row.marks}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-muted opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </Link>
              ))}
            </div>

            <p className="pt-4 hairline-t text-xs text-muted leading-relaxed">
              {isEn
                ? "Paper I counts 100% toward final written merit with 20% deduction per incorrect MCQ. Laws effective 3 months before exam date apply."
                : "प्रथम पत्रको शतप्रतिशत अङ्क दोस्रो चरणको लिखित नतिजामा जोडिन्छ र गलत वस्तुगत उत्तरमा २०% अङ्क कट्टा हुन्छ।"}
            </p>
          </div>
        </section>

        {/* Numbered Editorial Capability Index */}
        <section className="py-16 sm:py-24 hairline-t reveal reveal-delay-2">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10">
            <div>
              <div className="text-xs font-semibold uppercase tracking-widest text-crimson">
                {isEn ? "Architecture of Study" : "अध्ययन संरचना"}
              </div>
              <h2 className="heading-fluid font-display font-normal mt-2">
                {isEn
                  ? "Everything an aspirant needs, nothing to distract."
                  : "तयारीका लागि आवश्यक सम्पूर्ण संयन्त्र, अनावश्यक भीडबिना।"}
              </h2>
            </div>
            <Link
              href="/library"
              className="text-xs font-semibold text-muted hover:text-[var(--text-primary)] inline-flex items-center gap-1 transition-colors"
            >
              <span>{isEn ? "Browse all 101 units" : "सबै १०१ एकाइ हेर्नुहोस्"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-[var(--border-color)] hairline-t hairline-b">
            {CAPABILITIES.map((cap) => (
              <div
                key={cap.num}
                className="py-8 sm:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline"
              >
                <div className="md:col-span-1 font-mono text-xs text-muted tabular-nums">
                  {cap.num}
                </div>
                <div className="md:col-span-4">
                  <h3 className="text-lg sm:text-xl font-bold tracking-tight">
                    {isEn ? cap.titleEn : cap.titleNe}
                  </h3>
                </div>
                <div className="md:col-span-5">
                  <p className="text-sm text-muted leading-relaxed">
                    {isEn ? cap.descEn : cap.descNe}
                  </p>
                </div>
                <div className="md:col-span-2 md:text-right">
                  <Link
                    href={cap.href}
                    className="inline-flex items-center gap-1 text-xs font-semibold hover:text-crimson transition-colors"
                  >
                    <span>{isEn ? cap.ctaEn : cap.ctaNe}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Quiet Verification Colophon & CTA */}
        <section className="py-16 sm:py-24 grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
          <div className="md:col-span-8 space-y-4">
            <div className="text-xs font-semibold uppercase tracking-widest text-muted">
              {isEn ? "Source Integrity Standard" : "स्रोत प्रमाणिकता प्रतिबद्धता"}
            </div>
            <p className="font-display text-2xl sm:text-3xl leading-snug max-w-[38ch]">
              {isEn
                ? "Zero fabricated laws. Zero fake past papers. Every unit traced to official Bagmati Province PSC documentation."
                : "कुनै काल्पनिक कानुन वा नक्कली विगत प्रश्नपत्र होइन — प्रत्येक एकाइ बागमती प्रदेश लोक सेवा आयोगको आधिकारिक दस्तावेजसँग आबद्ध।"}
            </p>
          </div>
          <div className="md:col-span-4 md:text-right space-y-3">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[var(--brand)] text-[var(--bg-surface)] text-sm font-semibold hover:opacity-90 transition-expo"
            >
              <span>{isEn ? "Open Study Workspace" : "अध्ययन ड्यासबोर्ड खोल्नुहोस्"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <div className="text-xs text-muted">
              <a
                href="https://spsc.bagamati.gov.np/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-[var(--text-primary)]"
              >
                spsc.bagamati.gov.np ↗
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Minimalist Footer */}
      <footer className="hairline-t">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-muted">
          <div>
            BAGMATI LOKSEWA AI · प्रदेश लोक सेवा आयोग, बागमती प्रदेश (अधिकृत सातौँ तह — प्रशासन सेवा)
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/dashboard" className="hover:text-[var(--text-primary)]">Dashboard</Link>
            <Link href="/syllabus" className="hover:text-[var(--text-primary)]">Syllabus</Link>
            <Link href="/previous-papers" className="hover:text-[var(--text-primary)]">Past Papers</Link>
            <Link href="/admin" className="hover:text-[var(--text-primary)]">Admin CMS</Link>
            <Link href="/settings" className="hover:text-[var(--text-primary)]">Sign In</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
