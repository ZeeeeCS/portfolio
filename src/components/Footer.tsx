import Link from "next/link";
import { navLinks } from "@/data/site";

/**
 * Site footer: repeat main nav and optional copyright.
 * Keeps layout consistent without visual clutter.
 */
export function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-neutral-50">
      <div className="section-container flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between">
        <ul className="flex flex-wrap gap-6">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-neutral-600 hover:text-neutral-900"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <p className="text-sm text-neutral-500">
          © {new Date().getFullYear()} Data Scientist Portfolio. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
}
