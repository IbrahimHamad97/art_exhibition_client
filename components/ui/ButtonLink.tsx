import Link from "next/link";
import type { ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
};

/**
 * Sticker-style link button — primary amethyst fill or soft mist secondary,
 * with chunky coral/butter shadow pops for a chill cute feel.
 */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: ButtonLinkProps) {
  const base =
    "inline-flex items-center justify-center rounded-[1.4rem] px-5 py-2.5 text-sm font-semibold transition-transform duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] hover:-rotate-1 hover:scale-[1.03]";

  const styles =
    variant === "primary"
      ? "bg-primary text-white shadow-[3px_4px_0_#ff6248] hover:bg-primary-deep"
      : "bg-butter/90 text-plum shadow-[3px_4px_0_#e8d4f5] ring-1 ring-lavender/60";

  return (
    <Link href={href} className={`${base} ${styles} ${className}`}>
      {children}
    </Link>
  );
}
