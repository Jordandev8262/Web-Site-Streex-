import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { plans } from "@/lib/data";
import { pageOpenGraph } from "@/lib/seo";

const description =
  "Trois façons de travailler avec Streex : lancement, croissance, système. Un périmètre clair avant le premier fichier.";

export const metadata = {
  title: "Tarifs",
  description,
  alternates: { canonical: "/tarifs" },
  openGraph: pageOpenGraph({ title: "Tarifs · Streex", description, path: "/tarifs" }),
};

export default function PricingPage() {
  return (
    <div>
      <PageHeader
        kicker="Tarifs"
        title="Un périmètre clair avant le premier fichier"
        text="Les montants se fixent après le cadrage, selon le volume de production, les médias et les systèmes à brancher. Voici les trois formes de collaboration."
      />
      <section className="mx-auto grid max-w-[1440px] gap-4 px-4 py-12 lg:grid-cols-3 lg:px-6">
        {plans.map((plan) => (
          <article key={plan.name} className={`flex flex-col rounded-3xl border p-6 ${plan.featured ? "border-streex bg-streex/10" : "border-line bg-chip"}`}>
            {plan.featured ? <p className="text-xs font-bold uppercase tracking-[0.14em] text-streex">Le plus demandé</p> : <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted">Offre</p>}
            <h2 className="mt-2 text-2xl font-semibold text-white">{plan.name}</h2>
            <p className="mt-4 text-3xl font-semibold text-white">{plan.price}</p>
            <p className="mt-1 text-sm text-muted">{plan.note}</p>
            <ul className="mt-6 flex-1 space-y-3 text-sm text-white/80">
              {plan.points.map((point) => (
                <li key={point} className="flex gap-2">
                  <span className="text-streex">✓</span>
                  {point}
                </li>
              ))}
            </ul>
            <Link href="/contact" className="mt-8 flex h-11 items-center justify-center rounded-full bg-white text-sm font-bold text-background">
              {plan.cta}
            </Link>
          </article>
        ))}
      </section>
    </div>
  );
}
