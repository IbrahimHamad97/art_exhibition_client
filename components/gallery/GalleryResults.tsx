import { ArtworkCard } from "@/components/gallery/ArtworkCard";
import { GalleryPagination } from "@/components/gallery/GalleryPagination";
import type { Artwork, GalleryQuery } from "@/types/artwork";

type GalleryResultsProps = {
  items: Artwork[];
  total: number;
  page: number;
  totalPages: number;
  query: GalleryQuery;
};

/**
 * Renders the filtered gallery grid, empty state, count, and pagination.
 */
export function GalleryResults({
  items,
  total,
  page,
  totalPages,
  query,
}: GalleryResultsProps) {
  return (
    <div>
      <p className="text-sm text-muted">
        {total === 0
          ? "No pieces match right now"
          : `Showing ${items.length} of ${total} piece${total === 1 ? "" : "s"}`}
        {totalPages > 1 ? ` · page ${page} of ${totalPages}` : null}
      </p>

      {items.length === 0 ? (
        <div className="mt-8 rounded-[1.8rem] bg-mist/60 px-6 py-12 text-center shadow-[3px_4px_0_#e8d4f5]">
          <p className="font-display text-xl font-semibold text-ink-soft">
            Nothing in this corner yet
          </p>
          <p className="mt-2 text-sm text-muted">
            Try clearing a filter or searching for another vibe.
          </p>
        </div>
      ) : (
        <ul className="mt-6 grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((artwork) => (
            <li key={artwork.id}>
              <ArtworkCard artwork={artwork} />
            </li>
          ))}
        </ul>
      )}

      <GalleryPagination query={query} page={page} totalPages={totalPages} />
    </div>
  );
}
