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
  Flame,
} from "lucide-react";
import { useApp, LangMode } from "./AppContext";

interface NavItem {
  href: string;
  labelNe: string;
  labelEn: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

const NAV_ITEMS: NavItem[] = [
  { href: "/dashboard", labelNe: "मुख्य ड्यासबोर्ड", labelEn: "Home Dashboard", icon: Home },
  { href: "/syllabus", labelNe: "आधिकारिक पाठ्यक्रम", labelEn: "Official Syllabus", icon: BookOpen, badge: "100%" },
  { href: "/library", labelNe: "डिजिटल पाठ्यपुस्तक", labelEn: "Study Library", icon: Library },
  { href: "/laws", labelNe: "कानुन तथा ऐन कोष", labelEn: "Subjects & Laws", icon: Scale },
  { href: "/tutor", labelNe: "AI व्यक्तिगत ट्युटर", labelEn: "AI Tutor", icon: Bot, badge: "RAG" },
  { href: "/mcq", labelNe: "MCQ प्रश्न बैंक", labelEn: "MCQ Practice", icon: CheckSquare },
  { href: "/flashcards", labelNe: "फ्ल्यासकार्ड (SM-2)", labelEn: "Flashcards", icon: Layers },
  { href: "/current-affairs", labelNe: "समसामयिक र दैनिक GK", labelEn: "Current Affairs & GK", icon: Newspaper },
  { href: "/mock-exam", labelNe: "नमुना परीक्षा केन्द्र", labelEn: "Mock Examination", icon: ClipboardCheck },
  { href: "/previous-papers", labelNe: "विगतका प्रश्नपत्र", labelEn: "Previous Questions", icon: FileArchive },
  { href: "/planner", labelNe: "अध्ययन तालिका", labelEn: "Study Planner", icon: Calendar },
  { href: "/analytics", labelNe: "प्रगति विश्लेषण", labelEn: "Performance", icon: BarChart3 },
  { href: "/bookmarks", labelNe: "बुकमार्कहरू", labelEn: "Bookmarks", icon: Bookmark },
  { href: "/admin", labelNe: "प्रशासक प्यानल (CMS)", labelEn: "Admin Panel", icon: ShieldCheck },
  { href: "/settings", labelNe: "सेटिङ र खाता", labelEn: "Settings & Auth", icon: Settings },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { lang, setLang, theme, setTheme, user } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Render full-bleed minimalist Landing Page on "/" with zero dashboard chrome
  if (pathname === "/") {
    return <>{children}</>;
  }

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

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
        className={`flex items-center justify-between gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
          active
            ? "bg-[var(--brand)] text-[var(--bg-surface)]"
            : "text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
        }`}
      >
        <span className="flex items-center gap-2.5 min-w-0">
          <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span className="truncate">
            {lang === "en" ? item.labelEn : item.labelNe}
          </span>
        </span>
        {item.badge && (
          <span
            className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
              active
                ? "bg-white/20 text-current"
                : "text-crimson bg-[var(--bg-subtle)]"
            }`}
          >
            {item.badge}
          </span>
        )}
      </Link>
    );
  };

  return (
    <div className="min-h-dvh flex flex-col lg:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-68 lg:fixed lg:inset-y-0 bg-[var(--bg-surface)] border-r border-[var(--border-color)] z-30">
        <Link
          href="/"
          className="p-4 hairline-b flex items-center gap-3 hover:opacity-85 transition"
        >
          <div className="w-9 h-9 rounded-lg bg-[var(--brand)] text-[var(--bg-surface)] flex items-center justify-center font-bold text-base shrink-0">
            बा
          </div>
          <div className="min-w-0">
            <div className="font-bold text-sm tracking-tight truncate">
              Bagmati Loksewa AI
            </div>
            <div className="text-[11px] text-muted truncate">
              अधिकृत सातौँ तह • प्रशासन सेवा
            </div>
          </div>
        </Link>

        <nav aria-label="Primary Navigation" className="flex-1 overflow-y-auto p-3 space-y-0.5">
          {NAV_ITEMS.map((item) => renderNavLink(item))}
        </nav>

        <div className="p-3 hairline-t">
          <Link
            href="/settings"
            className="flex items-center justify-between p-2.5 rounded-lg subtle-surface hover:opacity-90 transition"
          >
            <div className="min-w-0">
              <div className="text-xs font-semibold truncate">
                {user?.name || "अतिथि परीक्षार्थी"}
              </div>
              <div className="text-[11px] text-muted truncate">
                {user?.role === "ADMIN" ? "Administrator" : "Section Officer Prep"}
              </div>
            </div>
            <span className="flex items-center gap-1 text-xs font-bold text-crimson shrink-0 tabular-nums">
              <Flame className="w-3.5 h-3.5" />
              {user?.streakDays ?? 1}d
            </span>
          </Link>
        </div>
      </aside>

      {/* Main Content Column */}
      <div className="flex-1 flex flex-col lg:pl-68 min-w-0">
        <header className="sticky top-0 z-20 backdrop-blur-md bg-[var(--bg-page)]/90 hairline-b">
          <div className="px-3 sm:px-6 h-14 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open navigation menu"
                className="lg:hidden p-2 rounded-lg hover:bg-[var(--bg-subtle)]"
              >
                <Menu className="w-5 h-5" />
              </button>
              <Link href="/" className="lg:hidden flex items-center gap-2 font-bold text-sm truncate">
                <span className="w-7 h-7 rounded-md bg-[var(--brand)] text-[var(--bg-surface)] flex items-center justify-center text-xs">
                  बा
                </span>
                <span className="truncate">Bagmati Loksewa AI</span>
              </Link>
              <div className="hidden sm:flex items-center gap-2 text-xs text-muted font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-crimson)]" />
                <span>प्रदेश लोक सेवा आयोग, बागमती प्रदेश — अधिकृतस्तर सातौँ तह</span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2">
              <div
                role="group"
                aria-label="Language switcher"
                className="flex items-center rounded-lg p-0.5 subtle-surface text-xs font-semibold"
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
                    className={`px-2 py-1 rounded-md transition ${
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
                onClick={toggleTheme}
                aria-label="Toggle light and dark theme"
                className="p-2 rounded-lg subtle-surface hover:opacity-85 transition"
              >
                {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 p-3 sm:p-6 pb-24 lg:pb-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-80 max-w-[85dvw] h-dvh bg-[var(--bg-surface)] flex flex-col z-10 border-r border-[var(--border-color)]">
            <div className="p-4 hairline-b flex items-center justify-between">
              <Link href="/" onClick={() => setMobileMenuOpen(false)} className="font-bold text-sm">
                Bagmati Loksewa AI
              </Link>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="p-1.5 rounded-lg hover:bg-[var(--bg-subtle)]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto p-3 space-y-0.5">
              {NAV_ITEMS.map((item) => renderNavLink(item, () => setMobileMenuOpen(false)))}
            </nav>
          </div>
        </div>
      )}

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Mobile Quick Navigation"
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-[var(--bg-surface)] hairline-t px-2 py-1.5 flex items-center justify-around"
      >
        {[
          { href: "/dashboard", icon: Home, label: lang === "en" ? "Home" : "मुख्य" },
          { href: "/library", icon: Library, label: lang === "en" ? "Book" : "पुस्तक" },
          { href: "/mcq", icon: CheckSquare, label: "MCQ" },
          { href: "/tutor", icon: Bot, label: "AI Tutor" },
          { href: "/mock-exam", icon: ClipboardCheck, label: lang === "en" ? "Mock" : "परीक्षा" },
        ].map((tab) => {
          const active = tab.href === "/dashboard" ? pathname === "/dashboard" : pathname.startsWith(tab.href);
          const Icon = tab.icon;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              aria-current={active ? "page" : undefined}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg text-[11px] font-semibold ${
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
