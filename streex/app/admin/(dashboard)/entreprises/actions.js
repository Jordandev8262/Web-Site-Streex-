"use server";

import { revalidatePath } from "next/cache";
import { getSupabaseAdmin } from "@/lib/supabase";
import { hashPassword } from "@/lib/auth";

// Extrait et normalise les champs d'un compte entreprise.
function parseCompany(formData) {
  return {
    name: String(formData.get("name") || "").trim().slice(0, 200),
    contact_name: String(formData.get("contact_name") || "").trim().slice(0, 200),
    email: String(formData.get("email") || "").trim().toLowerCase().slice(0, 200),
    industry: String(formData.get("industry") || "").trim().slice(0, 120),
    plan: String(formData.get("plan") || "").trim().slice(0, 120),
    password: String(formData.get("password") || ""),
  };
}

function validate(fields) {
  if (!fields.name) return "Le nom de l'entreprise est obligatoire.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    return "Une adresse e-mail valide est obligatoire.";
  }
  return null;
}

// Crée une entreprise et active immédiatement son compte (e-mail + mot de passe).
export async function createCompany(prevState, formData) {
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return { error: "Supabase n'est pas configuré : enregistrement impossible." };
  }

  const fields = parseCompany(formData);
  const invalid = validate(fields);
  if (invalid) return { error: invalid };
  if (fields.password.length < 6) {
    return { error: "Le mot de passe doit contenir au moins 6 caractères." };
  }

  const { error } = await supabase.from("companies").insert({
    name: fields.name,
    contact_name: fields.contact_name,
    email: fields.email,
    industry: fields.industry,
    plan: fields.plan,
    status: "actif",
    password_hash: hashPassword(fields.password),
    activated_at: new Date().toISOString(),
  });
  if (error) return { error: error.message };

  revalidatePath("/admin/entreprises");
  return { ok: true };
}

// Met à jour une entreprise et active/renouvelle son accès si un mot de passe est fourni.
export async function updateCompany(prevState, formData) {
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return { error: "Supabase n'est pas configuré : enregistrement impossible." };
  }

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) {
    return { error: "Entreprise introuvable." };
  }

  const fields = parseCompany(formData);
  const invalid = validate(fields);
  if (invalid) return { error: invalid };

  const patch = {
    name: fields.name,
    contact_name: fields.contact_name,
    email: fields.email,
    industry: fields.industry,
    plan: fields.plan,
    status: "actif",
  };

  if (fields.password) {
    if (fields.password.length < 6) {
      return { error: "Le mot de passe doit contenir au moins 6 caractères." };
    }
    patch.password_hash = hashPassword(fields.password);
    patch.activated_at = new Date().toISOString();
  }

  const { error } = await supabase.from("companies").update(patch).eq("id", id);
  if (error) return { error: error.message };

  revalidatePath("/admin/entreprises");
  return { ok: true };
}

// Désactive l'accès au compte (conserve la fiche, retire le mot de passe).
export async function deactivateCompany(formData) {
  const supabase = getSupabaseAdmin();
  if (!supabase) return;

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) return;

  await supabase
    .from("companies")
    .update({ password_hash: null, activated_at: null, status: "inactif" })
    .eq("id", id);

  revalidatePath("/admin/entreprises");
}

// Supprime définitivement une entreprise.
export async function deleteCompany(formData) {
  const supabase = getSupabaseAdmin();
  if (!supabase) return;

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) return;

  await supabase.from("companies").delete().eq("id", id);

  revalidatePath("/admin/entreprises");
}
