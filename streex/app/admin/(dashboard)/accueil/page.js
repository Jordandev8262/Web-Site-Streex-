import { getHomeServices } from "@/lib/home-content";
import { isSupabaseConfigured } from "@/lib/supabase";
import { PageHeader, Panel } from "@/components/admin/ui";
import HomeServicesForm from "./HomeServicesForm";

export default async function HomeContentPage() {
  const cards = await getHomeServices();

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Page d'accueil"
        title="« Un seul endroit pour faire avancer la marque »"
        description="Modifiez les trois cartes de cette section : image, sur-titre, titre, description et lien."
      />

      <Panel>
        <HomeServicesForm initialCards={cards} configured={isSupabaseConfigured} />
      </Panel>
    </div>
  );
}
