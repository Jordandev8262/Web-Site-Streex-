import crypto from "node:crypto";

export const ADMIN_COOKIE = "streex_admin";
export const SESSION_MAX_AGE = 60 * 60 * 12; // 12 heures

function secret() {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    process.env.ADMIN_PASSWORD ||
    "streex-dev-secret"
  );
}

/** Construit un cookie de session signé : "<expiration>.<signature>". */
export function createSessionToken() {
  const expiry = Date.now() + SESSION_MAX_AGE * 1000;
  const signature = crypto
    .createHmac("sha256", secret())
    .update(String(expiry))
    .digest("hex");
  return `${expiry}.${signature}`;
}

/** Vérifie qu'un cookie de session est valide et non expiré. */
export function verifySessionToken(token) {
  if (!token || typeof token !== "string") return false;
  const [expiry, signature] = token.split(".");
  if (!expiry || !signature) return false;
  if (Number(expiry) < Date.now()) return false;
  const expected = crypto
    .createHmac("sha256", secret())
    .update(String(expiry))
    .digest("hex");
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export const ADMIN_EMAIL_DEFAULT = "contactstreex@gmail.com";

/** Vérifie que l'e-mail saisi correspond à ADMIN_EMAIL (défaut : contactstreex@gmail.com). */
export function checkEmail(input) {
  const expected = (process.env.ADMIN_EMAIL || ADMIN_EMAIL_DEFAULT)
    .trim()
    .toLowerCase();
  const value = String(input ?? "").trim().toLowerCase();
  return value.length > 0 && value === expected;
}

/** Compare le mot de passe saisi à ADMIN_PASSWORD (comparaison à temps constant). */
export function checkPassword(input) {
  const expected = process.env.ADMIN_PASSWORD || "";
  if (!expected) return false;
  const a = Buffer.from(String(input ?? ""));
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}
