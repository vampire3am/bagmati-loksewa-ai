"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Bookmark, Trash2 } from "lucide-react";
import { useApp } from "@/components/AppContext";

interface BookmarkRow {
  id: string;
  itemType: string;
  itemId: string;
  label: string;
  createdAt: string;
}

export default function BookmarksPage() {
  const { lang } = useApp();
  const [bookmarks, setBookmarks] = useState<BookmarkRow[]>([]);

  const load = async () => {
    const res = await fetch("/api/bookmarks", { cache: "no-store" });
    if (res.ok) {
      const d = await res.json();
      setBookmarks(d.bookmarks || []);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const remove = async (b: BookmarkRow) => {
    await fetch("/api/bookmarks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ itemType: b.itemType, itemId: b.itemId, label: b.label }),
    });
    load();
  };

  return (
    <div className="space-y-5 max-w-4xl mx-auto">
      <div className="card-surface p-5">
        <h1 className="heading-fluid font-extrabold flex items-center gap-2">
          <Bookmark className="w-6 h-6 text-amber-500" />
          {lang === "en" ? "Saved Bookmarks" : "सुरक्षित गरिएका बुकमार्कहरू"}
        </h1>
        <p className="text-xs text-muted mt-1">महत्वपूर्ण अध्याय, प्रश्न, ऐन-कानुन र समसामयिक टिपोटहरू एकै ठाउँमा।</p>
      </div>

      {bookmarks.length === 0 ? (
        <div className="card-surface p-10 text-center space-y-3">
          <p className="text-sm text-muted">अहिलेसम्म कुनै बुकमार्क सुरक्षित गरिएको छैन।</p>
          <Link href="/library" className="inline-block px-4 py-2 rounded-xl bg-blue-900 text-white text-xs font-bold">
            डिजिटल पाठ्यपुस्तक ब्राउज गर्नुहोस् →
          </Link>
        </div>
      ) : (
        <div className="space-y-2.5">
          {bookmarks.map((b) => (
            <div key={b.id} className="card-surface p-4 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300">
                  {b.itemType}
                </span>
                <div className="font-bold text-sm mt-1 truncate">
                  {b.itemType === "TOPIC" ? (
                    <Link href={`/library/${b.itemId}`} className="hover:underline text-blue-700 dark:text-blue-400">
                      {b.label}
                    </Link>
                  ) : (
                    b.label
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => remove(b)}
                aria-label="Remove bookmark"
                className="p-2 rounded-lg text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
