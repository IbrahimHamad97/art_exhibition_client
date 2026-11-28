import { getApiBaseUrl } from "@/lib/api/config";
import type { Artwork, GalleryQuery } from "@/types/artwork";

export type ArtworkListResponse = {
  items: Artwork[];
  total: number;
  page: number;
  totalPages: number;
  perPage: number;
};

/**
 * Builds a query string for the FastAPI /artworks list endpoint.
 */
function buildArtworksQuery(query: Partial<GalleryQuery>): string {
  const params = new URLSearchParams();

  if (query.q) params.set("q", query.q);
  if (query.products?.length) params.set("products", query.products.join(","));
  if (query.categories?.length)
    params.set("categories", query.categories.join(","));
  if (query.franchises?.length)
    params.set("franchises", query.franchises.join(","));
  if (query.page && query.page > 1) params.set("page", String(query.page));
  if (query.perPage) params.set("perPage", String(query.perPage));

  const qs = params.toString();
  return qs ? `?${qs}` : "";
}

/**
 * Normalizes API artwork payloads so createdAt is always a string for the UI.
 */
function normalizeArtwork(artwork: Artwork): Artwork {
  return {
    ...artwork,
    createdAt:
      typeof artwork.createdAt === "string"
        ? artwork.createdAt
        : new Date(artwork.createdAt).toISOString(),
    featured: Boolean(artwork.featured),
  };
}

/**
 * Fetches a filtered, paginated artwork list from the FastAPI backend.
 */
export async function fetchArtworks(
  query: GalleryQuery,
): Promise<ArtworkListResponse> {
  const url = `${getApiBaseUrl()}/artworks${buildArtworksQuery(query)}`;
  const response = await fetch(url, { cache: "no-store" });

  if (!response.ok) {
    throw new Error(`Failed to load artworks (${response.status})`);
  }

  const data = (await response.json()) as ArtworkListResponse;
  return {
    ...data,
    items: data.items.map(normalizeArtwork),
  };
}

/**
 * Fetches one artwork by urlName from the FastAPI backend.
 */
export async function fetchArtworkByUrlName(
  urlName: string,
): Promise<Artwork | null> {
  const url = `${getApiBaseUrl()}/artworks/${encodeURIComponent(urlName)}`;
  const response = await fetch(url, { cache: "no-store" });

  if (response.status === 404) return null;
  if (!response.ok) {
    throw new Error(`Failed to load artwork (${response.status})`);
  }

  const data = (await response.json()) as Artwork;
  return normalizeArtwork(data);
}

/**
 * Loads franchise filter options from an unfiltered catalog page.
 */
export async function fetchFranchiseOptions(): Promise<string[]> {
  const result = await fetchArtworks({
    q: "",
    products: [],
    categories: [],
    franchises: [],
    page: 1,
    perPage: 100,
  });

  const set = new Set<string>();
  for (const art of result.items) {
    for (const tag of art.franchiseTags) set.add(tag);
  }
  return [...set].sort((a, b) => a.localeCompare(b));
}

/**
 * Returns every artwork urlName (used when prebuilding detail routes).
 */
export async function fetchAllArtworkUrlNames(): Promise<string[]> {
  const result = await fetchArtworks({
    q: "",
    products: [],
    categories: [],
    franchises: [],
    page: 1,
    perPage: 100,
  });
  return result.items.map((art) => art.urlName);
}
