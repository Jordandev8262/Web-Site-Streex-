import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getWork, works } from "@/lib/data";

export function generateStaticParams() {
  return works.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const work = getWork(slug);
  if (!work) return { title: "Réalisation" };
  const path = `/realisations/${work.slug}`;
  return {
    title: work.title,
    description: work.excerpt,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      title: `${work.title} · Streex`,
      description: work.excerpt,
      url: path,
      images: [
        {
          url: work.image,
          width: 1200,
          height: 630,
          alt: work.title,
        },
      ],
    },
  };
}

export default async function WorkPage({ params }) {
  const { slug } = await params;
  const work = getWork(slug);
  if (!work) notFound();
  const others = works.filter((item) => item.slug !== work.slug).slice(0, 3);

  return (
    <article>
      <div className="relative h-[46vh] min-h-[320px] bg-[#101418]">
        <Image src={work.image} alt="" fill priority quality={90} className="object-cover opacity-80" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-black/10" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1440px] px-4 pb-8 lg:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#b7f0d8]">{work.category}</p>
          <h1 className="mt-2 max-w-3xl break-words text-3xl font-semibold tracking-tight text-white sm:text-4xl">{work.title}</h1>
          <p className="mt-2 text-white/80">{work.client}</p>
        </div>
      </div>
      <div className="mx-auto grid max-w-[1440px] gap-10 px-4 py-12 lg:grid-cols-[1.3fr_0.7fr] lg:px-6">
        <div className="space-y-8">
          <p className="text-lg leading-8">{work.excerpt}</p>
          <section>
            <h2 className="text-xl font-semibold">Le point de départ</h2>
            <p className="mt-2 text-sm leading-7 text-muted">{work.challenge}</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold">La méthode</h2>
            <p className="mt-2 text-sm leading-7 text-muted">{work.approach}</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold">Ce qui reste</h2>
            <p className="mt-2 text-sm leading-7 text-muted">{work.result}</p>
          </section>
        </div>
        <aside className="h-fit rounded-3xl bg-[#f6f7f9] p-6">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-streex">Repères</p>
          <ul className="mt-4 space-y-4">
            {work.metrics.map((metric) => (
              <li key={metric.label}>
                <p className="text-2xl font-semibold">{metric.value}</p>
                <p className="text-sm text-muted">{metric.label}</p>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-2">
            {work.tags.map((tag) => (
              <Link key={tag} href={`/recherche?q=${encodeURIComponent(tag)}`} className="rounded-full bg-white px-3 py-1 text-xs font-semibold">
                {tag}
              </Link>
            ))}
          </div>
          <Link href="/contact" className="mt-6 flex h-11 items-center justify-center rounded-full bg-streex text-sm font-bold text-white">
            Un projet proche du vôtre
          </Link>
        </aside>
      </div>
      <div className="mx-auto max-w-[1440px] px-4 pb-16 lg:px-6">
        <h2 className="text-2xl font-semibold">Autres études</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {others.map((item) => (
            <Link key={item.slug} href={`/realisations/${item.slug}`} className="overflow-hidden rounded-2xl border border-line">
              <div className="relative h-40">
                <Image src={item.image} alt="" fill quality={90} sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
              </div>
              <p className="p-4 text-sm font-semibold">{item.title}</p>
            </Link>
          ))}
        </div>
      </div>
    </article>
  );
}
