import { Suspense } from "react";
import { getHomeServices } from "@/lib/home-content";
import { isSupabaseConfigured } from "@/lib/supabase";
import { PageHeader, Panel, ContentSkeleton } from "@/components/admin/ui";
import HomeServicesForm from "./HomeServicesForm";

// L'en-tête s'affiche immédiatement ; le formulaire streame derrière <Suspense>.
export default function HomeContentPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Page d'accueil"
        title="« Un seul endroit pour faire avancer la marque »"
        description="Modifiez les trois cartes de cette section : image, sur-titre, titre, description et lien."
      />

      <Suspense fallback={<ContentSkeleton />}>
        <HomeServicesContent />
      </Suspense>
    </div>
  );
}

async function HomeServicesContent() {
  const cards = await getHomeServices();

  return (
    <Panel>
      <HomeServicesForm initialCards={cards} configured={isSupabaseConfigured} />
    </Panel>
  );
}
