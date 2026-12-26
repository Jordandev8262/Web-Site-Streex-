"use server";

import { getSupabaseAdmin } from "@/lib/supabase";

// Extrait et valide les champs d'une opération de financement.
function parseTransaction(formData) {
  const type = formData.get("type") === "out" ? "out" : "in";
  const label = String(formData.get("label") || "").trim().slice(0, 200);
  const category = String(formData.get("category") || "").trim().slice(0, 120);
  const amount = Number(String(formData.get("amount") || "").replace(",", "."));
  const currency =
    String(formData.get("currency") || "USD").trim().toUpperCase().slice(0, 8) || "USD";
  const occurred = String(formData.get("occurred_on") || "").trim();
  const note = String(formData.get("note") || "").trim().slice(0, 500);

  return {
    type,
    label,
    category,
    amount,
    currency,
    occurred_on: occurred || new Date().toISOString().slice(0, 10),
    note,
  };
}

function validate(fields) {
  if (!fields.label) return "Le libellé est obligatoire.";
  if (!Number.isFinite(fields.amount) || fields.amount <= 0) {
    return "Le montant doit être un nombre supérieur à 0.";
  }
  return null;
}

// Ajoute une opération (entrée ou sortie).
export async function createTransaction(prevState, formData) {
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return { error: "Supabase n'est pas configuré : enregistrement impossible." };
  }

  const fields = parseTransaction(formData);
  const invalid = validate(fields);
  if (invalid) return { error: invalid };

  const { error } = await supabase.from("transactions").insert(fields);
  if (error) return { error: error.message };

  return { ok: true };
}

// Modifie une opération existante.
export async function updateTransaction(prevState, formData) {
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return { error: "Supabase n'est pas configuré : enregistrement impossible." };
  }

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) {
    return { error: "Opération introuvable." };
  }

  const fields = parseTransaction(formData);
  const invalid = validate(fields);
  if (invalid) return { error: invalid };

  const { error } = await supabase.from("transactions").update(fields).eq("id", id);
  if (error) return { error: error.message };

  return { ok: true };
}

// Supprime une opération.
export async function deleteTransaction(formData) {
  const supabase = getSupabaseAdmin();
  if (!supabase) return;

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) return;

  await supabase.from("transactions").delete().eq("id", id);
}
