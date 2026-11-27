import { GalleryControls } from "@/components/gallery/GalleryControls";
import { GalleryResults } from "@/components/gallery/GalleryResults";
import { artworks } from "@/data/artworks";
import {
  collectFranchiseOptions,
  filterAndPaginateArtworks,
  parseGalleryQuery,
} from "@/lib/gallery/filterArtworks";

type GalleryPageContentProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

/**
 * Dynamic gallery body — reads URL search params, filters the mock catalog,
 * and renders controls + paginated results. Suspended by the page shell.
 */
export async function GalleryPageContent({
  searchParams,
}: GalleryPageContentProps) {
  const params = await searchParams;
  const query = parseGalleryQuery(params);
  const result = filterAndPaginateArtworks(artworks, query);
  const franchiseOptions = collectFranchiseOptions(artworks);

  return (
    <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] lg:items-start">
      <GalleryControls franchiseOptions={franchiseOptions} />
      <GalleryResults
        items={result.items}
        total={result.total}
        page={result.page}
        totalPages={result.totalPages}
        query={{ ...query, page: result.page }}
      />
    </div>
  );
}
