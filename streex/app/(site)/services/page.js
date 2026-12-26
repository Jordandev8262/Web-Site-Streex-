import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { services } from "@/lib/data";
import { pageOpenGraph } from "@/lib/seo";

const description =
  "Communication digitale, marketing et intelligence artificielle : les trois expertises menées par une seule équipe Streex.";

export const metadata = {
  title: "Expertises",
  description,
  alternates: { canonical: "/services" },
  openGraph: pageOpenGraph({ title: "Expertises · Streex", description, path: "/services" }),
};

export default function ServicesPage() {
  return (
    <div>
      <PageHeader
        kicker="Expertises"
        title="Trois métiers, une direction"
        text="Streex réunit la communication, le marketing et l’intelligence artificielle pour que l’image, la demande et les outils racontent la même chose."
      />
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-4 py-10 lg:px-6">
        {services.map((service, index) => (
          <article key={service.slug} className="grid overflow-hidden rounded-3xl border border-line lg:grid-cols-2">
            <div className={`relative min-h-64 ${index % 2 ? "lg:order-2" : ""}`}>
              <Image src={service.image} alt="" fill quality={90} sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
            </div>
            <div className="p-6 md:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-streex">{service.kicker}</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight">{service.title}</h2>
              <p className="mt-3 text-sm leading-6 text-muted">{service.text}</p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {service.offers.map((offer) => (
                  <li key={offer.id} className="rounded-2xl bg-chip p-4">
                    <p className="font-semibold">{offer.title}</p>
                    <p className="mt-1 text-sm leading-6 text-muted">{offer.text}</p>
                  </li>
                ))}
              </ul>
              <Link href={`/services/${service.slug}`} className="mt-6 inline-flex h-11 items-center rounded-full bg-[#121212] px-5 text-sm font-bold text-white">
                Voir le détail
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
