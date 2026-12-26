import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";
import { checkRateLimits, formatRetryAfter } from "@/lib/rate-limit";
import {
  getClientIp,
  isSameOrigin,
  looksLikeBot,
  readJsonBody,
} from "@/lib/security";

// 5 inscriptions par IP toutes les 10 minutes.
const LIMIT = 5;
const WINDOW_SECONDS = 10 * 60;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Enregistre un abonné à la newsletter.
export async function POST(request) {
  if (!isSameOrigin(request.headers)) {
    return NextResponse.json(
      { ok: false, error: "Origine non autorisée." },
      { status: 403 }
    );
  }

  const ip = getClientIp(request.headers);
  const limit = await checkRateLimits([
    { key: `newsletter:ip:${ip}`, limit: LIMIT, windowSeconds: WINDOW_SECONDS },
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

  // Robot détecté : faux succès, aucune donnée enregistrée.
  if (looksLikeBot(body)) {
    return NextResponse.json({ ok: true, saved: false });
  }

  const email = String(body?.email || "").trim().toLowerCase().slice(0, 160);
  if (!email || !EMAIL_PATTERN.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Adresse e-mail invalide." },
      { status: 400 }
    );
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ ok: true, saved: false, reason: "not-configured" });
  }

  const { error } = await supabase
    .from("subscribers")
    .upsert({ email, status: "actif" }, { onConflict: "email" });

  if (error) {
    console.error("[newsletter] insertion échouée:", error.message);
    return NextResponse.json(
      { ok: false, error: "Inscription impossible. Réessayez plus tard." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true, saved: true });
}
