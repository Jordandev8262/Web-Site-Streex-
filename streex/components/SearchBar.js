"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { scopes } from "@/lib/data";

export default function SearchBar({ compact = false, initialQuery = "", initialScope = "tout" }) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);
  const [scope, setScope] = useState(initialScope);

  function onSubmit(event) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (scope !== "tout") params.set("type", scope);
    router.push(`/recherche${params.size ? `?${params}` : ""}`);
  }

  return (
    <form
      onSubmit={onSubmit}
      className={`flex items-center rounded-full border border-line bg-chip shadow-[0_8px_30px_rgba(0,0,0,0.2)] focus-within:border-streex ${
        compact ? "h-12" : "h-14 md:h-16"
      }`}
    >
      <label className="sr-only" htmlFor="scope">
        Filtrer par expertise
      </label>
      <select
        id="scope"
        value={scope}
        onChange={(event) => setScope(event.target.value)}
        className="h-full max-w-[42%] cursor-pointer rounded-l-full bg-transparent px-3 text-sm font-semibold text-white outline-none md:max-w-none md:px-5"
      >
        {scopes.map((item) => (
          <option key={item.id} value={item.id} className="bg-background text-white">
            {item.label}
          </option>
        ))}
      </select>
      <span className="h-6 w-px bg-line" />
      <label className="sr-only" htmlFor="q">
        Recherche
      </label>
      <input
        id="q"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Décrivez un projet, une campagne, un outil…"
        className="h-full min-w-0 flex-1 bg-transparent px-3 text-sm text-white outline-none placeholder:text-muted md:text-base"
      />
      <button
        type="submit"
        className={`mr-1.5 grid shrink-0 place-items-center rounded-full bg-streex text-white hover:bg-streex-dark ${
          compact ? "h-9 w-9" : "h-11 w-11 md:h-12 md:w-12"
        }`}
        aria-label="Lancer la recherche"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="2" />
          <path d="M16 16.5 20.5 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>
    </form>
  );
}
