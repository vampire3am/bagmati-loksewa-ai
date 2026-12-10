"use client";

import React, { useState } from "react";
import { Settings, LogIn, UserPlus, LogOut, Save } from "lucide-react";
import { useApp, LangMode, ThemeMode } from "@/components/AppContext";

export default function SettingsPage() {
  const { lang, setLang, theme, setTheme, user, authenticated, refreshUser } = useApp();
  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [dailyHours, setDailyHours] = useState(user?.dailyStudyHours ?? 4);
  const [targetDate, setTargetDate] = useState(
    user?.targetExamDate ? new Date(user.targetExamDate).toISOString().slice(0, 10) : ""
  );
  const [statusMsg, setStatusMsg] = useState("");

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg("");
    const endpoint = authMode === "login" ? "/api/auth/login" : "/api/auth/register";
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(authMode === "login" ? { email, password } : { name, email, password, preferredLang: lang }),
    });
    const j = await res.json();
    if (res.ok) {
      await refreshUser();
      setStatusMsg(authMode === "login" ? "सफलतापूर्वक लगइन भयो ✓" : "नयाँ खाता दर्ता र लगइन भयो ✓");
      setPassword("");
    } else {
      setStatusMsg(j.error || "Authentication failed");
    }
  };

  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    await refreshUser();
    setStatusMsg("लगआउट भयो।");
  };

  const savePrefs = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/auth/me", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        preferredLang: lang,
        dailyStudyHours: Number(dailyHours),
        targetExamDate: targetDate || null,
      }),
    });
    if (res.ok) {
      await refreshUser();
      setStatusMsg("अध्ययन प्राथमिकता सुरक्षित भयो ✓");
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="card-surface p-5">
        <h1 className="heading-fluid font-extrabold flex items-center gap-2">
          <Settings className="w-6 h-6 text-blue-700" />
          {lang === "en" ? "Account, Authentication & Preferences" : "खाता, लगइन तथा प्रणाली सेटिङ"}
        </h1>
      </div>

      {statusMsg && (
        <div className="p-3.5 rounded-xl bg-blue-100 text-blue-950 dark:bg-blue-950 dark:text-blue-200 text-xs font-bold">
          {statusMsg}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Auth Card */}
        <div className="card-surface p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-extrabold text-base">
              {authenticated ? "तपाईंको खाता (Signed In)" : "लगइन वा नयाँ खाता दर्ता"}
            </h2>
            {authenticated && (
              <button
                type="button"
                onClick={logout}
                className="inline-flex items-center gap-1 text-xs font-bold text-rose-600 hover:underline"
              >
                <LogOut className="w-3.5 h-3.5" /> लगआउट
              </button>
            )}
          </div>

          {authenticated && user ? (
            <div className="p-4 rounded-xl subtle-surface space-y-1 text-sm">
              <div className="font-bold">{user.name}</div>
              <div className="text-xs text-muted">{user.email}</div>
              <div className="text-xs font-bold text-blue-700 dark:text-blue-400">Role: {user.role}</div>
            </div>
          ) : (
            <>
              <div className="flex gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setAuthMode("login")}
                  className={`flex-1 py-2 rounded-xl font-bold inline-flex items-center justify-center gap-1 ${
                    authMode === "login" ? "bg-blue-900 text-white" : "subtle-surface"
                  }`}
                >
                  <LogIn className="w-3.5 h-3.5" /> लगइन
                </button>
                <button
                  type="button"
                  onClick={() => setAuthMode("register")}
                  className={`flex-1 py-2 rounded-xl font-bold inline-flex items-center justify-center gap-1 ${
                    authMode === "register" ? "bg-blue-900 text-white" : "subtle-surface"
                  }`}
                >
                  <UserPlus className="w-3.5 h-3.5" /> नयाँ दर्ता
                </button>
              </div>

              <form onSubmit={handleAuth} className="space-y-3">
                {authMode === "register" && (
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="पूरा नाम"
                    className="w-full px-3 py-2.5 rounded-xl subtle-surface text-sm"
                  />
                )}
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="इमेल ठेगाना"
                  className="w-full px-3 py-2.5 rounded-xl subtle-surface text-sm"
                />
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="पासवर्ड (कम्तीमा ६ अक्षर)"
                  className="w-full px-3 py-2.5 rounded-xl subtle-surface text-sm"
                />
                <button type="submit" className="w-full py-2.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-sm font-bold">
                  {authMode === "login" ? "लगइन गर्नुहोस्" : "खाता सिर्जना गर्नुहोस्"}
                </button>
              </form>

              <div className="p-3 rounded-xl subtle-surface text-[11px] space-y-1 text-muted">
                <div className="font-bold text-[var(--text-primary)]">Seeded Test Accounts:</div>
                <div>Student: <code>student@bagmatiloksewa.np</code> / <code>Student@2083</code></div>
                <div>Admin: <code>admin@bagmatiloksewa.np</code> / <code>Admin@2083</code></div>
              </div>
            </>
          )}
        </div>

        {/* Study & UI Preferences */}
        <form onSubmit={savePrefs} className="card-surface p-5 space-y-4">
          <h2 className="font-extrabold text-base">अध्ययन तथा भाषा सेटिङ</h2>

          <div className="space-y-1.5">
            <label className="text-xs font-bold block">भाषा चयन (Language Mode)</label>
            <div className="grid grid-cols-3 gap-2 text-xs">
              {(["ne", "en", "bilingual"] as LangMode[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setLang(m)}
                  className={`py-2 rounded-xl font-bold ${lang === m ? "bg-blue-900 text-white" : "subtle-surface"}`}
                >
                  {m === "ne" ? "नेपाली" : m === "en" ? "English" : "द्विभाषी"}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold block">थिम (Theme Mode)</label>
            <div className="grid grid-cols-3 gap-2 text-xs">
              {(["system", "light", "dark"] as ThemeMode[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setTheme(m)}
                  className={`py-2 rounded-xl font-bold ${theme === m ? "bg-blue-900 text-white" : "subtle-surface"}`}
                >
                  {m === "system" ? "System" : m === "light" ? "Light" : "Dark"}
                </button>
              ))}
            </div>
          </div>

          <label className="block text-xs font-bold space-y-1">
            <span>दैनिक अध्ययन समय लक्ष्य (घण्टा)</span>
            <input
              type="number"
              min={1}
              max={14}
              step={0.5}
              value={dailyHours}
              onChange={(e) => setDailyHours(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-xl subtle-surface text-sm"
            />
          </label>

          <label className="block text-xs font-bold space-y-1">
            <span>लक्षित परीक्षा मिति (Target Exam Date)</span>
            <input
              type="date"
              value={targetDate}
              onChange={(e) => setTargetDate(e.target.value)}
              className="w-full px-3 py-2 rounded-xl subtle-surface text-sm"
            />
          </label>

          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold"
          >
            <Save className="w-4 h-4" /> प्राथमिकता सुरक्षित गर्नुहोस्
          </button>
        </form>
      </div>
    </div>
  );
}
