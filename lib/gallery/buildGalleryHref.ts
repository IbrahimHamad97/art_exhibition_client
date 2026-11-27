import type { GalleryQuery } from "@/types/artwork";

/**
 * Builds a /gallery href that preserves search + filters while setting a page.
 * Used by pagination so filter state never gets dropped between pages.
 */
export function buildGalleryHref(
  query: Pick<GalleryQuery, "q" | "products" | "categories" | "franchises">,
  page: number,
): string {
  const params = new URLSearchParams();

  if (query.q) params.set("q", query.q);
  if (query.products.length) params.set("products", query.products.join(","));
  if (query.categories.length)
    params.set("categories", query.categories.join(","));
  if (query.franchises.length)
    params.set("franchises", query.franchises.join(","));
  if (page > 1) params.set("page", String(page));

  const qs = params.toString();
  return qs ? `/gallery?${qs}` : "/gallery";
}
