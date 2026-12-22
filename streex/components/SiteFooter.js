import Link from "next/link";

const columns = [
  {
    title: "Agence",
    links: [
      { label: "À propos", href: "/agence" },
      { label: "Réalisations", href: "/realisations" },
      { label: "Tarifs", href: "/tarifs" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Expertises",
    links: [
      { label: "Communication", href: "/services/communication" },
      { label: "Marketing", href: "/services/marketing" },
      { label: "Intelligence artificielle", href: "/services/intelligence-artificielle" },
      { label: "Toutes les expertises", href: "/services" },
    ],
  },
  {
    title: "Explorer",
    links: [
      { label: "Recherche", href: "/recherche" },
      { label: "Identité visuelle", href: "/recherche?q=identit%C3%A9" },
      { label: "Campagnes", href: "/recherche?q=campagne" },
      { label: "Agents IA", href: "/recherche?q=agent&type=ia" },
    ],
  },
  {
    title: "Légal",
    links: [
      { label: "Mentions légales", href: "/mentions-legales" },
      { label: "Connexion", href: "/connexion" },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-[#0f1419] text-white">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-4 py-14 md:grid-cols-2 lg:grid-cols-6 lg:px-6">
        <div className="lg:col-span-2">
          <Link href="/" className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-streex text-sm font-bold">S</span>
            <span className="text-xl font-extrabold tracking-tight">streex</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-6 text-white/70">
            Agence de communication digitale, marketing et intelligence artificielle. Une équipe pour la marque, la demande et les systèmes.
          </p>
        </div>
        {columns.map((column) => (
          <div key={column.title}>
            <p className="text-sm font-bold">{column.title}</p>
            <ul className="mt-3 space-y-2">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/70 hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-2 px-4 py-5 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between lg:px-6">
          <p>© 2026 Streex. Tous droits réservés.</p>
          <p>Paris · présentiel et à distance</p>
        </div>
      </div>
    </footer>
  );
}
