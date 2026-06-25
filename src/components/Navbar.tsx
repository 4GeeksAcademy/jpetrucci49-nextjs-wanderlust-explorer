"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/experiences", label: "Explore" },
  { href: "/favorites", label: "Favorites" },
  { href: "/profile", label: "Profile" },
];

function isActivePath(pathname: string, href: string) {
  if (href === "/experiences") {
    return pathname === href || pathname.startsWith("/experiences/");
  }

  return pathname === href;
}

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="border-b border-stone-200 bg-surface/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className={`text-lg font-semibold tracking-tight transition-colors ${
            pathname === "/"
              ? "text-teal-700"
              : "text-foreground hover:text-teal-700"
          }`}
        >
          Wanderlust Explorer
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2">
          {navLinks.map((link) => {
            const isActive = isActivePath(pathname, link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-teal-700 text-on-dark"
                    : "text-foreground-muted hover:bg-surface-muted hover:text-foreground"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
