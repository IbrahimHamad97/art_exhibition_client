import Link from "next/link";
import type { ReactNode } from "react";
import {
  CATEGORY_TAG_LABELS,
  PRODUCT_TYPE_LABELS,
} from "@/lib/gallery/constants";
import { formatPrice } from "@/lib/gallery/formatPrice";
import type { Artwork } from "@/types/artwork";

type ArtworkDetailProps = {
  artwork: Artwork;
};

/**
 * Formats an ISO createdAt value into a short readable date.
 */
function formatCreatedAt(iso: string): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(iso));
}

/**
 * Full artwork detail view — lists every catalog field in a chill layout.
 */
export function ArtworkDetail({ artwork }: ArtworkDetailProps) {
  return (
    <article className="mx-auto w-full max-w-5xl px-5 py-10 sm:px-8 sm:py-12">
      <Link
        href="/gallery"
        className="text-sm font-semibold text-primary underline-offset-2 hover:underline"
      >
        ← Back to gallery
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-start">
        <div
          className={`aspect-[4/5] overflow-hidden rounded-[2rem] bg-gradient-to-br ${artwork.previewWash} shadow-[4px_5px_0_#e8d4f5]`}
        >
          <div className="flex h-full items-end p-5">
            <span className="rounded-full bg-white/75 px-3 py-1 text-xs font-medium text-plum">
              Preview
            </span>
          </div>
        </div>

        <div>
          <p className="font-display text-sm font-semibold text-primary">
            Artwork
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-ink-soft sm:text-5xl">
            {artwork.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            {artwork.description}
          </p>

          <dl className="mt-8 space-y-5">
            <DetailRow label="Price">
              <span className="inline-flex rounded-full bg-butter/90 px-3 py-1 text-sm font-semibold text-plum shadow-[2px_2px_0_#ff624866]">
                {formatPrice(artwork.price, artwork.currency)}
              </span>
              {!artwork.available && (
                <span className="ml-2 text-sm text-berry">Currently unavailable</span>
              )}
            </DetailRow>

            <DetailRow label="Formats">
              <ChipList
                items={artwork.productTypes.map(
                  (type) => PRODUCT_TYPE_LABELS[type],
                )}
              />
            </DetailRow>

            <DetailRow label="Kind">
              <ChipList
                items={artwork.categoryTags.map(
                  (tag) => CATEGORY_TAG_LABELS[tag],
                )}
              />
            </DetailRow>

            <DetailRow label="Related to">
              {artwork.franchiseTags.length > 0 ? (
                <ChipList items={artwork.franchiseTags} accent />
              ) : (
                <span className="text-sm text-muted">Original piece</span>
              )}
            </DetailRow>

            <DetailRow label="Availability">
              <span className="text-sm text-ink-soft">
                {artwork.available ? "Available" : "Sold out / unavailable"}
              </span>
            </DetailRow>

            {artwork.featured ? (
              <DetailRow label="Featured">
                <span className="text-sm text-ink-soft">Yes — shown on the homepage</span>
              </DetailRow>
            ) : null}

            <DetailRow label="Added">
              <span className="text-sm text-ink-soft">
                {formatCreatedAt(artwork.createdAt)}
              </span>
            </DetailRow>

            <DetailRow label="ID">
              <span className="font-mono text-xs text-muted">{artwork.id}</span>
            </DetailRow>
          </dl>

          <p className="mt-8 rounded-[1.4rem] bg-mist/80 px-4 py-3 text-sm text-muted">
            Buying isn’t wired up yet — this page is ready for a future cart /
            checkout when the shop blooms.
          </p>
        </div>
      </div>
    </article>
  );
}

type DetailRowProps = {
  label: string;
  children: ReactNode;
};

/**
 * One labeled row in the artwork details list.
 */
function DetailRow({ label, children }: DetailRowProps) {
  return (
    <div>
      <dt className="font-display text-sm font-semibold text-plum">{label}</dt>
      <dd className="mt-2">{children}</dd>
    </div>
  );
}

type ChipListProps = {
  items: string[];
  accent?: boolean;
};

/**
 * Soft chip row for formats, kinds, and franchise tags on the detail page.
 */
function ChipList({ items, accent = false }: ChipListProps) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className={
            accent
              ? "rounded-full bg-primary/15 px-3 py-1 text-xs font-medium text-primary"
              : "rounded-full bg-lilac/70 px-3 py-1 text-xs font-medium text-plum"
          }
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
