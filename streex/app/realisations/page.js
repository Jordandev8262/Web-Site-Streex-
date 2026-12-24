import PageHeader from "@/components/PageHeader";
import WorkGrid from "@/components/WorkGrid";
import { works } from "@/lib/data";
import { pageOpenGraph } from "@/lib/seo";

const description =
  "Études de cas Streex en communication, marketing et intelligence artificielle : contexte, méthode et résultats.";

export const metadata = {
  title: "Réalisations",
  description,
  alternates: { canonical: "/realisations" },
  openGraph: pageOpenGraph({ title: "Réalisations · Streex", description, path: "/realisations" }),
};

export default function WorksPage() {
  return (
    <div>
      <PageHeader
        kicker="Réalisations"
        title="Le travail, montré comme une bibliothèque"
        text="Parcourez les études de cas de démonstration. Chaque carte ouvre le contexte, la méthode et ce que l’équipe reprend ensuite."
      />
      <div className="mx-auto max-w-[1440px] px-4 py-10 lg:px-6">
        <WorkGrid items={works} />
      </div>
    </div>
  );
}
