import PageHeader from "@/components/PageHeader";

export const metadata = {
  title: "Mentions légales",
  description: "Mentions légales du site Streex.",
  alternates: { canonical: "/mentions-legales" },
  robots: { index: false, follow: true },
};

export default function LegalPage() {
  return (
    <div>
      <PageHeader kicker="Légal" title="Mentions légales" text="Page type pour un site vitrine. Remplacez les informations par celles de votre structure avant publication." />
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-12 text-sm leading-7 text-muted">
        <p><strong className="text-foreground">Éditeur.</strong> Streex, agence de communication digitale, marketing et intelligence artificielle. Adresse et forme juridique à compléter.</p>
        <p><strong className="text-foreground">Contact.</strong> contactstreex@gmail.com</p>
        <p><strong className="text-foreground">Hébergement.</strong> À renseigner selon l’hébergeur choisi au moment de la mise en ligne.</p>
        <p><strong className="text-foreground">Contenus.</strong> Les études de cas, portraits et citations de ce site sont des exemples de démonstration. Les photographies proviennent d’Unsplash.</p>
        <p><strong className="text-foreground">Données.</strong> Le formulaire de contact de cette version ne transmet rien à un serveur. Branchez-le à un outil conforme avant de collecter de vraies demandes.</p>
      </div>
    </div>
  );
}
