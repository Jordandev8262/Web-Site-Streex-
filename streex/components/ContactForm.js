"use client";

import { useState } from "react";

const initial = {
  name: "",
  email: "",
  company: "",
  need: "Communication",
  budget: "À définir",
  message: "",
};

export default function ContactForm() {
  const [values, setValues] = useState(initial);
  const [sent, setSent] = useState(false);

  function update(event) {
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  function onSubmit(event) {
    event.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <div className="rounded-3xl border border-line bg-streex/10 p-8">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-streex">Message reçu</p>
        <h2 className="mt-2 text-2xl font-semibold text-white">Merci {values.name.split(" ")[0] || ""}. On revient vers vous.</h2>
        <p className="mt-3 text-sm leading-6 text-white/60">
          Ce formulaire de démonstration enregistre la demande dans la page, sans l’envoyer à un serveur. Branchez-le à votre boîte mail ou à un CRM pour le mettre en production.
        </p>
        <button
          type="button"
          onClick={() => {
            setSent(false);
            setValues(initial);
          }}
          className="mt-6 h-10 rounded-full bg-white px-4 text-sm font-bold text-background"
        >
          Écrire un autre message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 rounded-3xl border border-line bg-chip p-6 shadow-[0_10px_40px_rgba(0,0,0,0.2)] sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Nom" name="name" value={values.name} onChange={update} required />
        <Field label="E-mail" name="email" type="email" value={values.email} onChange={update} required />
        <Field label="Société" name="company" value={values.company} onChange={update} />
        <label className="block text-sm font-semibold text-white">
          Besoin
          <select
            name="need"
            value={values.need}
            onChange={update}
            className="mt-1.5 h-12 w-full rounded-xl border border-line bg-background px-3 text-sm font-medium text-white outline-none focus:border-streex"
          >
            <option className="bg-background">Communication</option>
            <option className="bg-background">Marketing</option>
            <option className="bg-background">Intelligence artificielle</option>
            <option className="bg-background">Les trois</option>
          </select>
        </label>
      </div>
      <label className="block text-sm font-semibold text-white">
        Budget indicatif
        <select
          name="budget"
          value={values.budget}
          onChange={update}
          className="mt-1.5 h-12 w-full rounded-xl border border-line bg-background px-3 text-sm font-medium text-white outline-none focus:border-streex"
        >
          <option className="bg-background">À définir</option>
          <option className="bg-background">Moins de 8 000 €</option>
          <option className="bg-background">8 000 à 25 000 €</option>
          <option className="bg-background">Plus de 25 000 €</option>
          <option className="bg-background">Accompagnement mensuel</option>
        </select>
      </label>
      <label className="block text-sm font-semibold text-white">
        Projet
        <textarea
          name="message"
          required
          value={values.message}
          onChange={update}
          rows={5}
          placeholder="Où en êtes-vous, et qu’est-ce qui doit changer ?"
          className="mt-1.5 w-full rounded-xl border border-line bg-background px-3 py-3 text-sm font-medium text-white outline-none focus:border-streex placeholder:text-muted"
        />
      </label>
      <button type="submit" className="h-12 rounded-full bg-streex text-sm font-bold text-white hover:bg-streex-dark">
        Envoyer la demande
      </button>
    </form>
  );
}

function Field({ label, name, value, onChange, type = "text", required = false }) {
  return (
    <label className="block text-sm font-semibold text-white">
      {label}
      <input
        name={name}
        type={type}
        required={required}
        value={value}
        onChange={onChange}
        className="mt-1.5 h-12 w-full rounded-xl border border-line bg-background px-3 text-sm font-medium text-white outline-none focus:border-streex"
      />
    </label>
  );
}
