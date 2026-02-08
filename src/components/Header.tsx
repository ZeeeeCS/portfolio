"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/data/site";

/**
 * Site header with responsive nav.
 * Minimal styling: underline for active state, no heavy decoration.
 */
export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <nav
        className="section-container flex flex-wrap items-center justify-between gap-4 py-4"
        aria-label="Main navigation"
      >
        <Link
          href="/"
          className="text-lg font-medium text-neutral-900 hover:text-neutral-600"
        >
          Portfolio
        </Link>
        <ul className="flex flex-wrap items-center gap-6">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={
                    isActive
                      ? "text-neutral-900 font-medium underline decoration-2 underline-offset-4"
                      : "text-neutral-600 hover:text-neutral-900"
                  }
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
