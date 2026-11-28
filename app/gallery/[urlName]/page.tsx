import type { Metadata } from "next";
import { Suspense } from "react";
import { ArtworkPageContent } from "@/components/gallery/ArtworkPageContent";
import { getArtworkByUrlName } from "@/lib/gallery/getArtwork";

type ArtworkPageProps = {
  params: Promise<{ urlName: string }>;
};

/**
 * Builds tab metadata from the artwork title when the urlName exists.
 */
export async function generateMetadata({
  params,
}: ArtworkPageProps): Promise<Metadata> {
  const { urlName } = await params;
  const artwork = await getArtworkByUrlName(urlName);

  if (!artwork) {
    return { title: "Artwork not found · Brho's store" };
  }

  return {
    title: `${artwork.title} · Brho's store`,
    description: artwork.description,
  };
}

/**
 * Artwork detail route shell with a suspended FastAPI-backed body.
 */
export default function ArtworkPage({ params }: ArtworkPageProps) {
  return (
    <Suspense fallback={<ArtworkDetailFallback />}>
      <ArtworkPageContent params={params} />
    </Suspense>
  );
}

/**
 * Lightweight placeholder while artwork detail data streams in.
 */
function ArtworkDetailFallback() {
  return (
    <div className="mx-auto w-full max-w-5xl px-5 py-10 sm:px-8 sm:py-12">
      <div className="h-4 w-40 animate-pulse rounded-full bg-mist" />
      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <div className="aspect-[4/5] animate-pulse rounded-[2rem] bg-mist/80" />
        <div className="space-y-4">
          <div className="h-10 w-2/3 animate-pulse rounded-2xl bg-mist" />
          <div className="h-24 w-full animate-pulse rounded-2xl bg-mist/70" />
        </div>
      </div>
    </div>
  );
}
