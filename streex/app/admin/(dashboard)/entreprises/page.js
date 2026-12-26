import { getCompanies } from "@/lib/admin-data";
import { Empty, Notice, PageHeader, Panel, StatCard, formatDate } from "@/components/admin/ui";

// Données lues à chaque requête : on autorise le blocage à la navigation.
export const instant = false;

export default async function CompaniesPage() {
  const result = await getCompanies();
  const items = result.data || [];
  const active = items.filter((item) => (item.status || "actif") === "actif").length;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Clients"
        title="Entreprises connectées"
        description="Comptes d'entreprises reliés à leur espace Streex."
      />

      {!result.configured ? (
        <Notice tone="warn">
          Supabase n&apos;est pas encore configuré. Les entreprises connectées
          s&apos;afficheront ici une fois la base connectée.
        </Notice>
      ) : null}

      {result.error ? <Notice tone="error">Erreur de lecture : {result.error}</Notice> : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <StatCard label="Entreprises" value={items.length} hint="Total des comptes" />
        <StatCard label="Actives" value={active} hint="Statut « actif »" />
      </div>

      <Panel title="Comptes" description="Du plus récent au plus ancien.">
        {items.length === 0 ? (
          <Empty>Aucune entreprise connectée pour le moment.</Empty>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2">
            {items.map((company) => (
              <li key={company.id} className="rounded-2xl border border-line bg-background/40 p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-bold text-white">{company.name}</p>
                    <p className="text-sm text-muted">{company.industry || "Secteur non renseigné"}</p>
                  </div>
                  <span className="rounded-full bg-streex/15 px-3 py-1 text-xs font-bold text-streex">
                    {company.status || "actif"}
                  </span>
                </div>

                <dl className="mt-4 space-y-1.5 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted">Contact</dt>
                    <dd className="font-medium text-white/90">{company.contact_name || "—"}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted">E-mail</dt>
                    <dd className="truncate font-medium text-white/90">{company.email || "—"}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted">Formule</dt>
                    <dd className="font-medium text-white/90">{company.plan || "—"}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted">Ajoutée le</dt>
                    <dd className="font-medium text-white/90">{formatDate(company.created_at)}</dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </div>
  );
}
