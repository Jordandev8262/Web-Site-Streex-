import { cacheTag } from "next/cache";
import { getSupabaseAdmin } from "./supabase";
import { services as defaultServices } from "./data";

// Étiquette de cache partagée : invalidée après une modification depuis /admin.
export const HOME_SERVICES_TAG = "home-services";

// Valeurs de secours : le contenu actuel du site si Supabase est vide/absent.
function fallback() {
  return defaultServices.slice(0, 3).map((service) => ({
    id: `new-${service.slug}`,
    kicker: service.kicker,
    title: service.title,
    text: service.text,
    image: service.image,
    href: `/services/${service.slug}`,
  }));
}

/**
 * Récupère les 3 cartes de la section « Un seul endroit pour faire avancer
 * la marque ». Utilisé par la page d'accueil (public) et le tableau de bord.
 * Mis en cache (cacheComponents) : invalidé via updateTag après édition.
 */
export async function getHomeServices() {
  "use cache";
  cacheTag(HOME_SERVICES_TAG);

  const supabase = getSupabaseAdmin();
  if (!supabase) return fallback();

  const { data, error } = await supabase
    .from("home_services")
    .select("*")
    .order("position", { ascending: true });

  if (error || !data || data.length === 0) return fallback();

  return data.slice(0, 3).map((row) => ({
    id: String(row.id),
    kicker: row.kicker || "",
    title: row.title || "",
    text: row.text || "",
    image: row.image || "",
    href: row.href || "#",
  }));
}
