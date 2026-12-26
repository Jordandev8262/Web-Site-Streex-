import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";

// Enregistre un abonné à la newsletter.
export async function POST(request) {
  try {
    const body = await request.json();
    const email = String(body?.email || "").trim().toLowerCase().slice(0, 160);

    if (!email || !email.includes("@")) {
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
      return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
    }

    return NextResponse.json({ ok: true, saved: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Requête invalide." },
      { status: 400 }
    );
  }
}
