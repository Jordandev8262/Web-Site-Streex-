"use client";

import { useSearchParams } from "next/navigation";
import SearchBar from "@/components/SearchBar";
import WorkGrid from "@/components/WorkGrid";
import { searchWorks, services } from "@/lib/data";
import Link from "next/link";

export default function SearchResults() {
  const params = useSearchParams();
  const query = params.get("q") || "";
  const type = params.get("type") || "tout";
  const items = searchWorks(query, type);
  const matchingServices = services.filter((service) => {
    if (type !== "tout" && type !== "realisations" && service.type !== type) return false;
    if (!query) return type !== "tout";
    return `${service.title} ${service.kicker} ${service.text}`.toLowerCase().includes(query.toLowerCase());
  });

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8 lg:px-6">
      <h1 className="text-3xl font-semibold tracking-tight text-white">Recherche</h1>
      <div className="mt-5 max-w-3xl">
        <SearchBar initialQuery={query} initialScope={type} />
      </div>
      <p className="mt-4 text-sm text-muted">
        {items.length} réalisation{items.length > 1 ? "s" : ""}
        {query ? ` pour « ${query} »` : ""}
      </p>
      {matchingServices.length ? (
        <div className="mt-4 flex flex-wrap gap-2">
          {matchingServices.map((service) => (
            <Link key={service.slug} href={`/services/${service.slug}`} className="rounded-full bg-streex/10 px-4 py-2 text-sm font-semibold text-streex transition-colors hover:bg-streex/20">
              Expertise · {service.kicker}
            </Link>
          ))}
        </div>
      ) : null}
      <div className="mt-6">
        <WorkGrid items={items} />
      </div>
    </div>
  );
}
