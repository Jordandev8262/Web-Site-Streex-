"use client";

import Image from "next/image";
import { useActionState, useState } from "react";
import { loginAction } from "./actions";

export default function LoginForm() {
  const [state, formAction, pending] = useActionState(loginAction, null);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-sm">
        <div className="text-center">
          <Image
            src="/images/Logo.png"
            alt="Streex"
            width={200}
            height={56}
            priority
            className="mx-auto h-12 w-auto"
          />
          <h1 className="mt-4 text-2xl font-bold text-white">Tableau de bord</h1>
          <p className="mt-2 text-sm text-muted">
            Accès réservé. Connectez-vous avec votre adresse e-mail et le mot de
            passe administrateur.
          </p>
        </div>

        <form
          action={formAction}
          className="mt-8 space-y-4 rounded-3xl border border-line bg-chip/40 p-6"
        >
          <label className="block text-sm font-semibold text-white/90">
            Adresse e-mail
            <input
              type="email"
              name="email"
              required
              autoFocus
              autoComplete="username"
              placeholder="vous@exemple.com"
              className="mt-1.5 h-11 w-full rounded-xl border border-line bg-background/60 px-4 text-sm font-medium text-white outline-none transition-all focus:border-streex focus:ring-1 focus:ring-streex/20 placeholder:text-muted/50"
            />
          </label>

          <label className="block text-sm font-semibold text-white/90">
            Mot de passe
            <span className="relative mt-1.5 block">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                required
                autoComplete="current-password"
                placeholder="••••••••"
                className="h-11 w-full rounded-xl border border-line bg-background/60 pr-12 pl-4 text-sm font-medium text-white outline-none transition-all focus:border-streex focus:ring-1 focus:ring-streex/20 placeholder:text-muted/50"
              />
              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
                title={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
                className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-muted transition-colors hover:text-white"
              >
                {showPassword ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                    aria-hidden="true"
                  >
                    <path d="M3 3l18 18" />
                    <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                    <path d="M9.9 5.1A10.9 10.9 0 0 1 12 5c5.5 0 9 5 9 7a11.8 11.8 0 0 1-2.2 3.2" />
                    <path d="M6.6 6.6A11.6 11.6 0 0 0 3 12c0 2 3.5 7 9 7a10.9 10.9 0 0 0 4.3-.9" />
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                    aria-hidden="true"
                  >
                    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </span>
          </label>

          {state?.error ? (
            <p className="rounded-xl border border-streex/30 bg-streex/10 px-3 py-2 text-sm text-white/90">
              {state.error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={pending}
            className="h-11 w-full rounded-xl bg-streex text-sm font-bold text-white transition-colors hover:bg-streex-dark disabled:opacity-60"
          >
            {pending ? "Connexion…" : "Se connecter"}
          </button>
        </form>
      </div>
    </div>
  );
}
