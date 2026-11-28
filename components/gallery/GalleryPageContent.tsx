import { GalleryControls } from "@/components/gallery/GalleryControls";
import { GalleryError } from "@/components/gallery/GalleryError";
import { GalleryResults } from "@/components/gallery/GalleryResults";
import { fetchArtworks, fetchFranchiseOptions } from "@/lib/api/artworks";
import { parseGalleryQuery } from "@/lib/gallery/filterArtworks";

type GalleryPageContentProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

/**
 * Dynamic gallery body — reads URL search params, loads filtered artworks
 * from FastAPI, and renders controls + paginated results.
 */
export async function GalleryPageContent({
  searchParams,
}: GalleryPageContentProps) {
  const params = await searchParams;
  const query = parseGalleryQuery(params);

  try {
    const [result, franchiseOptions] = await Promise.all([
      fetchArtworks(query),
      fetchFranchiseOptions(),
    ]);

    return (
      <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] lg:items-start">
        <GalleryControls franchiseOptions={franchiseOptions} />
        <GalleryResults
          items={result.items}
          total={result.total}
          page={result.page}
          totalPages={result.totalPages}
          query={{ ...query, page: result.page, perPage: result.perPage }}
        />
      </div>
    );
  } catch {
    return (
      <GalleryError message="Could not reach the art exhibition API right now." />
    );
  }
}
