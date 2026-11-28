import { notFound } from "next/navigation";
import { ArtworkDetail } from "@/components/gallery/ArtworkDetail";
import { getArtworkByUrlName } from "@/lib/gallery/getArtwork";

type ArtworkPageContentProps = {
  params: Promise<{ urlName: string }>;
};

/**
 * Loads one artwork from FastAPI and renders the detail view.
 * Suspended by the route shell so uncached fetches stay prerender-friendly.
 */
export async function ArtworkPageContent({ params }: ArtworkPageContentProps) {
  const { urlName } = await params;
  const artwork = await getArtworkByUrlName(urlName);

  if (!artwork) notFound();

  return <ArtworkDetail artwork={artwork} />;
}
