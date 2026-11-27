import Link from "next/link";
import {
  CATEGORY_TAG_LABELS,
  PRODUCT_TYPE_LABELS,
} from "@/lib/gallery/constants";
import { formatPrice } from "@/lib/gallery/formatPrice";
import type { Artwork } from "@/types/artwork";

type ArtworkCardProps = {
  artwork: Artwork;
};

/**
 * Chill art card for the gallery grid — links through to the full detail page.
 */
export function ArtworkCard({ artwork }: ArtworkCardProps) {
  return (
    <article className="group">
      <Link href={`/gallery/${artwork.urlName}`} className="block">
        <div
          className={`aspect-[4/5] overflow-hidden rounded-[1.6rem] bg-gradient-to-br ${artwork.previewWash} shadow-[3px_4px_0_#e8d4f5] transition-transform duration-300 group-hover:-translate-y-1`}
        >
          <div className="flex h-full flex-col justify-between p-4">
            <div className="flex flex-wrap gap-1.5">
              {artwork.productTypes.slice(0, 2).map((type) => (
                <span
                  key={type}
                  className="sticker-chip bg-white/75 px-2.5 py-0.5 text-[11px] font-medium text-plum"
                >
                  {PRODUCT_TYPE_LABELS[type]}
                </span>
              ))}
            </div>
            <span className="self-start rounded-full bg-butter/90 px-3 py-1 text-xs font-semibold text-plum shadow-[2px_2px_0_#ff624866]">
              {formatPrice(artwork.price, artwork.currency)}
            </span>
          </div>
        </div>

        <h2 className="mt-3 font-display text-lg font-semibold text-ink-soft group-hover:text-primary">
          {artwork.title}
        </h2>
        <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-muted">
          {artwork.description}
        </p>
      </Link>

      <div className="mt-2 flex flex-wrap gap-1.5">
        {artwork.categoryTags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-lilac/70 px-2 py-0.5 text-[11px] text-plum"
          >
            {CATEGORY_TAG_LABELS[tag]}
          </span>
        ))}
        {artwork.franchiseTags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-primary/15 px-2 py-0.5 text-[11px] text-primary"
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}
