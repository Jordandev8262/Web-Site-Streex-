"use client";

import { useState } from "react";

const tabs = [
  { key: "daily", label: "Jours" },
  { key: "weekly", label: "Semaine" },
  { key: "monthly", label: "Mois" },
];

export default function VisitorChart({ daily = [], weekly = [], monthly = [] }) {
  const [tab, setTab] = useState("daily");
  const series = { daily, weekly, monthly }[tab] || [];
  const max = Math.max(1, ...series.map((point) => point.views));

  return (
    <div>
      <div className="inline-flex rounded-xl border border-line bg-background/40 p-1">
        {tabs.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => setTab(item.key)}
            className={`rounded-lg px-4 py-1.5 text-sm font-bold transition-colors ${
              tab === item.key
                ? "bg-streex text-white"
                : "text-muted hover:text-white"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="mt-6 flex h-52 items-end gap-1.5 sm:gap-2">
        {series.map((point, index) => (
          <div key={`${tab}-${index}`} className="flex flex-1 flex-col items-center gap-2">
            <div className="flex w-full flex-1 items-end">
              <div
                className="w-full rounded-t-md bg-streex/80 transition-all hover:bg-streex"
                style={{
                  height: `${(point.views / max) * 100}%`,
                  minHeight: point.views > 0 ? "4px" : "1px",
                }}
                title={`${point.label} — ${point.views} vues · ${point.visitors} visiteurs`}
              />
            </div>
            <span className="whitespace-nowrap text-[10px] font-medium text-muted">
              {point.label}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-xs text-muted">
        <span>Barres rouges : pages vues</span>
        <span>
          Période visible : {series.length} point{series.length > 1 ? "s" : ""}
        </span>
      </div>
    </div>
  );
}
