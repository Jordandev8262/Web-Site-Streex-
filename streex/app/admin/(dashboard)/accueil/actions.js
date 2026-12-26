"use server";

import { updateTag } from "next/cache";
import { getSupabaseAdmin } from "@/lib/supabase";
import { HOME_SERVICES_TAG } from "@/lib/home-content";

// Enregistre les 3 cartes de la section « Un seul endroit pour faire avancer
// la marque » puis invalide le cache de la page d'accueil.
// Remplacement complet (delete + insert) : l'opération est idempotente et
// indépendante des identifiants envoyés par le formulaire.
export async function saveHomeServices(prevState, formData) {
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return { error: "Supabase n'est pas configuré : enregistrement impossible." };
  }

  let cards;
  try {
    cards = JSON.parse(String(formData.get("cards") || "[]"));
  } catch {
    return { error: "Données du formulaire illisibles." };
  }

  if (!Array.isArray(cards) || cards.length === 0) {
    return { error: "Aucune carte à enregistrer." };
  }

  const rows = cards.slice(0, 3).map((card, index) => ({
    position: index,
    kicker: String(card.kicker || "").slice(0, 120),
    title: String(card.title || "").slice(0, 200),
    text: String(card.text || "").slice(0, 800),
    image: String(card.image || "").slice(0, 500),
    href: String(card.href || "").slice(0, 300),
    updated_at: new Date().toISOString(),
  }));

  const { error: deleteError } = await supabase
    .from("home_services")
    .delete()
    .gte("id", 0);
  if (deleteError) return { error: deleteError.message };

  const { error: insertError } = await supabase.from("home_services").insert(rows);
  if (insertError) return { error: insertError.message };

  updateTag(HOME_SERVICES_TAG);
  return { ok: true };
}
