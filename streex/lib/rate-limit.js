// Limitation de débit (anti-force brute / anti-abus).
// Les compteurs sont stockés dans Supabase via la fonction Postgres
// `rate_limit_hit` : ils sont donc partagés entre toutes les instances
// serverless (Vercel), contrairement à un stockage en mémoire.
import { getSupabaseAdmin } from "@/lib/supabase";

/** Convertit un délai (en secondes) en texte lisible, ex. "2 min". */
export function formatRetryAfter(seconds) {
  const s = Math.max(1, Math.round(seconds));
  if (s < 60) return `${s} s`;
  return `${Math.ceil(s / 60)} min`;
}

/**
 * Incrémente un compteur et indique si la limite est dépassée.
 * En cas d'indisponibilité de Supabase, on laisse passer (fail-open) en
 * journalisant l'incident : on ne veut pas bloquer tout le site sur une panne.
 * @returns {Promise<{allowed:boolean, remaining:number, retryAfter:number}>}
 */
export async function rateLimitHit(key, limit, windowSeconds) {
  const supabase = getSupabaseAdmin();
  if (!supabase) return { allowed: true, remaining: limit, retryAfter: 0 };

  const { data, error } = await supabase.rpc("rate_limit_hit", {
    p_key: key,
    p_limit: limit,
    p_window_seconds: windowSeconds,
  });

  if (error) {
    console.error("[rate-limit] compteur indisponible:", error.message);
    return { allowed: true, remaining: limit, retryAfter: 0 };
  }

  const row = Array.isArray(data) ? data[0] : data;
  return {
    allowed: row?.allowed !== false,
    remaining: Number(row?.remaining ?? 0),
    retryAfter: Number(row?.retry_after ?? 0),
  };
}

/**
 * Applique plusieurs limites en parallèle et renvoie la première atteinte.
 * @param {{key:string, limit:number, windowSeconds:number}[]} specs
 * @returns {Promise<{allowed:boolean, retryAfter:number}>}
 */
export async function checkRateLimits(specs) {
  const results = await Promise.all(
    specs.map((spec) => rateLimitHit(spec.key, spec.limit, spec.windowSeconds))
  );
  const blocked = results.find((result) => !result.allowed);
  return blocked
    ? { allowed: false, retryAfter: blocked.retryAfter }
    : { allowed: true, retryAfter: 0 };
}
