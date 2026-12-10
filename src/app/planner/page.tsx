"use client";

import React, { useEffect, useState } from "react";
import { Calendar, CheckCircle2, Circle, Plus, Sparkles, Flame } from "lucide-react";
import { useApp } from "@/components/AppContext";

interface PlanItem {
  id: string;
  title: string;
  scheduledDate: string;
  plannedMinutes: number;
  itemType: string;
  completed: boolean;
}

export default function PlannerPage() {
  const { lang } = useApp();
  const [items, setItems] = useState<PlanItem[]>([]);
  const [daysRemaining, setDaysRemaining] = useState(75);
  const [dailyHours, setDailyHours] = useState(4);
  const [streakDays, setStreakDays] = useState(7);
  const [form, setForm] = useState({
    title: "",
    scheduledDate: new Date().toISOString().slice(0, 10),
    plannedMinutes: 45,
    itemType: "STUDY",
  });
  const [generating, setGenerating] = useState(false);

  const load = async () => {
    const res = await fetch("/api/planner", { cache: "no-store" });
    if (res.ok) {
      const d = await res.json();
      setItems(d.items || []);
      setDaysRemaining(d.daysRemaining ?? 75);
      setDailyHours(d.dailyStudyHours ?? 4);
      setStreakDays(d.streakDays ?? 1);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const addItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    await fetch("/api/planner", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "create", ...form }),
    });
    setForm({ ...form, title: "" });
    load();
  };

  const toggle = async (id: string) => {
    await fetch("/api/planner", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "toggle", id }),
    });
    load();
  };

  const generateSmartPlan = async () => {
    setGenerating(true);
    try {
      await fetch("/api/planner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "generate" }),
      });
      await load();
    } finally {
      setGenerating(false);
    }
  };

  const completedCount = items.filter((i) => i.completed).length;

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="card-surface p-5 sm:p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="heading-fluid font-extrabold flex items-center gap-2">
            <Calendar className="w-6 h-6 text-blue-700" />
            {lang === "en" ? "Personal Smart Study Planner" : "व्यक्तिगत स्मार्ट अध्ययन तालिका"}
          </h1>
          <p className="text-xs sm:text-sm text-muted mt-1">
            परीक्षा बाँकी <strong>{daysRemaining} दिन</strong> • दैनिक लक्ष्य: <strong>{dailyHours} घण्टा</strong> • स्ट्रीक:{" "}
            <span className="inline-flex items-center gap-0.5 text-amber-600 font-bold">
              <Flame className="w-3.5 h-3.5" /> {streakDays} दिन
            </span>
          </p>
        </div>
        <button
          type="button"
          onClick={generateSmartPlan}
          disabled={generating}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold transition shrink-0"
        >
          <Sparkles className="w-4 h-4" />
          {generating ? "योजना तयार हुँदैछ..." : "बाँकी पाठ्यक्रम अनुसार ७-दिने योजना बनाउनुहोस्"}
        </button>
      </div>

      {/* Add Custom Study Task */}
      <form onSubmit={addItem} className="card-surface p-4 grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center">
        <input
          type="text"
          required
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          placeholder="नयाँ अध्ययन/पुनरावलोकन लक्ष्य थप्नुहोस्..."
          className="sm:col-span-5 px-3 py-2 rounded-xl subtle-surface text-sm"
        />
        <input
          type="date"
          value={form.scheduledDate}
          onChange={(e) => setForm({ ...form, scheduledDate: e.target.value })}
          className="sm:col-span-2 px-3 py-2 rounded-xl subtle-surface text-xs"
        />
        <select
          value={form.itemType}
          onChange={(e) => setForm({ ...form, itemType: e.target.value })}
          className="sm:col-span-2 px-3 py-2 rounded-xl subtle-surface text-xs font-semibold"
        >
          <option value="STUDY">अध्ययन</option>
          <option value="REVISION">पुनरावलोकन</option>
          <option value="MCQ">MCQ अभ्यास</option>
          <option value="FLASHCARD">फ्ल्यासकार्ड</option>
          <option value="MOCK">नमुना परीक्षा</option>
          <option value="GK">दैनिक GK</option>
        </select>
        <input
          type="number"
          min={10}
          max={360}
          value={form.plannedMinutes}
          onChange={(e) => setForm({ ...form, plannedMinutes: Number(e.target.value) })}
          className="sm:col-span-1 px-2 py-2 rounded-xl subtle-surface text-xs text-center"
          title="Minutes"
        />
        <button
          type="submit"
          className="sm:col-span-2 py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center justify-center gap-1"
        >
          <Plus className="w-4 h-4" /> थप्नुहोस्
        </button>
      </form>

      {/* Task List */}
      <div className="card-surface p-5 space-y-3">
        <div className="flex items-center justify-between text-xs font-bold text-muted">
          <span>कुल निर्धारित कार्य: {items.length}</span>
          <span>पूरा भएको: {completedCount} / {items.length}</span>
        </div>
        <div className="space-y-2">
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => toggle(item.id)}
              className="w-full text-left p-3.5 rounded-xl subtle-surface hover:border-blue-500 flex items-center justify-between gap-3 transition"
            >
              <div className="flex items-center gap-3 min-w-0">
                {item.completed ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                ) : (
                  <Circle className="w-5 h-5 text-slate-400 shrink-0" />
                )}
                <div className="min-w-0">
                  <div className={`text-sm truncate ${item.completed ? "line-through text-muted" : "font-bold"}`}>
                    {item.title}
                  </div>
                  <div className="text-[11px] text-muted">
                    {new Date(item.scheduledDate).toISOString().slice(0, 10)} • {item.itemType}
                  </div>
                </div>
              </div>
              <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-300 shrink-0">
                {item.plannedMinutes} मिनेट
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
