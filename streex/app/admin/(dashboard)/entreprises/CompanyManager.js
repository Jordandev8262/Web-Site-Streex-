"use client";

import { useActionState, useEffect, useState } from "react";
import {
  createCompany,
  deactivateCompany,
  deleteCompany,
  updateCompany,
} from "./actions";
import { Empty, Notice, Panel, formatDate } from "@/components/admin/ui";

const inputClass =
  "mt-1.5 h-11 w-full rounded-xl border border-line bg-background/50 px-4 text-sm font-medium text-white outline-none transition-all focus:border-streex focus:ring-1 focus:ring-streex/20 placeholder:text-muted/50";
const labelClass = "block text-sm font-bold text-white/90";
const primaryBtn =
  "h-11 rounded-xl bg-streex px-5 text-sm font-bold text-white transition-colors hover:bg-streex-dark disabled:opacity-60";
const ghostBtn =
  "h-9 rounded-xl border border-line px-4 text-xs font-bold text-white/80 transition-colors hover:border-streex hover:text-white disabled:opacity-50";
const dangerBtn =
  "h-9 rounded-xl border border-streex/40 px-4 text-xs font-bold text-streex transition-colors hover:bg-streex/10 disabled:opacity-50";

// Champs communs aux formulaires de création et de modification.
function CompanyFields({ company = {}, isEdit = false }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <label className={labelClass}>
        Nom de l&apos;entreprise
        <input
          type="text"
          name="name"
          required
          defaultValue={company.name || ""}
          placeholder="Streex SARL"
          className={inputClass}
        />
      </label>

      <label className={labelClass}>
        Personne de contact
        <input
          type="text"
          name="contact_name"
          defaultValue={company.contact_name || ""}
          placeholder="Nom du contact"
          className={inputClass}
        />
      </label>

      <label className={labelClass}>
        Secteur
        <input
          type="text"
          name="industry"
          defaultValue={company.industry || ""}
          placeholder="Communication, retail…"
          className={inputClass}
        />
      </label>

      <label className={labelClass}>
        E-mail (identifiant de connexion)
        <input
          type="email"
          name="email"
          required
          autoComplete="off"
          defaultValue={company.email || ""}
          placeholder="contact@entreprise.com"
          className={inputClass}
        />
      </label>

      <label className={labelClass}>
        Formule
        <input
          type="text"
          name="plan"
          defaultValue={company.plan || ""}
          placeholder="Standard, Premium…"
          className={inputClass}
        />
      </label>

      <label className={labelClass}>
        {isEdit ? "Nouveau mot de passe (optionnel)" : "Mot de passe"}
        <input
          type="password"
          name="password"
          required={!isEdit}
          minLength={6}
          autoComplete="new-password"
          placeholder={isEdit ? "Laisser vide pour conserver" : "6 caractères minimum"}
          className={inputClass}
        />
      </label>
    </div>
  );
}

