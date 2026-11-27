import { Suspense } from "react";
import { GalleryPageContent } from "@/components/gallery/GalleryPageContent";

type GalleryPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

/**
 * Gallery route shell with a static intro and a suspended dynamic catalog body.
 */
export default function GalleryPage({ searchParams }: GalleryPageProps) {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 sm:py-12">
      <header className="max-w-2xl">
        <p className="font-display text-sm font-semibold text-primary">
          Gallery
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold text-ink-soft sm:text-5xl">
          All the little pieces
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted">
          Browse prints, stickers, and more. Filter by format, vibe, or the
          game / series a piece belongs to.
        </p>
      </header>

      <Suspense fallback={<GalleryFallback />}>
        <GalleryPageContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

/**
 * Lightweight placeholder shown while gallery filters and results stream in.
 */
function GalleryFallback() {
  return (
    <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,17rem)_minmax(0,1fr)]">
      <div className="h-72 animate-pulse rounded-[1.8rem] bg-mist/70" />
      <div className="h-96 animate-pulse rounded-[1.8rem] bg-mist/50" />
    </div>
  );
}
