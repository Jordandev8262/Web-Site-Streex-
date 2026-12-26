"use client";

import { useEffect, useRef, useState } from "react";

const initial = {
  name: "",
  email: "",
  company: "",
  need: "Communication",
  message: "",
};

export default function ContactForm() {
  const [values, setValues] = useState(initial);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  // Champ piège (honeypot) : vide pour un humain, rempli par les robots.
  const [nickname, setNickname] = useState("");
  // Horodatage : une soumission anormalement rapide est considérée comme un bot.
  // Initialisé côté client (useEffect) pour rester compatible avec le prérendu.
  const startedAt = useRef(0);
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  function update(event) {
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function onSubmit(event) {
    event.preventDefault();
    setSending(true);
    setError("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          nickname,
          startedAt: startedAt.current,
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || data.ok === false) {
        throw new Error(data.error || "Envoi impossible.");
      }
      startedAt.current = Date.now();
      setSent(true);
    } catch (submitError) {
      setError(
        submitError.message ||
          "Une erreur est survenue. Réessayez ou écrivez-nous directement."
      );
    } finally {
      setSending(false);
    }
  }

  if (sent) {
    return (
      <div className="rounded-3xl border border-line bg-streex/10 p-8">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-streex">Message reçu</p>
        <h2 className="mt-2 text-2xl font-semibold text-white">Merci {values.name.split(" ")[0] || ""}. On revient vers vous.</h2>
        <p className="mt-3 text-sm leading-6 text-white/60">
          Votre demande est bien arrivée dans notre boîte. On revient vers vous
          rapidement, généralement sous 24 heures ouvrées.
        </p>
        <button
          type="button"
          onClick={() => {
            setSent(false);
            setValues(initial);
            setNickname("");
            startedAt.current = Date.now();
          }}
          className="mt-6 h-10 rounded-full bg-white px-4 text-sm font-bold text-background"
        >
          Écrire un autre message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="relative z-10 grid gap-4 rounded-[2rem] border border-line bg-chip/30 p-6 backdrop-blur-xl shadow-2xl sm:p-8">
      {/* Champ piège invisible pour les humains ; les robots le remplissent. */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label>
          Ne pas remplir
          <input
            type="text"
            name="nickname"
            tabIndex={-1}
            autoComplete="off"
            value={nickname}
            onChange={(event) => setNickname(event.target.value)}
          />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Nom complet" name="name" value={values.name} onChange={update} required placeholder="Jean Dupont" />
        <Field label="Adresse e-mail" name="email" type="email" value={values.email} onChange={update} required placeholder="jean@entreprise.com" />
        <Field label="Société" name="company" value={values.company} onChange={update} placeholder="Nom de votre structure" />
        
        <label className="group block text-sm font-bold tracking-tight text-white/90">
          Besoin principal
          <div className="relative mt-1.5">
            <select
              name="need"
              value={values.need}
              onChange={update}
              className="h-11 w-full appearance-none rounded-xl border border-line bg-background/50 px-4 text-sm font-medium text-white outline-none transition-all focus:border-streex focus:ring-1 focus:ring-streex/20"
            >
              <option className="bg-background">Communication</option>
              <option className="bg-background">Marketing Digital</option>
              <option className="bg-background">Intelligence artificielle</option>
              <option className="bg-background">Accompagnement Global</option>
            </select>
            <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </label>
      </div>

      <label className="block text-sm font-bold tracking-tight text-white/90">
        Votre projet
        <textarea
          name="message"
          required
          value={values.message}
          onChange={update}
          rows={3}
          placeholder="Quels sont vos objectifs ?"
          className="mt-1.5 w-full resize-none rounded-xl border border-line bg-background/50 px-4 py-3 text-sm font-medium text-white outline-none transition-all focus:border-streex focus:ring-1 focus:ring-streex/20 placeholder:text-muted/50"
        />
      </label>

      {error ? (
        <p className="rounded-xl border border-streex/30 bg-streex/10 px-4 py-3 text-sm text-white/90">
          {error}
        </p>
      ) : null}

      <button 
        type="submit" 
        disabled={sending}
        className="group relative h-12 overflow-hidden rounded-xl bg-streex text-sm font-bold text-white transition-all hover:bg-streex-dark active:scale-[0.98] disabled:opacity-60"
      >
        <span className="relative z-10">{sending ? "Envoi…" : "Envoyer la demande"}</span>
        <div className="absolute inset-0 z-0 translate-x-[-100%] bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-500 group-hover:translate-x-[100%]"></div>
      </button>
    </form>
  );
}

function Field({ label, name, value, onChange, type = "text", required = false, placeholder = "" }) {
  return (
    <label className="block text-sm font-bold tracking-tight text-white/90">
      {label}
      <input
        name={name}
        type={type}
        required={required}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="mt-1.5 h-11 w-full rounded-xl border border-line bg-background/50 px-4 text-sm font-medium text-white outline-none transition-all focus:border-streex focus:ring-1 focus:ring-streex/20 placeholder:text-muted/50"
      />
    </label>
  );
}
