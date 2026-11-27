import { GALLERY_PER_PAGE } from "@/lib/gallery/constants";
import type {
  Artwork,
  CategoryTag,
  GalleryQuery,
  ProductType,
} from "@/types/artwork";

type SearchParamsLike = Record<string, string | string[] | undefined>;

/**
 * Normalizes a search-param value into a flat string list.
 */
function toList(value: string | string[] | undefined): string[] {
  if (!value) return [];
  const raw = Array.isArray(value) ? value.join(",") : value;
  return raw
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);
}

/**
 * Parses URL search params into a typed gallery query with safe defaults.
 */
export function parseGalleryQuery(params: SearchParamsLike): GalleryQuery {
  const q = typeof params.q === "string" ? params.q.trim() : "";
  const products = toList(params.products).filter((value): value is ProductType =>
    [
      "a4-print",
      "a5-print",
      "sticker",
      "pen",
      "pin",
      "digital",
    ].includes(value),
  );
  const categories = toList(params.categories).filter(
    (value): value is CategoryTag =>
      ["oc", "anime", "video-game", "fanart", "original"].includes(value),
  );
  const franchises = toList(params.franchises);
  const pageRaw = Number(typeof params.page === "string" ? params.page : 1);
  const page = Number.isFinite(pageRaw) && pageRaw > 0 ? Math.floor(pageRaw) : 1;

  return {
    q,
    products,
    categories,
    franchises,
    page,
    perPage: GALLERY_PER_PAGE,
  };
}

/**
 * Returns true when an artwork matches the active text + chip filters.
 */
function matchesArtwork(art: Artwork, query: GalleryQuery): boolean {
  if (!art.available) return false;

  if (query.products.length > 0) {
    const hasProduct = query.products.some((product) =>
      art.productTypes.includes(product),
    );
    if (!hasProduct) return false;
  }

  if (query.categories.length > 0) {
    const hasCategory = query.categories.some((category) =>
      art.categoryTags.includes(category),
    );
    if (!hasCategory) return false;
  }

  if (query.franchises.length > 0) {
    const hasFranchise = query.franchises.some((franchise) =>
      art.franchiseTags.some(
        (tag) => tag.toLowerCase() === franchise.toLowerCase(),
      ),
    );
    if (!hasFranchise) return false;
  }

  if (query.q) {
    const haystack = [
      art.title,
      art.description,
      ...art.categoryTags,
      ...art.franchiseTags,
      ...art.productTypes,
    ]
      .join(" ")
      .toLowerCase();
    if (!haystack.includes(query.q.toLowerCase())) return false;
  }

  return true;
}

/**
 * Filters, sorts, and paginates artworks for the gallery screen.
 * Keeps page math in one place so search/filter resets stay consistent later.
 */
export function filterAndPaginateArtworks(
  artworks: Artwork[],
  query: GalleryQuery,
) {
  const filtered = artworks
    .filter((art) => matchesArtwork(art, query))
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / query.perPage));
  const page = Math.min(query.page, totalPages);
  const start = (page - 1) * query.perPage;
  const items = filtered.slice(start, start + query.perPage);

  return { items, total, page, totalPages, perPage: query.perPage };
}

/**
 * Collects unique franchise tags from the catalog for the filter UI.
 */
export function collectFranchiseOptions(artworks: Artwork[]): string[] {
  const set = new Set<string>();
  for (const art of artworks) {
    for (const tag of art.franchiseTags) set.add(tag);
  }
  return [...set].sort((a, b) => a.localeCompare(b));
}
