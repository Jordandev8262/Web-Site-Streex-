import ContactForm from "@/components/ContactForm";
import PageHeader from "@/components/PageHeader";

export const metadata = {
  title: "Contact",
  description: "Écrire à Streex pour un projet de communication, marketing ou intelligence artificielle.",
};

export default function ContactPage() {
  return (
    <div>
      <PageHeader
        kicker="Contact"
        title="Dites-nous ce qui doit changer"
        text="Un message suffit pour ouvrir le cadrage. Réponse sous deux jours ouvrés une fois le formulaire branché à votre boîte."
      />
      <section className="mx-auto grid max-w-[1440px] gap-8 px-4 py-12 lg:grid-cols-[0.8fr_1.2fr] lg:px-6">
        <aside className="space-y-6">
          <div>
            <p className="text-sm font-bold">E-mail</p>
            <p className="mt-1 text-muted">bonjour@streex.agency</p>
          </div>
          <div>
            <p className="text-sm font-bold">Studio</p>
            <p className="mt-1 text-muted">Paris, sur rendez-vous. Le reste des séances se fait à distance.</p>
          </div>
          <div>
            <p className="text-sm font-bold">Pour préparer l’échange</p>
            <p className="mt-1 text-sm leading-6 text-muted">
              Le site actuel, un exemple de campagne, et ce que vous ne voulez plus refaire. Inutile d’avoir un brief parfait.
            </p>
          </div>
        </aside>
        <ContactForm />
      </section>
    </div>
  );
}
