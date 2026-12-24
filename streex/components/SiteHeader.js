"use client";

import Link from "next/link";
import { useState } from "react";
import { nav } from "@/lib/data";
import SearchBar from "@/components/SearchBar";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-[68px] max-w-[1440px] items-center px-4 lg:px-6">
        <div className="flex flex-1 items-center">
          <Link href="/" className="flex shrink-0 items-center gap-2" onClick={() => setOpen(false)}>
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-streex text-sm font-bold text-white">
              S
            </span>
            <span className="text-[1.35rem] font-extrabold tracking-tight text-white">streex</span>
          </Link>
        </div>

        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <div key={item.label} className="group relative">
              <Link
                href={item.href}
                className={`flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                  item.label === "Streex" 
                    ? "bg-streex text-white hover:bg-streex-dark" 
                    : "text-white/90 hover:bg-chip hover:text-white"
                }`}
              >
                {item.label}
                {item.items ? (
                  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" className="opacity-60">
                    <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                ) : null}
              </Link>
              {item.items ? (
                <div className="invisible absolute left-0 top-full z-20 w-64 pt-2 opacity-0 transition group-hover:visible group-hover:opacity-100">
                  <div className="rounded-2xl border border-line bg-background p-2 shadow-xl">
                    {item.items.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        className="block rounded-xl px-3 py-2.5 text-sm font-medium text-white/80 hover:bg-chip hover:text-white"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          ))}
        </nav>

        <div className="flex flex-1 items-center justify-end gap-2">
          <button
            type="button"
            aria-label="Rechercher"
            onClick={() => setSearchOpen((value) => !value)}
            className="grid h-10 w-10 place-items-center rounded-full text-white/90 hover:bg-chip hover:text-white"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.8" />
              <path d="M16 16.5 20 20.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
          <Link href="/connexion" className="hidden h-10 items-center px-3 text-sm font-semibold text-white/90 hover:text-white sm:flex">
            Connexion
          </Link>
          <Link
            href="/contact"
            className="hidden h-10 items-center rounded-full bg-streex px-4 text-sm font-bold text-white hover:bg-streex-dark sm:flex"
          >
            Démarrer un projet
          </Link>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full hover:bg-chip lg:hidden"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="flex w-4 flex-col gap-1">
              <span className="h-0.5 bg-white" />
              <span className="h-0.5 bg-white" />
              <span className="h-0.5 bg-white" />
            </span>
          </button>
        </div>
      </div>

      {searchOpen ? (
        <div className="border-t border-line bg-background px-4 py-3">
          <div className="mx-auto max-w-3xl">
            <SearchBar compact />
          </div>
        </div>
      ) : null}

      {open ? (
        <div className="border-t border-line bg-background px-4 py-3 lg:hidden">
          <nav className="flex flex-col items-center">
            {nav.map((item) => (
              <div key={item.label} className="w-full border-b border-line py-2 text-center">
                <Link 
                  href={item.href} 
                  className={`block py-1 font-semibold ${item.label === "Streex" ? "text-streex" : "text-white"}`} 
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
                {item.items ? (
                  <div className="mt-1 flex flex-col items-center">
                    {item.items.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        className="py-1.5 text-sm text-muted"
                        onClick={() => setOpen(false)}
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
          </nav>
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="mt-3 flex h-11 items-center justify-center rounded-full bg-streex text-sm font-bold text-white"
          >
            Démarrer un projet
          </Link>
        </div>
      ) : null}
    </header>
  );
}
