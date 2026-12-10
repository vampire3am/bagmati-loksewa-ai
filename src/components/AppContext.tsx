"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type LangMode = "ne" | "en" | "bilingual";
export type ThemeMode = "system" | "light" | "dark";

export interface ClientUser {
  id: string;
  email: string;
  name: string;
  role: string;
  preferredLang: string;
  dailyStudyHours: number;
  targetExamDate: string | null;
  streakDays: number;
}

interface AppContextValue {
  lang: LangMode;
  setLang: (lang: LangMode) => void;
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  user: ClientUser | null;
  authenticated: boolean;
  refreshUser: () => Promise<void>;
  t: (ne: string, en: string) => string;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<LangMode>("ne");
  const [theme, setThemeState] = useState<ThemeMode>("system");
  const [user, setUser] = useState<ClientUser | null>(null);
  const [authenticated, setAuthenticated] = useState(false);

  const refreshUser = async () => {
    try {
      const res = await fetch("/api/auth/me", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        setUser(data.user ?? null);
        setAuthenticated(Boolean(data.authenticated));
      }
    } catch {
      // Offline fallback gracefully preserves local UI state
    }
  };

  useEffect(() => {
    const savedLang = localStorage.getItem("bagmati_lang") as LangMode | null;
    if (savedLang && ["ne", "en", "bilingual"].includes(savedLang)) {
      setLangState(savedLang);
    }
    const savedTheme = localStorage.getItem("bagmati_theme") as ThemeMode | null;
    if (savedTheme && ["system", "light", "dark"].includes(savedTheme)) {
      setThemeState(savedTheme);
    }
    refreshUser();

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "system") {
      root.removeAttribute("data-theme");
    } else {
      root.setAttribute("data-theme", theme);
    }
    localStorage.setItem("bagmati_theme", theme);
  }, [theme]);

  const setLang = (next: LangMode) => {
    setLangState(next);
    localStorage.setItem("bagmati_lang", next);
  };

  const setTheme = (next: ThemeMode) => {
    setThemeState(next);
  };

  const t = (ne: string, en: string) => {
    if (lang === "ne") return ne;
    if (lang === "en") return en;
    return `${ne} / ${en}`;
  };

  return (
    <AppContext.Provider
      value={{ lang, setLang, theme, setTheme, user, authenticated, refreshUser, t }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
