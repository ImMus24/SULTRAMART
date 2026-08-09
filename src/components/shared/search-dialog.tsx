"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Search, X, TrendingUp, Clock } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useSearchStore } from "@/store";
import { useDebouncedValue } from "@/hooks/use-debounce";
import { mockDb } from "@/lib/mock/db";
import { formatCurrency } from "@/lib/format";
import type { Product } from "@/types";
import { Skeleton } from "@/components/ui/skeleton";

const POPULAR_SEARCHES = ["Tenun", "Kopi Buton", "Rumput laut", "Madu Muna", "Kacang Berendel", "Oleh-oleh Sultra"];

export function SearchDialog() {
  const router = useRouter();
  const isOpen = useSearchStore((s) => s.isOpen);
  const openSearch = useSearchStore((s) => s.openSearch);
  const closeSearch = useSearchStore((s) => s.closeSearch);
  const query = useSearchStore((s) => s.query);
  const setQuery = useSearchStore((s) => s.setQuery);
  const recentSearches = useSearchStore((s) => s.recentSearches);
  const addRecent = useSearchStore((s) => s.addRecent);

  const [results, setResults] = useState<Product[] | null>(null);
  const [loading, setLoading] = useState(false);
  const debounced = useDebouncedValue(query, 300);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (isOpen) closeSearch();
        else openSearch();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, openSearch, closeSearch]);

  useEffect(() => {
    if (isOpen) setTimeout(() => inputRef.current?.focus(), 60);
  }, [isOpen]);

  useEffect(() => {
    const q = debounced.trim();
    if (!q) {
      setResults(null);
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    mockDb.searchProducts(q).then((r) => {
      if (!cancelled) {
        setResults(r);
        setLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [debounced]);

  function submit() {
    if (!query.trim()) return;
    addRecent(query);
    closeSearch();
    router.push(`/produk?q=${encodeURIComponent(query.trim())}`);
  }

  return (
    <Dialog open={isOpen} onOpenChange={(v) => (v ? openSearch() : closeSearch())}>
      <DialogContent className="max-w-2xl p-0 sm:rounded-2xl">
        <DialogHeader className="sr-only">
          <DialogTitle>Cari Produk</DialogTitle>
          <DialogDescription>Temukan produk UMKM terbaik dari Sulawesi Tenggara.</DialogDescription>
        </DialogHeader>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
          className="flex items-center gap-2 border-b border-border px-4"
        >
          <Search className="h-5 w-5 shrink-0 text-muted-foreground" />
          <Input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari tenun, kopi, rumput laut..."
            className="h-14 border-0 bg-transparent text-base shadow-none focus-visible:ring-0"
            aria-label="Cari produk"
          />
          <Button type="submit" size="sm">
            Cari
          </Button>
        </form>

        <div className="max-h-[22rem] overflow-y-auto p-4">
          {!query.trim() && (
            <>
              {recentSearches.length > 0 && (
                <div className="mb-4">
                  <p className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    <Clock className="h-3.5 w-3.5" /> Pencarian Terakhir
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {recentSearches.map((r) => (
                      <button
                        key={r}
                        onClick={() => setQuery(r)}
                        className="rounded-full border border-border bg-muted/50 px-3 py-1.5 text-sm transition-colors hover:border-primary/40 hover:text-primary"
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <p className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                <TrendingUp className="h-3.5 w-3.5" /> Populer Saat Ini
              </p>
              <div className="flex flex-wrap gap-2">
                {POPULAR_SEARCHES.map((s) => (
                  <button
                    key={s}
                    onClick={() => setQuery(s)}
                    className="rounded-full border border-primary/15 bg-primary/5 px-3 py-1.5 text-sm font-medium text-primary transition-colors hover:bg-primary/10"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </>
          )}

          {query.trim() && loading && (
            <div className="space-y-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-14 w-full" />
              ))}
            </div>
          )}

          {query.trim() && !loading && results && (
            results.length === 0 ? (
              <div className="flex flex-col items-center gap-3 py-8 text-center">
                <Search className="h-8 w-8 text-muted-foreground" aria-hidden />
                <p className="font-semibold">Tidak ditemukan untuk “{query}”</p>
                <p className="text-sm text-muted-foreground">Coba kata kunci lain, misalnya “tenun” atau “kopi”.</p>
              </div>
            ) : (
              <ul className="divide-y divide-border">
                {results.map((p) => (
                  <li key={p.id}>
                    <button
                      onClick={() => {
                        addRecent(query);
                        closeSearch();
                        router.push(`/produk/${p.slug}`);
                      }}
                      className="flex w-full items-center gap-3 rounded-xl px-2 py-3 text-left transition-colors hover:bg-muted"
                    >
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-primary/15 to-accent/15 text-base font-bold text-primary" aria-hidden>
                        {p.name.slice(0, 1)}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold">{p.name}</span>
                        <span className="block text-xs text-muted-foreground">
                          {p.region} · {p.categoryId}
                        </span>
                      </span>
                      <span className="shrink-0 text-sm font-bold text-primary">{formatCurrency(p.price)}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
