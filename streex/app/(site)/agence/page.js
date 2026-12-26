import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { team } from "@/lib/data";
import { pageOpenGraph } from "@/lib/seo";

const teamImageDir = path.join(process.cwd(), "public", "images", "equipe");

function teamImageExists(imagePath) {
  const file = imagePath.split("/").pop();
  return fs.existsSync(path.join(teamImageDir, file));
}

function initials(name) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

const description =
  "Streex, agence de communication digitale, marketing et intelligence artificielle basée à Kinshasa. Une équipe pour la marque, la demande et les systèmes.";

export const metadata = {
  title: "Agence",
  description,
  alternates: { canonical: "/agence" },
  openGraph: pageOpenGraph({ title: "Agence · Streex", description, path: "/agence" }),
};

const principles = [
  {
    title: "Une direction, pas une chaîne de prestataires",
    text: "La marque, le média et les systèmes sont arbitrés ensemble. Vous n’avez pas à réconcilier trois discours.",
  },
  {
    title: "Montrer avant d’automatiser",
    text: "On automatise un geste qui marche déjà. L’IA accélère la production et le suivi, elle ne remplace pas le parti pris.",
  },
  {
    title: "Le travail vous appartient",
    text: "Fichiers, accès, méthodes. À la fin du chantier, votre équipe peut continuer sans nous.",
  },
];

export default function AgencyPage() {
  return (
    <div>
      <PageHeader
        kicker="L’agence"
        title="Streex dirige la communication, le marketing et l’IA"
        text="Basée à Kinshasa, l’équipe travaille en présentiel et à distance avec des entreprises qui veulent une image nette et une demande mesurable."
      />
      <section className="mx-auto grid max-w-[1440px] gap-10 px-4 py-14 lg:grid-cols-3 lg:px-6">
        {principles.map((item) => (
          <article key={item.title}>
            <h2 className="text-xl font-semibold text-white">{item.title}</h2>
            <p className="mt-3 text-sm leading-7 text-white/60">{item.text}</p>
          </article>
        ))}
      </section>
      <section className="bg-chip">
        <div className="mx-auto max-w-[1440px] px-4 py-14 lg:px-6">
          <h2 className="text-3xl font-semibold tracking-tight text-white">L’équipe qui porte les sujets</h2>
          <p className="mt-2 max-w-2xl text-sm text-muted">
            Portraits d’illustration pour la démonstration. Remplacez-les par les photos de votre équipe avant une mise en ligne.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((person) => (
              <article key={person.name} className="overflow-hidden rounded-3xl bg-background border border-line">
                <div className="relative h-64">
                  {teamImageExists(person.image) ? (
                    <Image src={person.image} alt={person.name} fill quality={90} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover" />
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center gap-3 bg-gradient-to-b from-chip to-[#0b0f13]">
                      <span className="flex h-16 w-16 items-center justify-center rounded-full border border-line bg-background/60 text-xl font-extrabold tracking-tight text-white/80">
                        {initials(person.name)}
                      </span>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">Photo à venir</span>
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-white">{person.name}</h3>
                  <p className="text-sm text-muted">{person.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto flex max-w-[1440px] flex-col items-start gap-4 px-4 py-14 lg:px-6">
        <h2 className="text-3xl font-semibold tracking-tight text-white">Un premier échange, sans dossier de 40 pages</h2>
        <p className="max-w-xl text-sm leading-7 text-white/60">
          Décrivez où vous en êtes. On vous dit si Streex est le bon interlocuteur, et par quel chantier commencer.
        </p>
        <Link href="/contact" className="inline-flex h-11 items-center rounded-full bg-streex px-5 text-sm font-bold text-white">
          Écrire à l’agence
        </Link>
      </section>
    </div>
  );
}
