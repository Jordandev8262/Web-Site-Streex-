import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";

// Enregistre une demande envoyée depuis le formulaire de contact.
export async function POST(request) {
  try {
    const body = await request.json();
    const name = String(body?.name || "").trim().slice(0, 120);
    const email = String(body?.email || "").trim().slice(0, 160);
    const message = String(body?.message || "").trim().slice(0, 4000);

    if (!name || !email || !message) {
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
