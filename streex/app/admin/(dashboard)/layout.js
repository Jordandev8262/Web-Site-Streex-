import Image from "next/image";
import Link from "next/link";
import AdminNav from "@/components/admin/AdminNav";

// Chrome du tableau de bord (barre latérale + contenu), partagé par les onglets.
export default function DashboardLayout({ children }) {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-[1440px] flex-col gap-6 px-4 py-6 lg:flex-row lg:gap-10 lg:px-8 lg:py-10">
      <aside className="lg:w-60 lg:shrink-0">
        <div className="mb-4">
          <Link href="/admin" aria-label="Streex — tableau de bord" className="inline-block">
            <Image
              src="/images/Logo.png"
              alt="Streex"
              width={200}
              height={56}
              priority
              className="h-11 w-auto"
            />
          </Link>
          <p className="mt-1 text-xs text-muted">Tableau de bord</p>
        </div>
        <AdminNav />
      </aside>

      <main className="min-w-0 flex-1">{children}</main>
    </div>
  );
}
