"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { getSupabaseAdmin } from "@/lib/supabase";
import {
  COMPANY_COOKIE,
  SESSION_MAX_AGE,
  createCompanyToken,
  verifyPassword,
} from "@/lib/auth";
import { getClientIp } from "@/lib/security";
import { checkRateLimits, formatRetryAfter } from "@/lib/rate-limit";

// 8 tentatives par IP et par e-mail, fenêtre de 15 minutes.
const LOGIN_LIMIT = 8;
const LOGIN_WINDOW_SECONDS = 15 * 60;

// Authentifie une entreprise à partir de son e-mail et de son mot de passe.
export async function companyLoginAction(prevState, formData) {
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const password = String(formData.get("password") || "");

  if (!email || !password) {
    return { error: "Renseignez votre e-mail et votre mot de passe." };
  }

  const ip = getClientIp(await headers());
  const limit = await checkRateLimits([
    { key: `company-login:ip:${ip}`, limit: LOGIN_LIMIT, windowSeconds: LOGIN_WINDOW_SECONDS },
    { key: `company-login:email:${email}`, limit: LOGIN_LIMIT, windowSeconds: LOGIN_WINDOW_SECONDS },
  ]);
  if (!limit.allowed) {
    return {
      error: `Trop de tentatives. Réessayez dans ${formatRetryAfter(limit.retryAfter)}.`,
    };
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return { error: "La connexion client n'est pas disponible pour le moment." };
  }

  const { data } = await supabase
    .from("companies")
    .select("id, password_hash, status")
    .eq("email", email)
    .limit(1)
    .maybeSingle();

  // Message unique pour toutes les causes d'échec : impossible de savoir si
  // l'e-mail existe, si le compte est désactivé ou si le mot de passe est faux.
  const failure = { error: "E-mail ou mot de passe incorrect." };
  if (!data || !data.password_hash) return failure;
  if (!verifyPassword(password, data.password_hash)) return failure;
  if ((data.status || "actif") !== "actif") return failure;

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
