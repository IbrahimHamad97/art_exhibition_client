import type { CategoryTag, ProductType } from "@/types/artwork";

/** Default page size for the gallery grid. */
export const GALLERY_PER_PAGE = 20;

/** Human labels for product format filters. */
export const PRODUCT_TYPE_LABELS: Record<ProductType, string> = {
  "a4-print": "A4 print",
  "a5-print": "A5 print",
  sticker: "Sticker",
  pen: "Pen",
  pin: "Pin",
  digital: "Digital",
};

/** Human labels for broad category filters. */
export const CATEGORY_TAG_LABELS: Record<CategoryTag, string> = {
  oc: "Original character",
  anime: "Anime",
  "video-game": "Video game",
  fanart: "Fanart",
  original: "Original",
};

/** Ordered product options shown in the filter panel. */
export const PRODUCT_TYPE_OPTIONS = Object.keys(
  PRODUCT_TYPE_LABELS,
) as ProductType[];

/** Ordered category options shown in the filter panel. */
export const CATEGORY_TAG_OPTIONS = Object.keys(
  CATEGORY_TAG_LABELS,
) as CategoryTag[];
