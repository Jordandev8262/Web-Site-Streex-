import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";
import { checkRateLimits } from "@/lib/rate-limit";
import { getClientIp, isSameOrigin, readJsonBody } from "@/lib/security";

// Le tracking est déclenché à chaque page vue : la limite est volontairement
// large (par IP) pour ne pas pénaliser les réseaux partagés, tout en coupant
// l'abus massif.
const LIMIT = 240;
const WINDOW_SECONDS = 60;

// Reçoit les visites envoyées par le composant VisitorTracker.
export async function POST(request) {
  if (!isSameOrigin(request.headers)) {
    return NextResponse.json({ ok: false }, { status: 403 });
  }

  const ip = getClientIp(request.headers);
  const limit = await checkRateLimits([
    { key: `track:ip:${ip}`, limit: LIMIT, windowSeconds: WINDOW_SECONDS },
  ]);
  if (!limit.allowed) {
    return NextResponse.json({ ok: false }, { status: 429 });
  }

  try {
    const supabase = getSupabaseAdmin();
    if (!supabase) {
      return NextResponse.json({ ok: true, skipped: "not-configured" });
    }

    const { data: body, error: bodyError } = await readJsonBody(request, 4 * 1024);
    if (bodyError) {
      return NextResponse.json({ ok: true, skipped: "invalid" });
    }

    const path = typeof body?.path === "string" ? body.path : "/";
    if (!path.startsWith("/") || path.startsWith("/admin")) {
      return NextResponse.json({ ok: true, skipped: "ignored" });
    }

    await supabase.from("page_views").insert({
      path: path.slice(0, 300),
      referrer: body?.referrer ? String(body.referrer).slice(0, 300) : null,
      device: body?.device ? String(body.device).slice(0, 40) : null,
      session_id: body?.sessionId ? String(body.sessionId).slice(0, 64) : null,
    });

    return NextResponse.json({ ok: true });
  } catch {
    // On ne casse jamais l'expérience visiteur à cause du tracking.
    return NextResponse.json({ ok: true });
  }
}
