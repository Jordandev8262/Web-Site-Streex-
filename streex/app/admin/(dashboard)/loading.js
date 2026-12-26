// État de chargement du dashboard : fournit la limite <Suspense> qui permet
// d'exclure les données lues à chaque requête (io()) du rendu statique.
export default function DashboardLoading() {
  return (
    <div className="animate-pulse space-y-6">
      <div className="space-y-3">
        <div className="h-3 w-24 rounded-full bg-white/10" />
        <div className="h-7 w-56 rounded-lg bg-white/10" />
        <div className="h-4 w-80 max-w-full rounded-lg bg-white/5" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {[0, 1, 2].map((key) => (
          <div key={key} className="h-28 rounded-2xl border border-line bg-chip/40" />
        ))}
      </div>
      <div className="h-64 rounded-2xl border border-line bg-chip/30" />
    </div>
  );
}
