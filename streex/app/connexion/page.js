"use client";

import Link from "next/link";
import { useState } from "react";

export default function LoginPage() {
  const [notice, setNotice] = useState("");

  function onSubmit(event) {
    event.preventDefault();
    setNotice("L’espace client n’est pas encore ouvert. Écrivez-nous et on vous crée un accès quand le projet démarre.");
  }

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-16">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-streex">Espace client</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">Connexion</h1>
      <p className="mt-2 text-sm text-muted">Retrouvez briefs, fichiers et points d’étape. Page de démonstration.</p>
      <form onSubmit={onSubmit} className="mt-6 space-y-3">
        <label className="block text-sm font-semibold">
          E-mail
          <input type="email" required className="mt-1.5 h-12 w-full rounded-xl border border-line px-3 outline-none focus:border-streex" />
        </label>
        <label className="block text-sm font-semibold">
          Mot de passe
          <input type="password" required minLength={8} className="mt-1.5 h-12 w-full rounded-xl border border-line px-3 outline-none focus:border-streex" />
        </label>
        <button type="submit" className="h-12 w-full rounded-full bg-streex text-sm font-bold text-white">
          Entrer
        </button>
      </form>
      {notice ? <p className="mt-4 rounded-2xl bg-[#f3fbf7] p-4 text-sm leading-6">{notice}</p> : null}
      <Link href="/contact" className="mt-6 text-sm font-semibold text-streex">
        Pas encore de compte — contacter l’agence
      </Link>
    </div>
  );
}
