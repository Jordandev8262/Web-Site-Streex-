"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  ADMIN_COOKIE,
  SESSION_MAX_AGE,
  checkEmail,
  checkPassword,
  createSessionToken,
} from "@/lib/auth";

export async function loginAction(prevState, formData) {
  const email = formData.get("email");
  const password = formData.get("password");

  if (!process.env.ADMIN_PASSWORD) {
    return { error: "Mot de passe non configuré (ADMIN_PASSWORD manquant)." };
  }

  if (!checkEmail(email)) {
    return { error: "Adresse e-mail non autorisée." };
  }

  if (!checkPassword(password)) {
    return { error: "Mot de passe incorrect." };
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
