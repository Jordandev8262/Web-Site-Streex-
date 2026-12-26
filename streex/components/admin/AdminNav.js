"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { logoutAction } from "@/app/admin/actions";

const items = [
  { href: "/admin", label: "Vue d'ensemble", exact: true },
  { href: "/admin/visiteurs", label: "Visiteurs" },
  { href: "/admin/messages", label: "Messages" },
  { href: "/admin/newsletter", label: "Newsletter" },
  { href: "/admin/accueil", label: "Page d'accueil" },
  { href: "/admin/entreprises", label: "Entreprises" },
  { href: "/admin/financement", label: "Financement" },
];

export default function AdminNav() {
  const pathname = usePathname();
  const [confirming, setConfirming] = useState(false);
  const logoutFormRef = useRef(null);

  function isActive(item) {
    if (item.exact) return pathname === item.href;
    return pathname === item.href || pathname.startsWith(`${item.href}/`);
  }

  // Confirme puis déclenche la déconnexion (soumission du formulaire serveur).
  function confirmLogout() {
    setConfirming(false);
    logoutFormRef.current?.requestSubmit();
  }

  return (
    <>
      <nav className="no-scrollbar -mx-4 flex items-center gap-1 overflow-x-auto px-4 lg:mx-0 lg:flex-col lg:items-stretch lg:overflow-visible lg:px-0">
        {items.map((item) => {
          const active = isActive(item);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`shrink-0 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                active
                  ? "bg-streex text-white"
                  : "text-white/70 hover:bg-white/5 hover:text-white"
              }`}
            >
              {item.label}
            </Link>
          );
        })}

        <form
          ref={logoutFormRef}
          action={logoutAction}
          className="shrink-0 border-l border-line pl-2 lg:mt-3 lg:w-full lg:border-l-0 lg:border-t lg:pl-0 lg:pt-3"
        >
          <button
            type="button"
            onClick={() => setConfirming(true)}
            className="shrink-0 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-muted transition-colors hover:bg-white/5 hover:text-white lg:w-full lg:text-left"
          >
            Se déconnecter
          </button>
        </form>
      </nav>

      {confirming ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="logout-dialog-title"
          onClick={() => setConfirming(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-sm rounded-3xl border border-line bg-chip p-6 text-center shadow-2xl"
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-streex/30 bg-streex/10">
              <svg
                className="h-6 w-6 text-streex"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M15 12H3m0 0 4-4m-4 4 4 4" />
                <path d="M11 7V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6a2 2 0 0 1-2-2v-2" />
              </svg>
            </div>

            <h2 id="logout-dialog-title" className="mt-4 text-lg font-bold text-white">
              Se déconnecter
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              Voulez-vous vraiment vous déconnecter du tableau de bord ?
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setConfirming(false)}
                className="h-11 rounded-xl border border-line text-sm font-bold text-white/80 transition-colors hover:border-streex hover:text-white"
              >
                Non
              </button>
              <button
                type="button"
                onClick={confirmLogout}
                className="h-11 rounded-xl bg-streex text-sm font-bold text-white transition-colors hover:bg-streex-dark"
              >
                Oui, se déconnecter
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
