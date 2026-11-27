import Link from "next/link";
import { NavLinks } from "@/components/layout/NavLinks";

/**
 * Simple in-flow site header — brand + Home/Gallery nav only.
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
        <NavLinks />
      </div>
    </header>
  );
}
