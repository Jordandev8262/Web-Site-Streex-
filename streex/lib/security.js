// Utilitaires de sécurité partagés (serveur uniquement).

// Nom du champ « honeypot » : invisible pour l'utilisateur, rempli par les robots.
export const HONEYPOT_FIELD = "nickname";

// Taille maximale des corps JSON acceptés par les routes API publiques.
export const MAX_JSON_BYTES = 16 * 1024;

/**
 * Extrait l'adresse IP du client à partir des en-têtes de la requête.
 * Priorité à CF-Connecting-IP (Cloudflare), puis X-Forwarded-For (Vercel), puis X-Real-IP.
 */
export function getClientIp(headersLike) {
  if (!headersLike?.get) return "unknown";
  const cf = headersLike.get("cf-connecting-ip");
  if (cf) return cf.trim();
  const forwarded = headersLike.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  const real = headersLike.get("x-real-ip");
  if (real) return real.trim();
  return "unknown";
}

/**
 * Vérifie que la requête provient bien de notre site (défense anti-CSRF).
 * Renvoie true si l'en-tête Origin est absent (client non-navigateur) ou
 * correspond à l'hôte attendu.
 */
export function isSameOrigin(headersLike) {
  const origin = headersLike?.get?.("origin");
  if (!origin) return true;
  let originHost;
  try {
    originHost = new URL(origin).host;
  } catch {
    return false;
  }
  const host = headersLike.get("host");
  if (host && originHost === host) return true;
  const site = process.env.NEXT_PUBLIC_SITE_URL;
  if (site) {
    try {
      if (new URL(site).host === originHost) return true;
    } catch {
      // URL invalide : on ignore.
    }
  }
  return false;
}

/**
 * Détecte un robot via le champ honeypot ou une soumission trop rapide.
 * Un humain met toujours quelques secondes à remplir un formulaire.
 */
export function looksLikeBot(body, { minElapsedMs = 1500 } = {}) {
  const honeypot = body?.[HONEYPOT_FIELD];
  if (typeof honeypot === "string" && honeypot.trim() !== "") return true;
  const startedAt = Number(body?.startedAt);
  if (Number.isFinite(startedAt) && startedAt > 0 && Date.now() - startedAt < minElapsedMs) {
    return true;
  }
  return false;
}

/**
 * Lit et analyse un corps JSON en limitant sa taille (protection anti-amplification).
 * @returns {{ data: object } | { error: "payload-too-large" | "invalid-json" }}
 */
export async function readJsonBody(request, maxBytes = MAX_JSON_BYTES) {
  const declaredLength = Number(request.headers.get("content-length") || 0);
  if (declaredLength > maxBytes) return { error: "payload-too-large" };
  try {
    const text = await request.text();
    if (text.length > maxBytes) return { error: "payload-too-large" };
    return { data: text ? JSON.parse(text) : {} };
  } catch {
    return { error: "invalid-json" };
  }
}
