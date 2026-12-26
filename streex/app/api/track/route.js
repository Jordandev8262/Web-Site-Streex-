import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";

// Reçoit les visites envoyées par le composant VisitorTracker.
export async function POST(request) {
  try {
    const supabase = getSupabaseAdmin();
    if (!supabase) {
      return NextResponse.json({ ok: true, skipped: "not-configured" });
    }

    const body = await request.json();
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
