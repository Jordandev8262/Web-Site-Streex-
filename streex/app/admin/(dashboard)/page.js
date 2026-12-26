import Link from "next/link";
import {
  getCompanies,
  getMessages,
  getSubscribers,
  getTransactions,
  getVisitorStats,
} from "@/lib/admin-data";
import { PageHeader, Panel, StatCard, Notice, formatMoney } from "@/components/admin/ui";

// Données lues à chaque requête : on autorise le blocage à la navigation.
export const instant = false;

export default async function AdminOverviewPage() {
  const [visitors, messages, subscribers, companies, transactions] =
    await Promise.all([
      getVisitorStats(),
      getMessages(),
      getSubscribers(),
      getCompanies(),
      getTransactions(),
    ]);

  const configured = visitors.configured;
  const txs = transactions.data || [];
  const balance = txs.reduce(
    (sum, tx) => sum + (tx.type === "in" ? Number(tx.amount) : -Number(tx.amount)),
    0
  );

  const tiles = [
    {
      href: "/admin/visiteurs",
      label: "Visiteurs aujourd'hui",
      value: visitors.data ? visitors.data.day.visitors : "—",
      hint: visitors.data ? `${visitors.data.day.views} pages vues` : "Données indisponibles",
    },
    {
      href: "/admin/messages",
      label: "Messages reçus",
      value: messages.data ? messages.data.length : "—",
      hint: "Formulaire de contact",
    },
    {
      href: "/admin/newsletter",
      label: "Abonnés newsletter",
      value: subscribers.data ? subscribers.data.length : "—",
      hint: "Inscrits à la lettre",
    },
    {
      href: "/admin/entreprises",
      label: "Entreprises",
      value: companies.data ? companies.data.length : "—",
      hint: "Comptes connectés",
    },
    {
      href: "/admin/financement",
      label: "Solde de trésorerie",
      value: transactions.data ? formatMoney(balance) : "—",
      hint: `${txs.length} opérations enregistrées`,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Tableau de bord"
        title="Vue d'ensemble"
        description="Le pouls du site : visites, demandes, abonnés, comptes et trésorerie."
      />

      {!configured ? (
        <Notice tone="warn">
          Supabase n&apos;est pas encore configuré. Les onglets fonctionnent, mais
          aucune donnée n&apos;est enregistrée. Renseignez les variables
          d&apos;environnement puis exécutez <code>supabase/schema.sql</code>.
        </Notice>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {tiles.map((tile) => (
          <Link key={tile.href} href={tile.href} className="block transition-transform hover:-translate-y-0.5">
            <StatCard label={tile.label} value={tile.value} hint={tile.hint} />
          </Link>
        ))}
      </div>

      <Panel
        title="Raccourcis"
        description="Accédez directement à chaque onglet du tableau de bord."
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { href: "/admin/visiteurs", label: "Visiteurs — jours, semaine, mois" },
            { href: "/admin/messages", label: "Messages du formulaire" },
            { href: "/admin/newsletter", label: "Abonnés newsletter" },
            { href: "/admin/accueil", label: "Modifier la page d'accueil" },
            { href: "/admin/entreprises", label: "Entreprises connectées" },
            { href: "/admin/financement", label: "Financement (entrées / sorties)" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-xl border border-line bg-background/40 px-4 py-3 text-sm font-semibold text-white/80 transition-colors hover:border-streex/40 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </Panel>
    </div>
  );
}
