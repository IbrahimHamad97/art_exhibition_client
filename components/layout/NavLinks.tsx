"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home", exact: true },
  { href: "/gallery", label: "Gallery", exact: false },
  { href: "/commissions", label: "Commissions", exact: true },
] as const;

/**
 * Returns whether a nav href matches the current pathname.
 * Home is exact-only; Gallery stays active on detail routes too.
 */
function isNavActive(
  pathname: string,
  href: string,
  exact: boolean,
): boolean {
  if (exact) return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Primary nav with Home, Gallery, and Commissions, highlighting the active page.
 */
export function NavLinks() {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary" className="flex items-center gap-1">
      {navLinks.map((link) => {
        const active = isNavActive(pathname, link.href, link.exact);

        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? "page" : undefined}
            className={
              active
                ? "rounded-full bg-primary px-3 py-1.5 text-sm font-semibold text-white shadow-[2px_2px_0_#ff6248]"
                : "rounded-full px-3 py-1.5 text-sm font-medium text-muted transition-colors hover:bg-lilac/70 hover:text-plum"
            }
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
