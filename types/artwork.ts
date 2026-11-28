/**
 * Shop-ready product formats an artwork can ship as.
 * An artwork may offer several at once (print + sticker, etc.).
 */
export type ProductType =
  | "a4-print"
  | "a5-print"
  | "sticker"
  | "pen"
  | "pin"
  | "digital";

/**
 * Broad theme tags — what kind of piece this is (OC, anime, game fanart, …).
 */
export type CategoryTag =
  | "oc"
  | "anime"
  | "video-game"
  | "fanart"
  | "original";

/**
 * Front-end art card shape. Mirrors what a future API / DB row should expose
 * so filters, search, pricing, and shop flows can plug in without a rewrite.
 */
export type Artwork = {
  id: string;
  /** Short name used in the page link, e.g. /gallery/lavender-oc-portrait */
  urlName: string;
  title: string;
  description: string;
  /** Unit price in Qatari Riyal (QR). */
  price: number;
  currency: "QR";
  productTypes: ProductType[];
  categoryTags: CategoryTag[];
  /** Specific franchises / series / characters (e.g. "Expedition 33"). */
  franchiseTags: string[];
  /** Soft gradient stand-in until real image URLs exist. */
  previewWash: string;
  available: boolean;
  featured?: boolean;
  createdAt: string;
  /** Real image URL once uploads exist; null/undefined while using placeholders. */
  imageUrl?: string | null;
};

/**
 * Parsed gallery query state from URL search params.
 */
export type GalleryQuery = {
  q: string;
  products: ProductType[];
  categories: CategoryTag[];
  franchises: string[];
  page: number;
  perPage: number;
};
