"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  BookOpen,
  Library,
  Scale,
  Bot,
  CheckSquare,
  Layers,
  Newspaper,
  ClipboardCheck,
  FileArchive,
  Calendar,
  BarChart3,
  Bookmark,
  Settings,
  ShieldCheck,
  Menu,
  X,
  Sun,
  Moon,
} from "lucide-react";
import { useApp, LangMode } from "./AppContext";

interface NavItem {
  href: string;
  labelNe: string;
  labelEn: string;
  icon: React.ComponentType<{ className?: string }>;
}

const NAV_GROUPS: { titleNe: string; titleEn: string; items: NavItem[] }[] = [
  {
    titleNe: "अध्ययन",
    titleEn: "Study",
    items: [
      { href: "/dashboard", labelNe: "मुख्य ड्यासबोर्ड", labelEn: "Overview", icon: Home },
      { href: "/syllabus", labelNe: "आधिकारिक पाठ्यक्रम", labelEn: "Official Syllabus", icon: BookOpen },
      { href: "/library", labelNe: "डिजिटल पाठ्यपुस्तक", labelEn: "Study Library", icon: Library },
      { href: "/laws", labelNe: "ऐन तथा कानुन कोष", labelEn: "Legal Framework", icon: Scale },
      { href: "/current-affairs", labelNe: "समसामयिक र GK", labelEn: "Current Affairs", icon: Newspaper },
    ],
  },
  {
    titleNe: "अभ्यास र परीक्षण",
    titleEn: "Practice",
    items: [
      { href: "/tutor", labelNe: "AI व्यक्तिगत ट्युटर", labelEn: "AI Tutor", icon: Bot },
      { href: "/mcq", labelNe: "असीमित MCQ बैंक", labelEn: "MCQ Bank", icon: CheckSquare },
      { href: "/flashcards", labelNe: "फ्ल्यासकार्ड (SM-2)", labelEn: "Flashcards", icon: Layers },
      { href: "/mock-exam", labelNe: "नमुना परीक्षा केन्द्र", labelEn: "Mock Exams", icon: ClipboardCheck },
      { href: "/previous-papers", labelNe: "विगतका प्रश्नपत्र", labelEn: "Past Papers", icon: FileArchive },
    ],
  },
  {
    titleNe: "व्यवस्थापन",
    titleEn: "Workspace",
    items: [
      { href: "/planner", labelNe: "अध्ययन तालिका", labelEn: "Study Planner", icon: Calendar },
      { href: "/analytics", labelNe: "प्रगति विश्लेषण", labelEn: "Analytics", icon: BarChart3 },
      { href: "/bookmarks", labelNe: "बुकमार्कहरू", labelEn: "Bookmarks", icon: Bookmark },
      { href: "/admin", labelNe: "प्रशासक प्यानल", labelEn: "Admin CMS", icon: ShieldCheck },
      { href: "/settings", labelNe: "सेटिङ र खाता", labelEn: "Settings", icon: Settings },
    ],
  },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { lang, setLang, theme, setTheme, user } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Full-bleed minimalist landing page at "/"
  if (pathname === "/") {
    return <>{children}</>;
  }

  const isEn = lang === "en";

  const renderNavLink = (item: NavItem, onClick?: () => void) => {
    const active =
      item.href === "/dashboard"
        ? pathname === "/dashboard"
        : pathname.startsWith(item.href);
    const Icon = item.icon;

    return (
      <Link
        key={item.href}
        href={item.href}
        onClick={onClick}
        aria-current={active ? "page" : undefined}
        className={`group flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg text-[13px] transition-colors ${
          active
            ? "bg-[var(--bg-subtle)] text-[var(--text-primary)] font-semibold"
            : "text-muted hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]/55 font-medium"
        }`}
      >
        <span className="flex items-center gap-2.5 min-w-0">
          <Icon
            className={`w-3.5 h-3.5 shrink-0 ${
              active ? "text-crimson" : "opacity-70 group-hover:opacity-100"
            }`}
            aria-hidden="true"
          />
          <span className="truncate">{isEn ? item.labelEn : item.labelNe}</span>
        </span>
        {active && (
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-crimson)] shrink-0" />
        )}
      </Link>
    );
  };

  const sidebarContent = (onItemClick?: () => void) => (
    <>
      <Link
        href="/"
        onClick={onItemClick}
        className="px-4 h-13 hairline-b flex items-center gap-2.5 hover:opacity-80 transition shrink-0"
      >
        <span className="w-6 h-6 rounded-md bg-[var(--brand)] text-[var(--bg-surface)] flex items-center justify-center font-bold text-xs shrink-0">
          बा
        </span>
        <span className="font-bold text-[13px] tracking-tight truncate">
          {isEn ? "Bagmati Loksewa" : "बागमती लोकसेवा"}
          <span className="text-crimson font-normal ml-1">AI</span>
        </span>
      </Link>

      <nav aria-label="Primary Navigation" className="flex-1 overflow-y-auto px-3 py-3 space-y-4">
        {NAV_GROUPS.map((group) => (
          <div key={group.titleEn} className="space-y-0.5">
            <div className="px-2.5 pb-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted/80">
              {isEn ? group.titleEn : group.titleNe}
            </div>
            {group.items.map((item) => renderNavLink(item, onItemClick))}
          </div>
        ))}
      </nav>

      <div className="px-3 py-2.5 hairline-t shrink-0">
        <Link
          href="/settings"
          onClick={onItemClick}
          className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg hover:bg-[var(--bg-subtle)] transition"
        >
          <div className="min-w-0">
            <div className="text-xs font-semibold truncate">
              {user?.name?.split("(")[0].trim() || (isEn ? "Aspirant" : "परीक्षार्थी")}
            </div>
            <div className="text-[10px] text-muted truncate">
              {user?.role === "ADMIN" ? "Admin · 7th Level" : "Officer 7th Level"}
            </div>
          </div>
          <span className="text-[11px] font-mono text-crimson font-semibold tabular-nums shrink-0">
            {user?.streakDays ?? 7}d
          </span>
        </Link>
      </div>
    </>
  );

  return (
    <div className="min-h-dvh flex flex-col lg:flex-row bg-[var(--bg-page)]">
      {/* Quiet Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-60 lg:fixed lg:inset-y-0 bg-[var(--bg-page)] border-r border-[var(--border-color)] z-30">
        {sidebarContent()}
      </aside>

      {/* Main Workspace Column */}
      <div className="flex-1 flex flex-col lg:pl-60 min-w-0">
        <header className="sticky top-0 z-20 backdrop-blur-md bg-[var(--bg-page)]/88 hairline-b">
          <div className="px-4 sm:px-8 h-13 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open navigation menu"
                className="lg:hidden p-1.5 rounded-lg hover:bg-[var(--bg-subtle)]"
              >
                <Menu className="w-4 h-4" />
              </button>
              <Link href="/" className="lg:hidden font-bold text-sm truncate">
                Bagmati Loksewa <span className="text-crimson font-normal">AI</span>
              </Link>
              <div className="hidden sm:flex items-center gap-2 text-xs text-muted">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-crimson)]" />
                <span>
                  {isEn
                    ? "Bagmati Province PSC · Officer 7th Level (General Administration)"
                    : "प्रदेश लोक सेवा आयोग, बागमती प्रदेश · अधिकृतस्तर सातौँ तह"}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div
                role="group"
                aria-label="Language switcher"
                className="flex items-center rounded-full border border-[var(--border-color)] p-0.5 text-[11px] font-medium"
              >
                {(
                  [
                    { id: "ne", label: "नेपाली" },
                    { id: "en", label: "EN" },
                    { id: "bilingual", label: "द्विभाषी" },
                  ] as { id: LangMode; label: string }[]
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setLang(opt.id)}
                    className={`px-2.5 py-0.5 rounded-full transition-colors ${
                      lang === opt.id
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
                aria-label="Toggle light and dark theme"
                className="p-1.5 rounded-full border border-[var(--border-color)] text-muted hover:text-[var(--text-primary)] transition-colors"
              >
                {theme === "dark" ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-8 py-6 sm:py-9 pb-24 lg:pb-12 max-w-6xl w-full mx-auto">
          {children}
        </main>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/45 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-72 max-w-[82dvw] h-dvh bg-[var(--bg-page)] flex flex-col z-10 border-r border-[var(--border-color)]">
            <div className="absolute top-2.5 right-2.5 z-20">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="p-1.5 rounded-lg hover:bg-[var(--bg-subtle)]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {sidebarContent(() => setMobileMenuOpen(false))}
          </div>
        </div>
      )}

      {/* Minimal Mobile Bottom Bar */}
      <nav
        aria-label="Mobile Quick Navigation"
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-[var(--bg-page)]/95 backdrop-blur-md hairline-t px-2 py-1.5 flex items-center justify-around"
      >
        {[
          { href: "/dashboard", icon: Home, label: isEn ? "Home" : "मुख्य" },
          { href: "/library", icon: Library, label: isEn ? "Book" : "पुस्तक" },
          { href: "/mcq", icon: CheckSquare, label: "MCQ" },
          { href: "/tutor", icon: Bot, label: "AI" },
          { href: "/mock-exam", icon: ClipboardCheck, label: isEn ? "Exam" : "परीक्षा" },
        ].map((tab) => {
          const active =
            tab.href === "/dashboard" ? pathname === "/dashboard" : pathname.startsWith(tab.href);
          const Icon = tab.icon;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              aria-current={active ? "page" : undefined}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg text-[10px] font-semibold ${
                active ? "text-crimson" : "text-muted"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
