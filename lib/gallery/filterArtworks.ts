import { GALLERY_PER_PAGE } from "@/lib/gallery/constants";
import type {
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
 * Filtering itself now happens on the FastAPI /artworks endpoint.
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
