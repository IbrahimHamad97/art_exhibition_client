import Link from "next/link";
import { buildGalleryHref } from "@/lib/gallery/buildGalleryHref";
import type { GalleryQuery } from "@/types/artwork";

type GalleryPaginationProps = {
  query: GalleryQuery;
  page: number;
  totalPages: number;
};

/**
 * Builds the compact list of page numbers around the current page.
 */
function getPageWindow(page: number, totalPages: number): number[] {
  const start = Math.max(1, page - 2);
  const end = Math.min(totalPages, page + 2);
  const pages: number[] = [];
  for (let i = start; i <= end; i += 1) pages.push(i);
  return pages;
}

/**
 * Paginated page links that keep the current search and filter query intact.
 */
export function GalleryPagination({
  query,
  page,
  totalPages,
}: GalleryPaginationProps) {
  if (totalPages <= 1) return null;

  const pages = getPageWindow(page, totalPages);
  const filterState = {
    q: query.q,
    products: query.products,
    categories: query.categories,
    franchises: query.franchises,
  };

  return (
    <nav
      aria-label="Gallery pages"
      className="mt-12 flex flex-wrap items-center justify-center gap-2"
    >
      <PaginationLink
        href={buildGalleryHref(filterState, page - 1)}
        disabled={page <= 1}
        label="Prev"
      />

      {pages[0] > 1 && (
        <>
          <PaginationLink href={buildGalleryHref(filterState, 1)} label="1" />
          {pages[0] > 2 && <span className="px-1 text-muted">…</span>}
        </>
      )}

      {pages.map((pageNumber) => (
        <PaginationLink
          key={pageNumber}
          href={buildGalleryHref(filterState, pageNumber)}
          label={String(pageNumber)}
          active={pageNumber === page}
        />
      ))}

      {pages[pages.length - 1] < totalPages && (
        <>
          {pages[pages.length - 1] < totalPages - 1 && (
            <span className="px-1 text-muted">…</span>
          )}
          <PaginationLink
            href={buildGalleryHref(filterState, totalPages)}
            label={String(totalPages)}
          />
        </>
      )}

      <PaginationLink
        href={buildGalleryHref(filterState, page + 1)}
        disabled={page >= totalPages}
        label="Next"
      />
    </nav>
  );
}

type PaginationLinkProps = {
  href: string;
  label: string;
  active?: boolean;
  disabled?: boolean;
};

/**
 * One pagination control — either a link or a muted disabled stub.
 */
function PaginationLink({
  href,
  label,
  active = false,
  disabled = false,
}: PaginationLinkProps) {
  if (disabled) {
    return (
      <span className="rounded-full px-3 py-1.5 text-sm text-muted/50">
        {label}
      </span>
    );
  }

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={
        active
          ? "rounded-full bg-primary px-3 py-1.5 text-sm font-semibold text-white shadow-[2px_2px_0_#ff6248]"
          : "rounded-full bg-mist px-3 py-1.5 text-sm font-medium text-plum hover:bg-lilac"
      }
    >
      {label}
    </Link>
  );
}
