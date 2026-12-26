"use client";

import { useActionState, useEffect, useState } from "react";
import {
  createTransaction,
  deleteTransaction,
  updateTransaction,
} from "./actions";
import { Empty, Notice, Panel, formatDay, formatMoney } from "@/components/admin/ui";

const inputClass =
  "mt-1.5 h-11 w-full rounded-xl border border-line bg-background/50 px-4 text-sm font-medium text-white outline-none transition-all focus:border-streex focus:ring-1 focus:ring-streex/20 placeholder:text-muted/50";
const labelClass = "block text-sm font-bold text-white/90";
const primaryBtn =
  "h-11 rounded-xl bg-streex px-5 text-sm font-bold text-white transition-colors hover:bg-streex-dark disabled:opacity-60";
const ghostBtn =
  "h-9 rounded-xl border border-line px-4 text-xs font-bold text-white/80 transition-colors hover:border-streex hover:text-white disabled:opacity-50";
const dangerBtn =
  "h-9 rounded-xl border border-streex/40 px-4 text-xs font-bold text-streex transition-colors hover:bg-streex/10 disabled:opacity-50";

// Champs communs au formulaire d'ajout et de modification d'une opération.
function TransactionFields({ today, tx = {} }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <label className={labelClass}>
        Type
        <select name="type" defaultValue={tx.type || "in"} className={inputClass}>
          <option value="in">Entrée (recette)</option>
          <option value="out">Sortie (dépense)</option>
        </select>
      </label>

      <label className={`${labelClass} lg:col-span-2`}>
        Libellé
        <input
          type="text"
          name="label"
          required
          defaultValue={tx.label || ""}
          placeholder="Paiement client, achat logiciel…"
          className={inputClass}
        />
      </label>

      <label className={labelClass}>
        Montant
        <input
          type="number"
          name="amount"
          required
          min="0.01"
          step="0.01"
          defaultValue={tx.amount ?? ""}
          placeholder="0.00"
          className={inputClass}
        />
      </label>

      <label className={labelClass}>
        Devise
        <input
          type="text"
          name="currency"
          defaultValue={tx.currency || "USD"}
          className={inputClass}
        />
      </label>

      <label className={labelClass}>
        Date
        <input
          type="date"
          name="occurred_on"
          defaultValue={tx.occurred_on || today}
          className={inputClass}
        />
      </label>

      <label className={`${labelClass} lg:col-span-2`}>
        Catégorie
        <input
          type="text"
          name="category"
          defaultValue={tx.category || ""}
          placeholder="Client, fournisseur, salaire…"
          className={inputClass}
        />
      </label>

      <label className={labelClass}>
        Note
        <input
          type="text"
          name="note"
          defaultValue={tx.note || ""}
          className={inputClass}
        />
      </label>
    </div>
  );
}

export default function FinanceManager({ transactions = [], configured = true, today }) {
  const [createState, createAction, creating] = useActionState(createTransaction, null);
  const [editState, editAction, saving] = useActionState(updateTransaction, null);
  const [editingId, setEditingId] = useState(null);
  const [formKey, setFormKey] = useState(0);

  // Vide le formulaire d'ajout après un enregistrement réussi.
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
        title="Ajouter une opération"
        description="Enregistrez une entrée (recette) ou une sortie (dépense)."
      >
        {!configured ? (
          <Notice tone="warn">
            Supabase n&apos;est pas encore configuré : les opérations ne pourront pas
            être enregistrées.
          </Notice>
        ) : null}

        <form key={formKey} action={createAction} className="space-y-4">
          <TransactionFields today={today} />
          {createState?.error ? <Notice tone="error">{createState.error}</Notice> : null}
          {createState?.ok ? <Notice tone="info">Opération ajoutée.</Notice> : null}
          <div className="flex justify-end">
            <button type="submit" disabled={!configured || creating} className={primaryBtn}>
              {creating ? "Ajout…" : "Ajouter l'opération"}
            </button>
          </div>
        </form>
      </Panel>

      <Panel
        title={`Opérations (${transactions.length})`}
        description="Cliquez sur « Modifier » pour corriger une ligne, puis enregistrez."
      >
        {transactions.length === 0 ? (
          <Empty>Aucune opération enregistrée pour le moment.</Empty>
        ) : (
          <ul className="space-y-3">
            {transactions.map((tx) => {
              const isIncome = tx.type === "in";
              return (
                <li key={tx.id} className="rounded-2xl border border-line bg-background/40 p-4">
                  {editingId === tx.id ? (
                    <form action={editAction} className="space-y-4">
                      <input type="hidden" name="id" value={tx.id} />
                      <TransactionFields today={today} tx={tx} />
                      {editState?.error ? (
                        <Notice tone="error">{editState.error}</Notice>
                      ) : null}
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
                    <div className="flex flex-wrap items-center gap-3">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                          isIncome
                            ? "bg-emerald-500/15 text-emerald-300"
                            : "bg-streex/15 text-streex"
                        }`}
                      >
                        {isIncome ? "Entrée" : "Sortie"}
                      </span>

                      <div className="min-w-0 flex-1">
                        <p className="truncate font-semibold text-white">{tx.label}</p>
                        <p className="text-xs text-muted">
                          {formatDay(tx.occurred_on)}
                          {tx.category ? ` · ${tx.category}` : ""}
                        </p>
                      </div>

                      <span
                        className={`font-bold whitespace-nowrap ${
                          isIncome ? "text-emerald-300" : "text-white"
                        }`}
                      >
                        {isIncome ? "+" : "−"}
                        {formatMoney(tx.amount, tx.currency)}
                      </span>

                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingId(tx.id)}
                          disabled={!configured}
                          className={ghostBtn}
                        >
                          Modifier
                        </button>
                        <form
                          action={deleteTransaction}
                          onSubmit={(event) => {
                            if (!confirm("Supprimer cette opération ?")) {
                              event.preventDefault();
                            }
                          }}
                        >
                          <input type="hidden" name="id" value={tx.id} />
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
