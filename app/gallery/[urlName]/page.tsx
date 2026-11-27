import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArtworkDetail } from "@/components/gallery/ArtworkDetail";
import {
  getAllArtworkUrlNames,
  getArtworkByUrlName,
} from "@/lib/gallery/getArtwork";

type ArtworkPageProps = {
  params: Promise<{ urlName: string }>;
};

/**
 * Prebuilds a static detail route for every artwork urlName.
 */
export function generateStaticParams() {
  return getAllArtworkUrlNames().map((urlName) => ({ urlName }));
}

/**
 * Builds tab metadata from the artwork title when the urlName exists.
 */
export async function generateMetadata({
  params,
}: ArtworkPageProps): Promise<Metadata> {
  const { urlName } = await params;
  const artwork = getArtworkByUrlName(urlName);

  if (!artwork) {
    return { title: "Artwork not found · Brho's store" };
  }

  return {
    title: `${artwork.title} · Brho's store`,
    description: artwork.description,
  };
}

/**
 * Artwork detail route — shows every field for one piece from the catalog.
 */
export default async function ArtworkPage({ params }: ArtworkPageProps) {
  const { urlName } = await params;
  const artwork = getArtworkByUrlName(urlName);

  if (!artwork) notFound();

  return <ArtworkDetail artwork={artwork} />;
}
