import { io } from "next/cache";
import { getSupabaseAdmin } from "./supabase";

/**
 * Exécute une requête Supabase en renvoyant toujours une forme uniforme :
 *   { configured, data, error }
 * - configured=false : Supabase n'est pas configuré (mode démo).
 * - error!=null      : la requête a échoué (table manquante, droits, …).
 */
async function query(run) {
  const supabase = getSupabaseAdmin();
  if (!supabase) return { configured: false, data: null, error: null };
  try {
    const { data, error } = await run(supabase);
    if (error) return { configured: true, data: null, error: error.message };
    return { configured: true, data, error: null };
  } catch (error) {
    return { configured: true, data: null, error: error.message };
  }
}

function startOfToday() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

/** Statistiques de visites : totaux jour/semaine/mois + séries temporelles. */
export async function getVisitorStats() {
  await io();

  const since = new Date();
  since.setDate(since.getDate() - 200);

  const result = await query((supabase) =>
    supabase
      .from("page_views")
      .select("created_at, path, device, session_id")
      .gte("created_at", since.toISOString())
      .order("created_at", { ascending: false })
      .limit(20000)
  );

  if (!result.configured) return { configured: false, data: null, error: null };
  if (result.error) return { configured: true, data: null, error: result.error };

  const rows = (result.data || []).map((row) => ({
    ...row,
    date: new Date(row.created_at),
  }));

  const today = startOfToday();
  const weekStart = new Date(today);
  weekStart.setDate(weekStart.getDate() - 6);
  const monthStart = new Date(today);
  monthStart.setDate(monthStart.getDate() - 29);

  function summarize(from) {
    const subset = rows.filter((row) => row.date >= from);
    const visitors = new Set(subset.map((row) => row.session_id).filter(Boolean));
    return { views: subset.length, visitors: visitors.size };
  }

  // Série quotidienne (14 derniers jours)
  const daily = [];
  for (let i = 13; i >= 0; i -= 1) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    daily.push({ key: d.toISOString().slice(0, 10), label: d.toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit" }), views: 0, visitors: new Set() });
  }
  const dailyMap = new Map(daily.map((d) => [d.key, d]));

  // Série hebdomadaire (8 dernières semaines)
  const weekly = [];
  for (let i = 7; i >= 0; i -= 1) {
    const d = new Date(today);
    d.setDate(d.getDate() - i * 7);
    weekly.push({ start: new Date(d.getTime() - 6 * 86400000), end: d, label: d.toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit" }), views: 0, visitors: new Set() });
  }

  // Série mensuelle (6 derniers mois)
  const monthly = [];
  for (let i = 5; i >= 0; i -= 1) {
    const d = new Date(today.getFullYear(), today.getMonth() - i, 1);
    monthly.push({ start: d, label: d.toLocaleDateString("fr-FR", { month: "short" }), views: 0, visitors: new Set(), next: new Date(d.getFullYear(), d.getMonth() + 1, 1) });
  }

  for (const row of rows) {
    const key = row.date.toISOString().slice(0, 10);
    const bucket = dailyMap.get(key);
    if (bucket) {
      bucket.views += 1;
      if (row.session_id) bucket.visitors.add(row.session_id);
    }
    for (const w of weekly) {
      if (row.date >= w.start && row.date <= new Date(w.end.getTime() + 86400000)) {
        w.views += 1;
        if (row.session_id) w.visitors.add(row.session_id);
        break;
      }
    }
    for (const m of monthly) {
      if (row.date >= m.start && row.date < m.next) {
        m.views += 1;
        if (row.session_id) m.visitors.add(row.session_id);
        break;
      }
    }
  }

  // Pages les plus vues sur 30 jours
  const last30 = rows.filter((row) => row.date >= monthStart);
  const pageMap = new Map();
  for (const row of last30) pageMap.set(row.path, (pageMap.get(row.path) || 0) + 1);
  const topPages = [...pageMap.entries()]
    .map(([path, views]) => ({ path, views }))
    .sort((a, b) => b.views - a.views)
    .slice(0, 6);

  const devices = { mobile: 0, desktop: 0 };
  for (const row of last30) {
    if (row.device === "mobile") devices.mobile += 1;
    else devices.desktop += 1;
  }

  return {
    configured: true,
    error: null,
    data: {
      day: summarize(today),
      week: summarize(weekStart),
      month: summarize(monthStart),
      daily: daily.map((d) => ({ label: d.label, views: d.views, visitors: d.visitors.size })),
      weekly: weekly.map((w) => ({ label: w.label, views: w.views, visitors: w.visitors.size })),
      monthly: monthly.map((m) => ({ label: m.label, views: m.views, visitors: m.visitors.size })),
      topPages,
      devices,
      total: rows.length,
    },
  };
}

export async function getMessages() {
  await io();
  return query((supabase) =>
    supabase.from("messages").select("*").order("created_at", { ascending: false }).limit(300)
  );
}

export async function getSubscribers() {
  await io();
  return query((supabase) =>
    supabase.from("subscribers").select("*").order("created_at", { ascending: false }).limit(500)
  );
}

export async function getCompanies() {
  await io();
  return query((supabase) =>
    supabase.from("companies").select("*").order("created_at", { ascending: false }).limit(300)
  );
}

/** Récupère une entreprise par identifiant, pour l'espace client. */
export async function getCompanyById(id) {
  const value = Number(id);
  if (!Number.isInteger(value) || value <= 0) {
    return { configured: true, data: null, error: null };
  }
  return query((supabase) =>
    supabase.from("companies").select("*").eq("id", value).limit(1).maybeSingle()
  );
}

export async function getTransactions() {
  await io();
  return query((supabase) =>
    supabase
      .from("transactions")
      .select("*")
      .order("occurred_on", { ascending: false })
      .order("created_at", { ascending: false })
      .limit(500)
  );
}
