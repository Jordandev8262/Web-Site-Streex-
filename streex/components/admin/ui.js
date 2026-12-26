// Petits blocs d'interface réutilisés par les pages du tableau de bord.

export function PageHeader({ eyebrow, title, description, action }) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow ? (
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-streex">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{description}</p>
        ) : null}
      </div>
      {action}
    </div>
  );
}

export function StatCard({ label, value, hint }) {
  return (
    <div className="rounded-2xl border border-line bg-chip/60 p-5">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">{label}</p>
      <p className="mt-3 text-3xl font-black tracking-tight text-white">{value}</p>
      {hint ? <p className="mt-1 text-sm font-medium text-muted">{hint}</p> : null}
    </div>
  );
}

export function Panel({ title, description, children, className = "" }) {
  return (
    <section className={`rounded-2xl border border-line bg-chip/40 p-5 sm:p-6 ${className}`}>
      {title ? (
        <div className="mb-4">
          <h2 className="text-lg font-bold text-white">{title}</h2>
          {description ? <p className="mt-1 text-sm text-muted">{description}</p> : null}
        </div>
      ) : null}
      {children}
    </section>
  );
}

export function Notice({ tone = "info", children }) {
  const tones = {
    info: "border-line bg-white/5 text-muted",
    warn: "border-streex/30 bg-streex/10 text-white/90",
    error: "border-streex/40 bg-streex/15 text-white",
  };
  return (
    <div className={`rounded-2xl border px-4 py-3 text-sm leading-6 ${tones[tone] || tones.info}`}>
      {children}
    </div>
  );
}

export function Empty({ children }) {
  return (
    <div className="rounded-2xl border border-dashed border-line px-6 py-10 text-center text-sm text-muted">
      {children}
    </div>
  );
}

// Squelette affiché pendant le chargement des données d'une page (via <Suspense>).
// L'en-tête de page restant statique, il n'est pas inclus ici.
export function ContentSkeleton() {
  return (
    <div className="animate-pulse space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {[0, 1, 2].map((key) => (
          <div key={key} className="h-28 rounded-2xl border border-line bg-chip/40" />
        ))}
      </div>
      <div className="h-64 rounded-2xl border border-line bg-chip/30" />
    </div>
  );
}

export function formatDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatDay(value) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

export function formatMoney(amount, currency = "USD") {
  const value = Number(amount) || 0;
  try {
    return new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: currency || "USD",
      maximumFractionDigits: 2,
    }).format(value);
  } catch {
    return `${value.toLocaleString("fr-FR")} ${currency || ""}`.trim();
  }
}
