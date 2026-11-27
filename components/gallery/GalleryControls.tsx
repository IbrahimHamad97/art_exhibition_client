"use client";

import { useRouter, useSearchParams } from "next/navigation";
import {
  useEffect,
  useState,
  useTransition,
  type ReactNode,
} from "react";
import {
  CATEGORY_TAG_LABELS,
  CATEGORY_TAG_OPTIONS,
  PRODUCT_TYPE_LABELS,
  PRODUCT_TYPE_OPTIONS,
} from "@/lib/gallery/constants";
import type { CategoryTag, ProductType } from "@/types/artwork";

type GalleryControlsProps = {
  franchiseOptions: string[];
};

/**
 * Reads the current URL list param as a string array.
 */
function readListParam(
  searchParams: URLSearchParams,
  key: string,
): string[] {
  const raw = searchParams.get(key);
  if (!raw) return [];
  return raw
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);
}

/**
 * Toggles a value inside a string list (add if missing, remove if present).
 */
function toggleValue(list: string[], value: string): string[] {
  return list.includes(value)
    ? list.filter((item) => item !== value)
    : [...list, value];
}

/**
 * Client controls for gallery search + multi-select filters.
 * Writes state into URL search params and always resets to page 1 on change.
 */
export function GalleryControls({ franchiseOptions }: GalleryControlsProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const [searchDraft, setSearchDraft] = useState(searchParams.get("q") ?? "");

  useEffect(() => {
    setSearchDraft(searchParams.get("q") ?? "");
  }, [searchParams]);

  /**
   * Pushes a fresh gallery query string, dropping empty keys and forcing page 1.
   */
  function pushQuery(next: {
    q?: string;
    products?: string[];
    categories?: string[];
    franchises?: string[];
  }) {
    const params = new URLSearchParams();
    const q = next.q ?? searchParams.get("q") ?? "";
    const products = next.products ?? readListParam(searchParams, "products");
    const categories =
      next.categories ?? readListParam(searchParams, "categories");
    const franchises =
      next.franchises ?? readListParam(searchParams, "franchises");

    if (q.trim()) params.set("q", q.trim());
    if (products.length) params.set("products", products.join(","));
    if (categories.length) params.set("categories", categories.join(","));
    if (franchises.length) params.set("franchises", franchises.join(","));

    const qs = params.toString();
    startTransition(() => {
      router.push(qs ? `/gallery?${qs}` : "/gallery");
    });
  }

  useEffect(() => {
    const handle = window.setTimeout(() => {
      const current = searchParams.get("q") ?? "";
      if (searchDraft.trim() === current.trim()) return;
      pushQuery({ q: searchDraft });
    }, 300);

    return () => window.clearTimeout(handle);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- debounce only on draft text
  }, [searchDraft]);

  const selectedProducts = readListParam(searchParams, "products");
  const selectedCategories = readListParam(searchParams, "categories");
  const selectedFranchises = readListParam(searchParams, "franchises");
  const hasFilters =
    Boolean(searchParams.get("q")) ||
    selectedProducts.length > 0 ||
    selectedCategories.length > 0 ||
    selectedFranchises.length > 0;

  return (
    <section
      className={`rounded-[1.8rem] bg-mist/70 p-5 shadow-[3px_4px_0_#e8d4f5] sm:p-6 ${
        isPending ? "opacity-80" : ""
      }`}
    >
      <label className="block">
        <span className="font-display text-sm font-semibold text-plum">
          Search
        </span>
        <input
          type="search"
          value={searchDraft}
          onChange={(event) => setSearchDraft(event.target.value)}
          placeholder="Titles, tags, Expedition 33…"
          className="mt-2 w-full rounded-2xl border border-lilac bg-white/80 px-4 py-2.5 text-sm text-ink-soft outline-none ring-primary/30 placeholder:text-muted/70 focus:ring-2"
        />
      </label>

      <FilterGroup title="Format">
        {PRODUCT_TYPE_OPTIONS.map((product) => (
          <FilterChip
            key={product}
            label={PRODUCT_TYPE_LABELS[product]}
            active={selectedProducts.includes(product)}
            onClick={() =>
              pushQuery({
                products: toggleValue(selectedProducts, product) as ProductType[],
              })
            }
          />
        ))}
      </FilterGroup>

      <FilterGroup title="Kind">
        {CATEGORY_TAG_OPTIONS.map((category) => (
          <FilterChip
            key={category}
            label={CATEGORY_TAG_LABELS[category]}
            active={selectedCategories.includes(category)}
            onClick={() =>
              pushQuery({
                categories: toggleValue(
                  selectedCategories,
                  category,
                ) as CategoryTag[],
              })
            }
          />
        ))}
      </FilterGroup>

      {franchiseOptions.length > 0 && (
        <FilterGroup title="Related to">
          {franchiseOptions.map((franchise) => (
            <FilterChip
              key={franchise}
              label={franchise}
              active={selectedFranchises.includes(franchise)}
              onClick={() =>
                pushQuery({
                  franchises: toggleValue(selectedFranchises, franchise),
                })
              }
            />
          ))}
        </FilterGroup>
      )}

      {hasFilters && (
        <button
          type="button"
          onClick={() => {
            setSearchDraft("");
            startTransition(() => router.push("/gallery"));
          }}
          className="mt-5 text-sm font-semibold text-berry underline-offset-2 hover:underline"
        >
          Clear all filters
        </button>
      )}
    </section>
  );
}

type FilterGroupProps = {
  title: string;
  children: ReactNode;
};

/**
 * Labeled wrap of filter chips for one filter dimension.
 */
function FilterGroup({ title, children }: FilterGroupProps) {
  return (
    <div className="mt-5">
      <p className="font-display text-sm font-semibold text-plum">{title}</p>
      <div className="mt-2 flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

type FilterChipProps = {
  label: string;
  active: boolean;
  onClick: () => void;
};

/**
 * Toggleable sticker-style chip used for gallery multi-select filters.
 */
function FilterChip({ label, active, onClick }: FilterChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={
        active
          ? "rounded-full bg-primary px-3 py-1.5 text-xs font-semibold text-white shadow-[2px_2px_0_#ff6248]"
          : "rounded-full bg-white/80 px-3 py-1.5 text-xs font-medium text-plum ring-1 ring-lilac hover:bg-lilac/60"
      }
    >
      {label}
    </button>
  );
}
