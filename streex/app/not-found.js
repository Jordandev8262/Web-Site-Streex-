import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-start justify-center px-4">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-streex">404</p>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight">Cette page n’est pas dans la bibliothèque.</h1>
      <p className="mt-3 text-sm text-muted">Le lien est ancien, ou l’adresse a été saisie de travers.</p>
      <Link href="/" className="mt-6 inline-flex h-11 items-center rounded-full bg-streex px-5 text-sm font-bold text-white">
        Retour à l’accueil
      </Link>
    </div>
  );
}
