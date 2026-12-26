import { getCompanies } from "@/lib/admin-data";
import { Notice, PageHeader, StatCard } from "@/components/admin/ui";
import CompanyManager from "./CompanyManager";

// Données lues à chaque requête : on autorise le blocage à la navigation.
export const instant = false;

export default async function CompaniesPage() {
  const result = await getCompanies();
  const items = (result.data || []).map(({ password_hash, ...company }) => ({
    ...company,
    activated: Boolean(password_hash),
  }));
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

      <CompanyManager companies={items} configured={result.configured} />
    </div>
  );
}
