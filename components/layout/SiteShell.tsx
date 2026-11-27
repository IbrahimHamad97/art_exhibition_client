import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { Header } from "./Header";

type SiteShellProps = {
  children: ReactNode;
};

/**
 * Wraps page content with the shared header, footer, and cozy page atmosphere.
 * Keeps layout chrome consistent as new routes are added later.
 */
export function SiteShell({ children }: SiteShellProps) {
  return (
    <div className="page-atmosphere flex min-h-full flex-1 flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
