import type { Artwork } from "@/types/artwork";

/**
 * Formats a catalog price in Qatari Riyal (QR) for cards and detail pages.
 */
export function formatPrice(
  price: number,
  currency: Artwork["currency"] = "QR",
): string {
  const amount = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }).format(price);

  return `${amount} ${currency}`;
}
