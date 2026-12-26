import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import WorkGrid from "@/components/WorkGrid";
import { getService, services, works } from "@/lib/data";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: "Expertise" };
  const path = `/services/${service.slug}`;
  return {
    title: service.kicker,
    description: service.text,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      title: `${service.kicker} · Streex`,
      description: service.text,
      url: path,
      images: [
        {
          url: service.image,
          width: 1600,
          height: 900,
          alt: service.kicker,
        },
      ],
    },
  };
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const related = works.filter((item) => item.type === service.type).slice(0, 4);

  return (
    <div>
      <section className="relative min-h-[360px] overflow-hidden bg-[#101418]">
        <Image src={service.image} alt="" fill priority quality={90} className="object-cover opacity-50" sizes="100vw" />
        <div className="relative mx-auto flex min-h-[360px] max-w-[1440px] flex-col justify-end px-4 py-12 lg:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#b7f0d8]">{service.kicker}</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-white md:text-5xl">{service.title}</h1>
          <p className="mt-4 max-w-2xl text-white/80">{service.text}</p>
        </div>
      </section>
      <section className="mx-auto max-w-[1440px] px-4 py-12 lg:px-6">
        <div className="grid gap-4 md:grid-cols-2">
          {service.offers.map((offer) => (
            <article key={offer.id} id={offer.id} className="scroll-mt-24 rounded-3xl border border-line p-6">
              <h2 className="text-xl font-semibold">{offer.title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted">{offer.text}</p>
            </article>
          ))}
        </div>
        <div className="mt-12 flex items-end justify-between gap-4">
          <h2 className="text-2xl font-semibold">Réalisations liées</h2>
          <Link href="/contact" className="text-sm font-bold text-streex">
            Lancer ce sujet
          </Link>
        </div>
        <div className="mt-5">
          <WorkGrid items={related} />
        </div>
      </section>
    </div>
  );
}
