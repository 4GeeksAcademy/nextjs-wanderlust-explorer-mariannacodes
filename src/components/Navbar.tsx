"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useFavorites } from "@/hooks/useFavorites";

const navigationLinks = [
  { href: "/", label: "Inicio" },
  { href: "/experiences", label: "Explorar" },
  { href: "/favorites", label: "Favoritos" },
  { href: "/profile", label: "Perfil" },
] as const;

export const Navbar = () => {
  const pathname = usePathname();
  const { favoriteIds } = useFavorites();

  return (
    <header className="sticky top-0 z-30 border-b bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl flex-col px-4 md:flex-row md:items-center md:justify-between">
        <Link className="py-3 text-xl font-bold text-brand" href="/">
          🌍 Wanderlust
        </Link>
        <div className="flex overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:items-center md:gap-2">
          {navigationLinks.map(({ href, label }) => {
            const isActive =
              pathname === href || (href !== "/" && pathname.startsWith(href));

            return (
              <Link
                className={`flex shrink-0 items-center gap-1 border-b-2 px-3 py-3 text-sm transition-colors ${
                  isActive
                    ? "border-brand font-semibold text-brand"
                    : "border-transparent text-gray-600 hover:text-brand"
                }`}
                href={href}
                key={href}
              >
                {label}
                {href === "/favorites" && (
                  <span className="rounded-full bg-brand-light px-2 py-0.5 text-xs text-brand">
                    {favoriteIds.length}
                  </span>
                )}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
};
