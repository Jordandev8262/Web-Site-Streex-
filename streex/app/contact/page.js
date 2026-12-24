import ContactForm from "@/components/ContactForm";
import PageHeader from "@/components/PageHeader";
import { pageOpenGraph } from "@/lib/seo";

const description =
  "Écrire à Streex pour un projet de communication, marketing ou intelligence artificielle. Réponse sous deux jours ouvrés.";

export const metadata = {
  title: "Contact",
  description,
  alternates: { canonical: "/contact" },
  openGraph: pageOpenGraph({ title: "Contact · Streex", description, path: "/contact" }),
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <PageHeader
        kicker="Contact"
        title="Dites-nous ce qui doit changer"
        text="Un message suffit pour ouvrir le cadrage. Réponse sous deux jours ouvrés."
      />
      
      <section className="mx-auto max-w-[1440px] px-4 py-16 lg:px-12">
        <div className="grid min-w-0 gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          {/* Infos de contact */}
          <aside className="space-y-12">
            <div className="space-y-8">
              <div className="group flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-line bg-chip transition-colors group-hover:border-streex/50">
                  <svg className="h-6 w-6 text-streex" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold uppercase tracking-wider text-muted">E-mail</p>
                  <p className="mt-1 break-words text-lg font-medium text-white transition-colors hover:text-streex sm:text-xl">bonjour@streex.agency</p>
                </div>
              </div>

              <div className="group flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-line bg-chip transition-colors group-hover:border-streex/50">
                  <svg className="h-6 w-6 text-streex" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold uppercase tracking-wider text-muted">Studio</p>
                  <p className="mt-1 text-lg leading-relaxed text-white">
                    Paris, sur rendez-vous.<br/>
                    <span className="text-muted">Séances hybrides (présentiel / distance).</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-line bg-chip/50 p-8 backdrop-blur-sm">
              <h3 className="text-lg font-bold text-white">Pour préparer l’échange</h3>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                Le site actuel, un exemple de campagne, et ce que vous ne voulez plus refaire. 
                <br /><br />
                <span className="font-semibold text-white">Inutile d’avoir un brief parfait.</span> On le construit ensemble lors du premier audit.
              </p>
            </div>

            <div className="flex items-center gap-6">
              <a href="#" className="text-muted transition-colors hover:text-white">LinkedIn</a>
              <a href="#" className="text-muted transition-colors hover:text-white">Instagram</a>
              <a href="#" className="text-muted transition-colors hover:text-white">Behance</a>
            </div>
          </aside>

          {/* Formulaire */}
          <div className="relative">
            <div className="absolute -inset-1 rounded-[2rem] bg-gradient-to-br from-streex/20 to-transparent blur-2xl opacity-20"></div>
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
