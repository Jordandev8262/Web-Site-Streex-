"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logoutAction } from "@/app/admin/actions";

const items = [
  { href: "/admin", label: "Vue d'ensemble", exact: true },
  { href: "/admin/visiteurs", label: "Visiteurs" },
  { href: "/admin/messages", label: "Messages" },
  { href: "/admin/newsletter", label: "Newsletter" },
  { href: "/admin/accueil", label: "Page d'accueil" },
  { href: "/admin/entreprises", label: "Entreprises" },
  { href: "/admin/financement", label: "Financement" },
];

export default function AdminNav() {
  const pathname = usePathname();

  function isActive(item) {
    if (item.exact) return pathname === item.href;
    return pathname === item.href || pathname.startsWith(`${item.href}/`);
  }

  return (
    <nav className="no-scrollbar -mx-4 flex items-center gap-1 overflow-x-auto px-4 lg:mx-0 lg:flex-col lg:items-stretch lg:overflow-visible lg:px-0">
      {items.map((item) => {
        const active = isActive(item);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`shrink-0 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
              active
                ? "bg-streex text-white"
                : "text-white/70 hover:bg-white/5 hover:text-white"
            }`}
          >
            {item.label}
          </Link>
        );
      })}

      <form
        action={logoutAction}
        className="shrink-0 border-l border-line pl-2 lg:mt-3 lg:w-full lg:border-l-0 lg:border-t lg:pl-0 lg:pt-3"
      >
        <button
          type="submit"
          className="shrink-0 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-muted transition-colors hover:bg-white/5 hover:text-white lg:w-full lg:text-left"
        >
          Se déconnecter
        </button>
      </form>
    </nav>
  );
}
