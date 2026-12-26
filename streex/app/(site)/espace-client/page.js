import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { COMPANY_COOKIE, verifyCompanyToken } from "@/lib/auth";
import { getCompanyById } from "@/lib/admin-data";
import { companyLogoutAction } from "../connexion/actions";

export const metadata = {
  title: "Espace client",
  robots: { index: false, follow: false },
};

// Données lues à chaque requête (session + fiche entreprise).
export const instant = false;

function formatDay(value) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

function InfoRow({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-line/60 py-3 last:border-b-0">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="text-right text-sm font-semibold text-white">{value || "—"}</dd>
    </div>
  );
}

export default async function ClientSpacePage() {
  const cookieStore = await cookies();
  const companyId = verifyCompanyToken(cookieStore.get(COMPANY_COOKIE)?.value);
  if (!companyId) redirect("/connexion");

  const result = await getCompanyById(companyId);
  const company = result.data;
  if (!company) redirect("/connexion");

  const statusActive = (company.status || "actif") === "actif";

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-16 sm:py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-streex">
            Espace client
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Bonjour {company.name}
          </h1>
          <p className="mt-2 text-sm text-muted">
            Voici les informations rattachées à votre compte Streex.
          </p>
        </div>
        <form action={companyLogoutAction}>
          <button
            type="submit"
            className="h-11 rounded-xl border border-line px-5 text-sm font-bold text-white/80 transition-colors hover:border-streex hover:text-white"
          >
            Se déconnecter
          </button>
        </form>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <div className="rounded-3xl border border-line bg-chip/40 p-6">
          <h2 className="text-lg font-bold text-white">Votre entreprise</h2>
          <dl className="mt-4">
            <InfoRow label="Nom" value={company.name} />
            <InfoRow label="Personne de contact" value={company.contact_name} />
            <InfoRow label="E-mail" value={company.email} />
            <InfoRow label="Secteur" value={company.industry} />
          </dl>
        </div>

        <div className="rounded-3xl border border-line bg-chip/40 p-6">
          <h2 className="text-lg font-bold text-white">Votre accès</h2>
          <dl className="mt-4">
            <InfoRow label="Formule" value={company.plan} />
            <InfoRow
              label="Statut"
              value={
                <span
                  className={`rounded-full px-3 py-0.5 text-xs font-bold ${
                    statusActive
                      ? "bg-emerald-500/15 text-emerald-300"
                      : "bg-streex/15 text-streex"
                  }`}
                >
                  {company.status || "actif"}
                </span>
              }
            />
            <InfoRow label="Compte activé le" value={formatDay(company.activated_at)} />
            <InfoRow label="Client depuis le" value={formatDay(company.created_at)} />
          </dl>
        </div>
      </div>

      <div className="mt-8 rounded-3xl border border-line bg-chip/30 p-6 text-center">
        <p className="text-sm text-muted">
          Une question sur votre projet ? Écrivez-nous depuis la page contact.
        </p>
        <Link
          href="/contact"
          className="mt-4 inline-block h-11 rounded-xl bg-streex px-6 text-sm font-bold leading-[2.75rem] text-white transition-colors hover:bg-streex-dark"
        >
          Nous contacter
        </Link>
      </div>
    </div>
  );
}
