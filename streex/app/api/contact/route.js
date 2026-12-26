import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";
import { checkRateLimits, formatRetryAfter } from "@/lib/rate-limit";
import {
  getClientIp,
  isSameOrigin,
  looksLikeBot,
  readJsonBody,
} from "@/lib/security";

// 5 demandes par IP toutes les 10 minutes.
const LIMIT = 5;
const WINDOW_SECONDS = 10 * 60;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Enregistre une demande envoyée depuis le formulaire de contact.
export async function POST(request) {
  if (!isSameOrigin(request.headers)) {
    return NextResponse.json(
      { ok: false, error: "Origine non autorisée." },
      { status: 403 }
    );
  }

  const ip = getClientIp(request.headers);
  const limit = await checkRateLimits([
    { key: `contact:ip:${ip}`, limit: LIMIT, windowSeconds: WINDOW_SECONDS },
  ]);
  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false, error: `Trop de demandes. Réessayez dans ${formatRetryAfter(limit.retryAfter)}.` },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } }
    );
  }

  const { data: body, error: bodyError } = await readJsonBody(request);
  if (bodyError) {
    return NextResponse.json(
      { ok: false, error: "Requête invalide." },
      { status: 400 }
    );
  }

  // Robot détecté (champ piège rempli / soumission instantanée) : on répond un
  // faux succès pour ne rien apprendre au robot, sans rien enregistrer.
  if (looksLikeBot(body)) {
    return NextResponse.json({ ok: true, saved: false });
  }

  const name = String(body?.name || "").trim().slice(0, 120);
  const email = String(body?.email || "").trim().slice(0, 160);
  const message = String(body?.message || "").trim().slice(0, 4000);

  if (!name || !email || !message || !EMAIL_PATTERN.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Champs obligatoires manquants." },
      { status: 400 }
    );
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ ok: true, saved: false, reason: "not-configured" });
  }

  const { error } = await supabase.from("messages").insert({
    name,
    email,
    company: body?.company ? String(body.company).trim().slice(0, 160) : null,
    need: body?.need ? String(body.need).slice(0, 80) : null,
    message,
    status: "nouveau",
  });

  if (error) {
    // On ne renvoie jamais le détail technique au client.
    console.error("[contact] insertion échouée:", error.message);
    return NextResponse.json(
      { ok: false, error: "Envoi impossible. Réessayez plus tard." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true, saved: true });
}
