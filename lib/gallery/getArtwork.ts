import {
  fetchAllArtworkUrlNames,
  fetchArtworkByUrlName,
} from "@/lib/api/artworks";
import type { Artwork } from "@/types/artwork";

/**
 * Loads one artwork by urlName from the FastAPI backend.
 */
export async function getArtworkByUrlName(
  urlName: string,
): Promise<Artwork | null> {
  return fetchArtworkByUrlName(urlName);
}

/**
 * Loads every artwork urlName from the API for optional static generation.
 * Returns an empty list when the API is unreachable so builds can still finish.
 */
export async function getAllArtworkUrlNames(): Promise<string[]> {
  try {
    return await fetchAllArtworkUrlNames();
  } catch {
    return [];
  }
}
