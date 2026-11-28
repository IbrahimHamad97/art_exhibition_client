import Link from "next/link";
import { Suspense } from "react";
import { NavLinks } from "@/components/layout/NavLinks";

/**
 * Simple in-flow site header — brand + primary nav.
 * NavLinks is suspended because usePathname is runtime-only under Cache Components.
 */
export function Header() {
  return (
    <header className="border-b border-lilac/50">
      <div className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="font-display text-xl font-semibold text-primary transition-transform hover:-rotate-2"
        >
          Brho's store
        </Link>
        <Suspense fallback={<NavLinksFallback />}>
          <NavLinks />
        </Suspense>
      </div>
    </header>
  );
}

/**
 * Quiet placeholder matching nav height while the active-path links hydrate.
 */
function NavLinksFallback() {
  return (
    <div className="flex items-center gap-1" aria-hidden>
      <span className="h-8 w-14 rounded-full bg-mist/80" />
      <span className="h-8 w-16 rounded-full bg-mist/80" />
      <span className="h-8 w-24 rounded-full bg-mist/80" />
    </div>
  );
}
