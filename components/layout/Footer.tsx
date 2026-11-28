import Link from "next/link";
import { SocialIcons } from "@/components/layout/SocialIcons";

/**
 * Soft footer with gallery link, social icons, and room for a future shop.
 * Year is static so the shell stays prerender-friendly under Cache Components.
 */
export function Footer() {
  return (
    <footer className="mt-auto px-5 pb-8 sm:px-8">
      <div className="mx-auto w-full max-w-5xl rounded-[1.8rem] bg-mist/70 px-6 py-8 shadow-[2px_3px_0_#e8d4f5] sm:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-display text-lg font-semibold text-primary">
              Brho's store
            </p>
            <p className="mt-1 max-w-sm text-sm text-muted">
              A cozy little corner for cute OC characters and soft illustrations.
            </p>
          </div>

          <div className="flex flex-col items-start gap-3 sm:items-end">
            <div className="flex flex-wrap gap-2">
              <Link
                href="/gallery"
                className="rounded-full bg-lilac/60 px-3 py-1 text-sm text-muted hover:bg-lilac"
              >
                Gallery
              </Link>
              <Link
                href="/commissions"
                className="rounded-full bg-lilac/60 px-3 py-1 text-sm text-muted hover:bg-lilac"
              >
                Commissions
              </Link>
            </div>
            <SocialIcons />
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-muted">
          © 2026 Brho's store · Made with care
        </p>
      </div>
    </footer>
  );
}
