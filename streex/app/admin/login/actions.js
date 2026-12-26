"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import {
  ADMIN_COOKIE,
  SESSION_MAX_AGE,
  checkEmail,
  checkPassword,
  createSessionToken,
} from "@/lib/auth";
import { getClientIp } from "@/lib/security";
import { checkRateLimits, formatRetryAfter } from "@/lib/rate-limit";

// 8 tentatives par IP et par e-mail, fenêtre de 15 minutes.
const LOGIN_LIMIT = 8;
const LOGIN_WINDOW_SECONDS = 15 * 60;

export async function loginAction(prevState, formData) {
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const password = formData.get("password");

  if (!process.env.ADMIN_PASSWORD) {
    return { error: "Mot de passe non configuré (ADMIN_PASSWORD manquant)." };
  }

  const ip = getClientIp(await headers());
  const limit = await checkRateLimits([
    { key: `admin-login:ip:${ip}`, limit: LOGIN_LIMIT, windowSeconds: LOGIN_WINDOW_SECONDS },
    {
      key: `admin-login:email:${email || "vide"}`,
      limit: LOGIN_LIMIT,
      windowSeconds: LOGIN_WINDOW_SECONDS,
    },
  ]);
  if (!limit.allowed) {
    return {
      error: `Trop de tentatives. Réessayez dans ${formatRetryAfter(limit.retryAfter)}.`,
    };
  }

  // Message unique pour éviter de révéler si l'e-mail existe (anti-énumération).
  const okEmail = checkEmail(email);
  const okPassword = checkPassword(password);
  if (!okEmail || !okPassword) {
    return { error: "E-mail ou mot de passe incorrect." };
  }

  const cookieStore = await cookies();
  cookieStore.set(ADMIN_COOKIE, createSessionToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });

  redirect("/admin");
}
