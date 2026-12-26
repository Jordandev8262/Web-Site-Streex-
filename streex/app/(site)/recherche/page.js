import { Suspense } from "react";
import SearchResults from "@/components/SearchResults";

export const metadata = {
  title: "Recherche",
  description: "Rechercher un sujet, une expertise ou une réalisation Streex.",
  alternates: { canonical: "/recherche" },
  robots: { index: false, follow: true },
};

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="px-4 py-16 text-center text-sm text-muted">Recherche en cours…</div>}>
      <SearchResults />
    </Suspense>
  );
}
