"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getSupabaseAdmin } from "@/lib/supabase";
import {
  COMPANY_COOKIE,
  SESSION_MAX_AGE,
  createCompanyToken,
  verifyPassword,
} from "@/lib/auth";

// Authentifie une entreprise à partir de son e-mail et de son mot de passe.
export async function companyLoginAction(prevState, formData) {
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const password = String(formData.get("password") || "");

  if (!email || !password) {
    return { error: "Renseignez votre e-mail et votre mot de passe." };
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return { error: "La connexion client n'est pas disponible pour le moment." };
  }

  const { data, error } = await supabase
    .from("companies")
    .select("id, password_hash, status")
    .eq("email", email)
    .limit(1)
    .maybeSingle();

  if (error) return { error: "Connexion impossible. Réessayez plus tard." };
  if (!data || !data.password_hash) {
    return { error: "Aucun compte actif pour cet e-mail." };
  }
  if ((data.status || "actif") !== "actif") {
    return { error: "Ce compte est désactivé. Contactez votre conseiller Streex." };
  }
  if (!verifyPassword(password, data.password_hash)) {
    return { error: "Mot de passe incorrect." };
  }

  const cookieStore = await cookies();
  cookieStore.set(COMPANY_COOKIE, createCompanyToken(data.id), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });

  redirect("/espace-client");
}

// Ferme la session de l'espace client.
export async function companyLogoutAction() {
  const cookieStore = await cookies();
  cookieStore.delete(COMPANY_COOKIE);
  redirect("/connexion");
}
