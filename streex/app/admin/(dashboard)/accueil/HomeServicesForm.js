"use client";

import { useActionState, useState } from "react";
import { saveHomeServices } from "./actions";
import { Notice } from "@/components/admin/ui";

const fields = [
  { key: "kicker", label: "Sur-titre", placeholder: "Communication digitale" },
  { key: "title", label: "Titre", placeholder: "Une marque claire, sur tous les écrans" },
];

export default function HomeServicesForm({ initialCards = [], configured = true }) {
  const [state, formAction, pending] = useActionState(saveHomeServices, null);
  const [cards, setCards] = useState(initialCards);

  function update(index, key, value) {
    setCards((current) =>
      current.map((card, i) => (i === index ? { ...card, [key]: value } : card))
    );
  }

  return (
    <form action={formAction} className="space-y-6">
      <input type="hidden" name="cards" value={JSON.stringify(cards)} />

      {!configured ? (
        <Notice tone="warn">
          Supabase n&apos;est pas configuré : les modifications ne pourront pas être
          enregistrées tant que la base n&apos;est pas connectée.
        </Notice>
      ) : null}

      {cards.map((card, index) => (
        <fieldset
          key={index}
          className="rounded-2xl border border-line bg-chip/40 p-5 sm:p-6"
        >
          <legend className="px-1 text-xs font-bold uppercase tracking-[0.16em] text-streex">
            Carte {index + 1}
          </legend>

          <div className="grid gap-5 lg:grid-cols-[1fr_240px]">
            <div className="space-y-4">
              {fields.map((field) => (
                <label key={field.key} className="block text-sm font-bold text-white/90">
                  {field.label}
                  <input
                    type="text"
                    value={card[field.key] || ""}
                    onChange={(event) => update(index, field.key, event.target.value)}
                    placeholder={field.placeholder}
                    className="mt-1.5 h-11 w-full rounded-xl border border-line bg-background/50 px-4 text-sm font-medium text-white outline-none transition-all focus:border-streex focus:ring-1 focus:ring-streex/20 placeholder:text-muted/50"
                  />
                </label>
              ))}

              <label className="block text-sm font-bold text-white/90">
                Description
                <textarea
                  value={card.text || ""}
                  onChange={(event) => update(index, "text", event.target.value)}
                  rows={3}
                  className="mt-1.5 w-full resize-none rounded-xl border border-line bg-background/50 px-4 py-3 text-sm font-medium text-white outline-none transition-all focus:border-streex focus:ring-1 focus:ring-streex/20"
                />
              </label>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-bold text-white/90">
                  Lien
                  <input
                    type="text"
                    value={card.href || ""}
                    onChange={(event) => update(index, "href", event.target.value)}
                    placeholder="/services/communication"
                    className="mt-1.5 h-11 w-full rounded-xl border border-line bg-background/50 px-4 text-sm font-medium text-white outline-none transition-all focus:border-streex focus:ring-1 focus:ring-streex/20 placeholder:text-muted/50"
                  />
                </label>

                <label className="block text-sm font-bold text-white/90">
                  Image (URL)
                  <input
                    type="url"
                    value={card.image || ""}
                    onChange={(event) => update(index, "image", event.target.value)}
                    placeholder="https://…"
                    className="mt-1.5 h-11 w-full rounded-xl border border-line bg-background/50 px-4 text-sm font-medium text-white outline-none transition-all focus:border-streex focus:ring-1 focus:ring-streex/20 placeholder:text-muted/50"
                  />
                </label>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-bold text-white/90">Aperçu de l&apos;image</p>
              <div
                className="h-40 w-full rounded-xl border border-line bg-background/60 bg-cover bg-center"
                style={card.image ? { backgroundImage: `url(${card.image})` } : undefined}
                aria-hidden="true"
              />
            </div>
          </div>
        </fieldset>
      ))}

      {state?.error ? <Notice tone="error">{state.error}</Notice> : null}
      {state?.ok ? <Notice tone="info">Modifications enregistrées. La page d&apos;accueil est à jour.</Notice> : null}

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={pending || !configured}
          className="h-11 rounded-xl bg-streex px-6 text-sm font-bold text-white transition-colors hover:bg-streex-dark disabled:opacity-60"
        >
          {pending ? "Enregistrement…" : "Enregistrer les modifications"}
        </button>
      </div>
    </form>
  );
}
