import type { Metadata } from "next";
import { Fredoka, Nunito } from "next/font/google";
import { SiteShell } from "@/components/layout/SiteShell";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
});

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Brho's store · Cute Art Gallery",
  description:
    "A cozy online gallery for soft, cute anime-inspired OC illustrations. Browse the art — shop may bloom later.",
};

/**
 * Root layout: loads friendly fonts, site metadata, and the shared page shell.
 */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${nunito.variable} ${fredoka.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
