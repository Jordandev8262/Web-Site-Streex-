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

// --- Comptes entreprises (espace client) ----------------------------

export const COMPANY_COOKIE = "streex_company";

function companySecret() {
  return (
    process.env.COMPANY_SESSION_SECRET ||
    process.env.ADMIN_SESSION_SECRET ||
    process.env.ADMIN_PASSWORD ||
    "streex-dev-secret"
  );
}

/** Hache un mot de passe (scrypt + sel aléatoire) : "<sel>:<empreinte>". */
export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(String(password), salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

/** Vérifie un mot de passe contre la valeur stockée (comparaison à temps constant). */
export function verifyPassword(password, stored) {
  if (!stored || typeof stored !== "string" || !stored.includes(":")) return false;
  const [salt, hash] = stored.split(":");
  if (!salt || !hash) return false;
  const computed = crypto.scryptSync(String(password), salt, 64).toString("hex");
  const a = Buffer.from(hash, "hex");
  const b = Buffer.from(computed, "hex");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

/** Construit le cookie de session d'une entreprise : "<id>.<expiration>.<signature>". */
export function createCompanyToken(companyId) {
  const expiry = Date.now() + SESSION_MAX_AGE * 1000;
  const payload = `${companyId}.${expiry}`;
  const signature = crypto
    .createHmac("sha256", companySecret())
    .update(payload)
    .digest("hex");
  return `${payload}.${signature}`;
}

/** Vérifie un cookie de session entreprise et renvoie l'id de l'entreprise (ou null). */
export function verifyCompanyToken(token) {
  if (!token || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  const [companyId, expiry, signature] = parts;
  if (Number(expiry) < Date.now()) return null;
  const expected = crypto
    .createHmac("sha256", companySecret())
    .update(`${companyId}.${expiry}`)
    .digest("hex");
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return null;
  if (!crypto.timingSafeEqual(a, b)) return null;
  const id = Number(companyId);
  return Number.isInteger(id) && id > 0 ? id : null;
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
