import PageHeader from "@/components/PageHeader";
import WorkGrid from "@/components/WorkGrid";
import { works } from "@/lib/data";

export const metadata = {
  title: "Réalisations",
  description: "Études de cas Streex en communication, marketing et intelligence artificielle.",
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
