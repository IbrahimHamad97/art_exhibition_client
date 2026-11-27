import { artworks } from "@/data/artworks";
import type { Artwork } from "@/types/artwork";

/**
 * Finds one artwork by the urlName used in its page link.
 */
export function getArtworkByUrlName(urlName: string): Artwork | undefined {
  return artworks.find((art) => art.urlName === urlName);
}

/**
 * Returns every artwork urlName so detail pages can be built ahead of time.
 */
export function getAllArtworkUrlNames(): string[] {
  return artworks.map((art) => art.urlName);
}
