import { Suspense } from "react";
import { getMessages } from "@/lib/admin-data";
import {
  Empty,
  Notice,
  PageHeader,
  Panel,
  ContentSkeleton,
  formatDate,
} from "@/components/admin/ui";

// L'en-tête s'affiche immédiatement ; la liste streame derrière <Suspense>.
export default function MessagesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Boîte de réception"
        title="Messages"
        description="Demandes envoyées depuis le formulaire de contact du site."
      />

      <Suspense fallback={<ContentSkeleton />}>
        <MessagesList />
      </Suspense>
    </div>
  );
}

async function MessagesList() {
  const result = await getMessages();
  const items = result.data || [];

  return (
    <>
      {!result.configured ? (
        <Notice tone="warn">
          Supabase n&apos;est pas encore configuré. Les messages envoyés depuis le
          formulaire s&apos;afficheront ici une fois la base connectée.
        </Notice>
      ) : null}

      {result.error ? <Notice tone="error">Erreur de lecture : {result.error}</Notice> : null}

      <Panel
        title={`${items.length} message${items.length > 1 ? "s" : ""}`}
        description="Du plus récent au plus ancien."
      >
        {items.length === 0 ? (
          <Empty>Aucun message pour le moment.</Empty>
        ) : (
          <ul className="space-y-4">
            {items.map((message) => (
              <li
                key={message.id}
                className="rounded-2xl border border-line bg-background/40 p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-bold text-white">{message.name || "Sans nom"}</p>
                    <p className="text-sm text-muted">
                      {message.email || "—"}
                      {message.company ? ` · ${message.company}` : ""}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className="rounded-full bg-streex/15 px-3 py-1 text-xs font-bold text-streex">
                      {message.status || "nouveau"}
                    </span>
                    <span className="text-xs text-muted">{formatDate(message.created_at)}</span>
                  </div>
                </div>
                {message.need ? (
                  <p className="mt-3 text-xs font-bold uppercase tracking-[0.14em] text-muted">
                    Besoin : {message.need}
                  </p>
                ) : null}
                <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-white/80">
                  {message.message}
                </p>
                <a
                  href={`mailto:${message.email}`}
                  className="mt-4 inline-flex h-9 items-center rounded-full border border-line px-4 text-xs font-bold text-white transition-colors hover:border-streex hover:text-streex"
                >
                  Répondre par e-mail
                </a>
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </>
  );
}
