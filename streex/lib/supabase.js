import { createClient } from "@supabase/supabase-js";

const supabaseUrl =
  process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

// Clé utilisée côté serveur : la clé service_role si elle est fournie, sinon
// la clé publique (publishable/anon). Dans ce second cas, l'accès repose sur
// des politiques RLS autorisant le rôle anon (voir supabase/schema.sql).
const serverKey = serviceRoleKey || anonKey;

export const isSupabaseConfigured = Boolean(supabaseUrl && serverKey);

let adminClient = null;

/**
 * Client Supabase réservé au serveur (clé service_role ou clé publique).
 * Retourne null si Supabase n'est pas configuré, afin que l'application
 * continue de fonctionner en mode démo (données de secours dans lib/data.js).
 */
export function getSupabaseAdmin() {
  if (!isSupabaseConfigured) return null;
  if (adminClient) return adminClient;
  adminClient = createClient(supabaseUrl, serverKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return adminClient;
}