export default function CompanyManager({ companies = [], configured = true }) {
  const [createState, createAction, creating] = useActionState(createCompany, null);
  const [editState, editAction, saving] = useActionState(updateCompany, null);
  const [editingId, setEditingId] = useState(null);
  const [formKey, setFormKey] = useState(0);

  // Vide le formulaire de création après un enregistrement réussi.
  useEffect(() => {
    if (createState?.ok) setFormKey((key) => key + 1);
  }, [createState]);

  // Sort du mode édition après une modification réussie.
  useEffect(() => {
    if (editState?.ok) setEditingId(null);
  }, [editState]);

  return (
    <div className="space-y-6">
      <Panel
        title="Activer un compte entreprise"
        description="Créez un accès (e-mail + mot de passe) que l'entreprise utilisera depuis la page Connexion."
      >
        {!configured ? (
          <Notice tone="warn">
            Supabase n&apos;est pas encore configuré : les comptes ne pourront pas
            être enregistrés.
          </Notice>
        ) : null}

        <form key={formKey} action={createAction} className="space-y-4">
          <CompanyFields />
          {createState?.error ? <Notice tone="error">{createState.error}</Notice> : null}
          {createState?.ok ? <Notice tone="info">Compte entreprise activé.</Notice> : null}
          <div className="flex justify-end">
            <button type="submit" disabled={!configured || creating} className={primaryBtn}>
              {creating ? "Activation…" : "Créer et activer le compte"}
            </button>
          </div>
        </form>
      </Panel>

      <Panel
        title={`Comptes (${companies.length})`}
        description="Activez, modifiez ou désactivez l'accès d'une entreprise."
      >
        {companies.length === 0 ? (
          <Empty>Aucune entreprise enregistrée pour le moment.</Empty>
        ) : (
          <ul className="space-y-3">
            {companies.map((company) => {
              const activated = Boolean(company.activated);
              return (
                <li key={company.id} className="rounded-2xl border border-line bg-background/40 p-4">
                  {editingId === company.id ? (
                    <form action={editAction} className="space-y-4">
                      <input type="hidden" name="id" value={company.id} />
                      <CompanyFields company={company} isEdit />
                      {editState?.error ? <Notice tone="error">{editState.error}</Notice> : null}
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingId(null)}
                          className={ghostBtn}
                        >
                          Annuler
                        </button>
                        <button type="submit" disabled={saving} className={primaryBtn}>
                          {saving ? "Enregistrement…" : "Enregistrer"}
                        </button>
                      </div>
                    </form>
                  ) : (
                    <div className="flex flex-wrap items-start gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="font-bold text-white">{company.name}</p>
                          <span
                            className={`rounded-full px-3 py-0.5 text-xs font-bold ${
                              activated
                                ? "bg-emerald-500/15 text-emerald-300"
                                : "bg-streex/15 text-streex"
                            }`}
                          >
                            {activated ? "Compte activé" : "Non activé"}
                          </span>
                        </div>
                        <dl className="mt-2 grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
                          <div className="flex justify-between gap-3">
                            <dt className="text-muted">E-mail</dt>
                            <dd className="truncate font-medium text-white/90">
                              {company.email || "—"}
                            </dd>
                          </div>
                          <div className="flex justify-between gap-3">
                            <dt className="text-muted">Contact</dt>
                            <dd className="truncate font-medium text-white/90">
                              {company.contact_name || "—"}
                            </dd>
                          </div>
                          <div className="flex justify-between gap-3">
                            <dt className="text-muted">Secteur</dt>
                            <dd className="truncate font-medium text-white/90">
                              {company.industry || "—"}
                            </dd>
                          </div>
                          <div className="flex justify-between gap-3">
                            <dt className="text-muted">Formule</dt>
                            <dd className="truncate font-medium text-white/90">
                              {company.plan || "—"}
                            </dd>
                          </div>
                          <div className="flex justify-between gap-3">
                            <dt className="text-muted">Activé le</dt>
                            <dd className="font-medium text-white/90">
                              {formatDate(company.activated_at)}
                            </dd>
                          </div>
                        </dl>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingId(company.id)}
                          disabled={!configured}
                          className={ghostBtn}
                        >
                          {activated ? "Modifier / Renouveler" : "Activer"}
                        </button>
                        {activated ? (
                          <form
                            action={deactivateCompany}
                            onSubmit={(event) => {
                              if (!confirm("Désactiver l'accès de cette entreprise ?")) {
                                event.preventDefault();
                              }
                            }}
                          >
                            <input type="hidden" name="id" value={company.id} />
                            <button type="submit" disabled={!configured} className={ghostBtn}>
                              Désactiver
                            </button>
                          </form>
                        ) : null}
                        <form
                          action={deleteCompany}
                          onSubmit={(event) => {
                            if (!confirm("Supprimer définitivement cette entreprise ?")) {
                              event.preventDefault();
                            }
                          }}
                        >
                          <input type="hidden" name="id" value={company.id} />
                          <button type="submit" disabled={!configured} className={dangerBtn}>
                            Supprimer
                          </button>
                        </form>
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </Panel>
    </div>
  );
}
