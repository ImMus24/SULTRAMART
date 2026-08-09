"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { SlidersHorizontal, X, LayoutGrid, List, MapPin, PackageSearch } from "lucide-react";
import { useProductList, useCategories, useRegions } from "@/features/products/hooks";
import type { ProductQuery } from "@/types";
import { ProductCard } from "@/components/product/product-card";
import { Pagination } from "@/components/shared/pagination";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { EmptyState } from "@/components/shared/empty-state";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { SORT_OPTIONS, RATING_FILTERS, PRICE_RANGES } from "@/lib/seo";
import { cn } from "@/lib/utils";

export function ProductListPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [query, setQuery] = useState<ProductQuery>(() => ({
    category: searchParams.get("kategori") ?? undefined,
    region: searchParams.get("wilayah") ?? undefined,
    search: searchParams.get("q") ?? undefined,
    sort: (searchParams.get("sort") as ProductQuery["sort"]) ?? "popular",
    page: Math.max(1, Number(searchParams.get("page") ?? 1)),
  }));
  const [filtersOpen, setFiltersOpen] = useState(false);

  const { data, isLoading, isError, refetch } = useProductList(query);
  const { data: categories } = useCategories();
  const { data: regions } = useRegions();

  // Sync URL-safe params on change
  useEffect(() => {
    const params = new URLSearchParams();
    if (query.category) params.set("kategori", query.category);
    if (query.region) params.set("wilayah", query.region);
    if (query.search) params.set("q", query.search);
    if (query.sort && query.sort !== "popular") params.set("sort", query.sort);
    if (query.page && query.page > 1) params.set("page", String(query.page));
    const qs = params.toString();
    router.replace(qs ? `/produk?${qs}` : "/produk", { scroll: false });
  }, [query, router]);

  function update(partial: Partial<ProductQuery>) {
    setQuery((prev) => ({ ...prev, ...partial, page: 1 }));
  }

  function toggleCategory(id: string) {
    update({ category: query.category === id ? undefined : id });
  }

  function toggleRegion(region: string) {
    update({ region: query.region === region ? undefined : region });
  }

  function clearFilters() {
    setQuery({ sort: "popular", page: 1 });
  }

  const activeFilterCount =
    (query.category ? 1 : 0) + (query.region ? 1 : 0) + (query.search ? 1 : 0) + (query.freeShipping ? 1 : 0);

  const shownProducts = useMemo(() => data?.products ?? [], [data]);

  return (
    <section className="container-x py-8" aria-label="Daftar produk">
      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="font-heading text-2xl font-extrabold tracking-tight sm:text-3xl">
            {query.search ? <>Hasil untuk “{query.search}”</> : "Semua Produk UMKM"}
          </h1>
          {data && (
            <p className="mt-1 text-sm text-muted-foreground">
              {data.total.toLocaleString("id-ID")} produk ditemukan
            </p>
          )}
        </div>

        <div className="flex items-center gap-2">
          {/* Mobile filter trigger */}
          <Button variant="outline" className="lg:hidden" onClick={() => setFiltersOpen(true)}>
            <SlidersHorizontal className="h-4 w-4" /> Filter
            {activeFilterCount > 0 && (
              <Badge variant="default" className="ml-1 h-5 w-5 justify-center rounded-full p-0">
                {activeFilterCount}
              </Badge>
            )}
          </Button>

          {/* Sort */}
          <select
            value={query.sort}
            onChange={(e) => update({ sort: e.target.value as ProductQuery["sort"] })}
            aria-label="Urutkan produk"
            className="h-10 rounded-xl border border-input bg-card px-3 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-ring"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                Urutkan: {o.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Active filter chips */}
      {(query.category || query.region || query.search) && (
        <div className="mb-4 flex flex-wrap items-center gap-2">
          {query.category && categories?.find((c) => c.id === query.category) && (
            <FilterChip label={categories.find((c) => c.id === query.category)!.name} onRemove={() => toggleCategory(query.category!)} />
          )}
          {query.region && <FilterChip label={`Daerah: ${query.region}`} onRemove={() => toggleRegion(query.region!)} />}
          {query.search && <FilterChip label={`Cari: ${query.search}`} onRemove={() => update({ search: undefined })} />}
          {activeFilterCount > 0 && (
            <button onClick={clearFilters} className="text-xs font-bold text-primary hover:underline">
              Hapus semua
            </button>
          )}
        </div>
      )}

      <div className="flex gap-6">
        {/* Sidebar filters (desktop) */}
        <aside className="hidden w-64 shrink-0 lg:block" aria-label="Filter produk">
          <div className="sticky top-24 rounded-2xl border border-border bg-card p-5 shadow-soft">
            <FilterPanel
              categories={categories ?? []}
              regions={regions ?? []}
              query={query}
              onCategory={toggleCategory}
              onRegion={toggleRegion}
              update={update}
            />
          </div>
        </aside>

        {/* Product grid */}
        <div className="min-w-0 flex-1">
          {isLoading ? (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
              {Array.from({ length: 12 }).map((_, i) => (
                <Skeleton key={i} className="aspect-[3/4] rounded-2xl" />
              ))}
            </div>
          ) : isError ? (
            <EmptyState icon={PackageSearch} title="Gagal memuat produk" actionLabel="Coba Lagi" onAction={() => refetch()} description="Terjadi kendala saat mengambil data produk." />
          ) : shownProducts.length === 0 ? (
            <EmptyState
              icon={PackageSearch}
              title="Produk tidak ditemukan"
              description="Coba ubah kata kunci atau reset filter untuk hasil lainnya."
              actionLabel="Reset Filter"
              onAction={clearFilters}
            />
          ) : (
            <motion.div layout className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
              <AnimatePresence mode="popLayout">
                {shownProducts.map((p, i) => (
                  <motion.div
                    key={p.id}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.25, delay: i * 0.03 }}
                  >
                    <ProductCard product={p} index={i} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}

          {/* Pagination */}
          {data && data.totalPages > 1 && (
            <Pagination
              currentPage={data.page}
              totalPages={data.totalPages}
              onPageChange={(page) => setQuery((prev) => ({ ...prev, page }))}
              className="mt-10"
            />
          )}
        </div>
      </div>

      {/* Mobile filter sheet */}
      <Sheet open={filtersOpen} onOpenChange={setFiltersOpen}>
        <SheetContent side="left" className="w-[86%] max-w-sm overflow-y-auto">
          <SheetHeader>
            <SheetTitle>Filter Produk</SheetTitle>
          </SheetHeader>
          <div className="mt-4">
            <FilterPanel
              categories={categories ?? []}
              regions={regions ?? []}
              query={query}
              onCategory={toggleCategory}
              onRegion={toggleRegion}
              update={update}
            />
            <Button className="mt-6 w-full" onClick={() => setFiltersOpen(false)}>
              Terapkan Filter
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </section>
  );
}

// --- Filter panel (shared desktop + mobile) ---

function FilterPanel({
  categories,
  regions,
  query,
  onCategory,
  onRegion,
  update,
}: {
  categories: { id: string; name: string; icon: string }[];
  regions: { id: string; name: string; slug: string }[];
  query: ProductQuery;
  onCategory: (id: string) => void;
  onRegion: (region: string) => void;
  update: (partial: Partial<ProductQuery>) => void;
}) {
  return (
    <div className="space-y-5">
      {/* Category */}
      <fieldset>
        <legend className="mb-2.5 text-sm font-bold">Kategori</legend>
        <div className="space-y-1">
          {categories.map((cat) => (
            <FilterRow
              key={cat.id}
              active={query.category === cat.id}
              onClick={() => onCategory(cat.id)}
              label={`${cat.icon} ${cat.name}`}
            />
          ))}
        </div>
      </fieldset>

      <Separator />

      {/* Region */}
      <fieldset>
        <legend className="mb-2.5 text-sm font-bold">Daerah</legend>
        <div className="space-y-1">
          {regions.map((r) => (
            <FilterRow
              key={r.id}
              active={query.region === r.name}
              onClick={() => onRegion(r.name)}
              label={r.name}
              icon={<MapPin className="h-3.5 w-3.5 text-muted-foreground" />}
            />
          ))}
        </div>
      </fieldset>

      <Separator />

      {/* Price */}
      <fieldset>
        <legend className="mb-2.5 text-sm font-bold">Harga</legend>
        <div className="space-y-1">
          {PRICE_RANGES.map((range) => (
            <FilterRow
              key={range.label}
              active={query.minPrice === range.min && query.maxPrice === range.max}
              onClick={() =>
                update({
                  minPrice: range.min,
                  maxPrice: Number.isFinite(range.max) ? range.max : 2_000_000_000,
                })
              }
              label={range.label}
            />
          ))}
        </div>
      </fieldset>

      <Separator />

      {/* Rating */}
      <fieldset>
        <legend className="mb-2.5 text-sm font-bold">Rating</legend>
        <div className="space-y-1">
          {RATING_FILTERS.map((r) => (
            <FilterRow
              key={r}
              active={query.minRating === r}
              onClick={() => update({ minRating: query.minRating === r ? undefined : r })}
              label={`${r} bintang ke atas`}
            />
          ))}
        </div>
      </fieldset>

      <Separator />

      {/* Availability */}
      <fieldset className="space-y-2">
        <legend className="text-sm font-bold">Ketersediaan</legend>
        <label className="flex items-center gap-2.5 text-sm font-medium text-foreground/85">
          <input
            type="checkbox"
            checked={Boolean(query.inStock)}
            onChange={(e) => update({ inStock: e.target.checked || undefined })}
            className="h-4 w-4 rounded accent-primary"
          />
          Stok tersedia
        </label>
        <label className="flex items-center gap-2.5 text-sm font-medium text-foreground/85">
          <input
            type="checkbox"
            checked={Boolean(query.freeShipping)}
            onChange={(e) => update({ freeShipping: e.target.checked || undefined })}
            className="h-4 w-4 rounded accent-primary"
          />
          Gratis ongkir
        </label>
      </fieldset>
    </div>
  );
}

function FilterRow({ active, onClick, label, icon }: { active: boolean; onClick: () => void; label: string; icon?: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors",
        active ? "bg-primary/10 text-primary" : "text-foreground/80 hover:bg-muted",
      )}
    >
      {icon}
      <span className="flex-1 truncate">{label}</span>
      {active && <X className="h-3.5 w-3.5 shrink-0" />}
    </button>
  );
}

function FilterChip({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <Badge variant="soft-primary" className="gap-1.5 py-1.5 pl-3 pr-2 text-xs">
      {label}
      <button onClick={onRemove} aria-label={`Hapus filter ${label}`} className="rounded-full p-0.5 transition-colors hover:bg-primary/20">
        <X className="h-3 w-3" />
      </button>
    </Badge>
  );
}
