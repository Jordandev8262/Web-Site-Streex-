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
    <div className="relative flex min-h-[85vh] flex-col items-center justify-center px-4 py-20">
      {/* Éléments de design en arrière-plan */}
      <div className="absolute top-1/4 left-1/2 -z-10 h-64 w-64 -translate-x-1/2 rounded-full bg-streex/10 blur-[100px]"></div>
      
      <div className="w-full max-w-[440px]">
        <div className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-line bg-chip shadow-xl">
            <svg className="h-8 w-8 text-streex" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-streex">Espace Client</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-white">Bon retour parmi nous</h1>
          <p className="mt-3 text-sm text-muted">Accédez à votre tableau de bord et suivez vos projets en temps réel.</p>
        </div>

        <div className="mt-10 rounded-[2.5rem] border border-line bg-chip/30 p-8 backdrop-blur-xl shadow-2xl sm:p-10">
          <form onSubmit={onSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-bold tracking-tight text-white/90">E-mail professionnel</label>
              <div className="relative">
                <input 
                  type="email" 
                  required 
                  placeholder="nom@entreprise.com"
                  className="h-13 w-full rounded-2xl border border-line bg-background/50 px-4 pl-11 text-sm font-medium text-white outline-none transition-all focus:border-streex focus:ring-1 focus:ring-streex/20 placeholder:text-muted/50" 
                />
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.206" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-bold tracking-tight text-white/90">Mot de passe</label>
                <button type="button" className="text-xs font-semibold text-muted hover:text-streex">Oublié ?</button>
              </div>
              <div className="relative">
                <input 
                  type="password" 
                  required 
                  minLength={8} 
                  placeholder="••••••••"
                  className="h-13 w-full rounded-2xl border border-line bg-background/50 px-4 pl-11 text-sm font-medium text-white outline-none transition-all focus:border-streex focus:ring-1 focus:ring-streex/20 placeholder:text-muted/50" 
                />
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
              </div>
            </div>

            <button 
              type="submit" 
              className="group relative h-13 w-full overflow-hidden rounded-2xl bg-streex text-sm font-bold text-white transition-all hover:bg-streex-dark active:scale-[0.98]"
            >
              <span className="relative z-10">Se connecter</span>
              <div className="absolute inset-0 z-0 translate-x-[-100%] bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-500 group-hover:translate-x-[100%]"></div>
            </button>
          </form>

          {notice && (
            <div className="mt-6 flex gap-3 rounded-2xl border border-streex/20 bg-streex/5 p-4 animate-in fade-in slide-in-from-top-2 duration-300">
              <svg className="h-5 w-5 flex-shrink-0 text-streex" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-xs leading-relaxed text-white/80">{notice}</p>
            </div>
          )}
        </div>

        <div className="mt-8 text-center">
          <Link href="/contact" className="text-sm font-semibold text-muted transition-colors hover:text-white">
            Nouveau client ? <span className="text-streex">Prendre contact</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
