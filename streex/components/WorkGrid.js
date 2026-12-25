import Image from "next/image";
import Link from "next/link";

export default function WorkGrid({ items }) {
  if (!items.length) {
    return (
      <div className="rounded-3xl border border-dashed border-line bg-chip px-6 py-16 text-center">
        <p className="text-lg font-semibold">Aucun résultat pour cette recherche.</p>
        <p className="mt-2 text-sm text-muted">Essayez un autre mot, ou parcourez toutes les réalisations.</p>
        <Link href="/realisations" className="mt-5 inline-flex h-10 items-center rounded-full bg-streex px-4 text-sm font-bold text-white">
          Voir les réalisations
        </Link>
      </div>
    );
  }

  return (
    <div className="grid min-w-0 grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:gap-4 lg:grid-cols-4">
      {items.map((item, index) => (
        <Link
          key={item.slug}
          href={`/realisations/${item.slug}`}
          className={`group relative min-w-0 overflow-hidden rounded-2xl bg-chip ${
            index % 7 === 0
              ? "min-h-[260px] min-[420px]:row-span-2 min-[420px]:min-h-[320px] lg:min-h-[460px]"
              : "min-h-[220px] lg:min-h-[230px]"
          }`}
        >
          <Image
            src={item.image}
            alt={item.title}
            fill
            quality={90}
            sizes="(max-width: 419px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition duration-500 group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent opacity-80" />
          <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/80">{item.category}</p>
            <h3 className="mt-1 text-sm font-semibold leading-snug text-white sm:text-base">{item.title}</h3>
            <p className="mt-1 line-clamp-2 text-xs text-white/75 opacity-0 transition group-hover:opacity-100">
              {item.client}
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
}
