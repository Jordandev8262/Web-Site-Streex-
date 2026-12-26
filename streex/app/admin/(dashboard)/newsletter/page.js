import { Suspense } from "react";
import { getSubscribers } from "@/lib/admin-data";
import {
  Empty,
  Notice,
  PageHeader,
  Panel,
  StatCard,
  ContentSkeleton,
  formatDate,
} from "@/components/admin/ui";

// L'en-tête s'affiche immédiatement ; les abonnés streament derrière <Suspense>.
export default function NewsletterPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Audience"
        title="Newsletter"
        description="Personnes inscrites pour recevoir la lettre Streex."
      />

      <Suspense fallback={<ContentSkeleton />}>
        <SubscribersList />
      </Suspense>
    </div>
  );
}

async function SubscribersList() {
  const result = await getSubscribers();
  const items = result.data || [];
  const active = items.filter((item) => (item.status || "actif") === "actif").length;

  return (
    <>
      {!result.configured ? (
        <Notice tone="warn">
          Supabase n&apos;est pas encore configuré. Les inscriptions s&apos;afficheront
          ici une fois la base connectée.
        </Notice>
      ) : null}

      {result.error ? <Notice tone="error">Erreur de lecture : {result.error}</Notice> : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <StatCard label="Abonnés" value={items.length} hint="Total des inscriptions" />
        <StatCard label="Actifs" value={active} hint="Statut « actif »" />
      </div>

      <Panel title="Liste des abonnés" description="Du plus récent au plus ancien.">
        {items.length === 0 ? (
          <Empty>Aucun abonné pour le moment.</Empty>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[480px] text-left text-sm">
              <thead>
                <tr className="border-b border-line text-xs uppercase tracking-[0.14em] text-muted">
                  <th className="pb-3 pr-4 font-bold">E-mail</th>
                  <th className="pb-3 pr-4 font-bold">Statut</th>
                  <th className="pb-3 font-bold">Inscription</th>
                </tr>
              </thead>
              <tbody>
                {items.map((subscriber) => (
                  <tr key={subscriber.id} className="border-b border-line/60 last:border-0">
                    <td className="py-3 pr-4 font-medium text-white">{subscriber.email}</td>
                    <td className="py-3 pr-4">
                      <span className="rounded-full bg-white/5 px-3 py-1 text-xs font-bold text-white/80">
                        {subscriber.status || "actif"}
                      </span>
                    </td>
                    <td className="py-3 text-muted">{formatDate(subscriber.created_at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Panel>
    </>
  );
}
