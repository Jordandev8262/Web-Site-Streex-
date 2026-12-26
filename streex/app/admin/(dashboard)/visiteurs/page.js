import { getVisitorStats } from "@/lib/admin-data";
import { Empty, Notice, PageHeader, Panel, StatCard } from "@/components/admin/ui";
import VisitorChart from "@/components/admin/VisitorChart";

// Données lues à chaque requête : on autorise le blocage à la navigation.
export const instant = false;

export default async function VisitorsPage() {
  const result = await getVisitorStats();

  if (!result.configured) {
    return (
      <div className="space-y-6">
        <PageHeader
          eyebrow="Audience"
          title="Visiteurs"
          description="Fréquentation du site par jour, par semaine et par mois."
        />
        <Notice tone="warn">
          Supabase n&apos;est pas encore configuré. Les statistiques
          s&apos;afficheront dès que la base sera connectée et que des visites
          auront été enregistrées.
        </Notice>
      </div>
    );
  }

  if (result.error) {
    return (
      <div className="space-y-6">
        <PageHeader eyebrow="Audience" title="Visiteurs" />
        <Notice tone="error">Erreur de lecture : {result.error}</Notice>
      </div>
    );
  }

  const { day, week, month, daily, weekly, monthly, topPages, devices, total } =
    result.data;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Audience"
        title="Visiteurs"
        description="Fréquentation du site par jour, par semaine et par mois."
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Aujourd'hui" value={day.visitors} hint={`${day.views} pages vues`} />
        <StatCard label="7 derniers jours" value={week.visitors} hint={`${week.views} pages vues`} />
        <StatCard label="30 derniers jours" value={month.visitors} hint={`${month.views} pages vues`} />
      </div>

      <Panel
        title="Évolution des visites"
        description="Basculez entre la vue par jours, par semaine et par mois."
      >
        <VisitorChart daily={daily} weekly={weekly} monthly={monthly} />
      </Panel>

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Pages les plus vues" description="Sur les 30 derniers jours.">
          {topPages.length === 0 ? (
            <Empty>Aucune page vue pour le moment.</Empty>
          ) : (
            <ul className="space-y-3">
              {topPages.map((page) => (
                <li key={page.path} className="flex items-center justify-between gap-4">
                  <span className="truncate text-sm font-medium text-white/80">{page.path}</span>
                  <span className="shrink-0 rounded-full bg-white/5 px-3 py-1 text-xs font-bold text-white">
                    {page.views}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Panel>

        <Panel title="Appareils" description="Répartition sur les 30 derniers jours.">
          {devices.mobile + devices.desktop === 0 ? (
            <Empty>Aucune donnée d&apos;appareil.</Empty>
          ) : (
            <div className="space-y-4">
              <DeviceBar label="Mobile" value={devices.mobile} total={devices.mobile + devices.desktop} />
              <DeviceBar label="Ordinateur" value={devices.desktop} total={devices.mobile + devices.desktop} />
              <p className="pt-2 text-xs text-muted">
                {total} pages vues enregistrées sur la période analysée.
              </p>
            </div>
          )}
        </Panel>
      </div>
    </div>
  );
}

function DeviceBar({ label, value, total }) {
  const percent = total ? Math.round((value / total) * 100) : 0;
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between text-sm">
        <span className="font-semibold text-white/80">{label}</span>
        <span className="text-muted">
          {value} · {percent}%
        </span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
        <div className="h-full rounded-full bg-streex" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}
