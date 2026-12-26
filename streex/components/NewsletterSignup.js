"use client";

import { useState } from "react";

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(event) {
    event.preventDefault();
    setSending(true);
    setError("");
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || data.ok === false) {
        throw new Error(data.error || "Inscription impossible.");
      }
      setSent(true);
    } catch (submitError) {
      setError(submitError.message || "Une erreur est survenue. Réessayez.");
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="border-t border-line bg-[#0f1419]">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-4 py-14 lg:flex-row lg:items-center lg:justify-between lg:px-6">
        <div className="max-w-xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-streex">Newsletter</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Recevez nos idées, campagnes et systèmes
          </h2>
          <p className="mt-3 text-sm leading-6 text-white/60">
            Une lettre courte, une fois par mois. Pas de spam, désinscription en un clic.
          </p>
        </div>

        {sent ? (
          <p className="text-sm font-semibold text-streex">
            Merci ! Votre inscription est bien notée.
          </p>
        ) : (
          <div className="w-full max-w-md">
            <form onSubmit={onSubmit} className="flex w-full flex-col gap-3 sm:flex-row">
              <input
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Votre adresse e-mail"
                aria-label="Adresse e-mail"
                className="h-12 w-full rounded-xl border border-line bg-background/50 px-4 text-sm font-medium text-white outline-none transition-all focus:border-streex focus:ring-1 focus:ring-streex/20 placeholder:text-muted/50"
              />
              <button
                type="submit"
                disabled={sending}
                className="h-12 shrink-0 rounded-xl bg-streex px-6 text-sm font-bold text-white transition-colors hover:bg-streex-dark disabled:opacity-60"
              >
                {sending ? "Envoi…" : "S’inscrire"}
              </button>
            </form>
            {error ? (
              <p className="mt-2 text-sm text-streex">{error}</p>
            ) : null}
          </div>
        )}
      </div>
    </section>
  );
}
