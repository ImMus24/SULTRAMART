"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Search, ArrowRight, Sparkles, Store, MapPin, ShoppingBag, BadgeCheck, Lock, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSearchStore } from "@/store";
import { PlaceholderArt } from "@/components/shared/placeholder-art";

const POPULAR = ["Tenun Tolaki", "Kopi Buton", "Rumput Laut", "Madu Muna"];

export function HeroSection() {
  const openSearch = useSearchStore((s) => s.openSearch);

  return (
    <section className="relative overflow-hidden bg-hero-mesh" aria-label="Hero">
      {/* decorative blobs */}
      <div aria-hidden className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-primary/15 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -right-24 top-24 h-80 w-80 rounded-full bg-secondary/20 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-accent/15 blur-3xl" />

      <div className="container-x relative grid min-h-[32rem] items-center gap-10 py-16 lg:grid-cols-2 lg:py-20">
        {/* Left copy */}
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex flex-col items-start gap-5"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white/60 px-4 py-1.5 text-xs font-bold text-primary shadow-sm backdrop-blur">
            <Sparkles className="h-3.5 w-3.5" /> Marketplace UMKM #1 Sulawesi Tenggara
          </span>

          <h1 className="font-heading text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl xl:text-[3.5rem]">
            Temukan Produk UMKM Terbaik{" "}
            <span className="text-gradient-gold">Sulawesi Tenggara</span>
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Dukung UMKM lokal dengan berbelanja produk berkualitas langsung dari pengrajin,
            petani, nelayan, dan pelaku usaha terbaik.
          </p>

          <div className="flex flex-wrap gap-3">
            <Button size="lg" asChild className="shadow-glow">
              <Link href="/produk">
                Belanja Sekarang <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline-primary" asChild>
              <Link href="/umkm/daftar">Daftar Sebagai UMKM</Link>
            </Button>
          </div>

          {/* Floating search box */}
          <div className="mt-4 w-full max-w-xl rounded-2xl border border-border/60 bg-white/80 p-2 shadow-lift backdrop-blur dark:bg-card/80">
            <button
              onClick={openSearch}
              className="flex w-full items-center gap-3 rounded-xl bg-background px-4 py-3.5 text-left text-sm text-muted-foreground transition-colors hover:border-primary/40"
              aria-label="Cari produk"
            >
              <Search className="h-4 w-4 text-primary" />
              <span className="flex-1">Cari produk UMKM favoritmu...</span>
              <kbd className="rounded-md border border-border bg-card px-1.5 py-0.5 text-[10px] font-semibold">⌘K</kbd>
            </button>
            <div className="flex flex-wrap items-center gap-2 px-3 pb-2 pt-3">
              <span className="text-xs font-semibold text-muted-foreground">Populer:</span>
              {POPULAR.map((k) => (
                <button
                  key={k}
                  onClick={() => {
                    openSearch();
                    useSearchStore.getState().setQuery(k);
                  }}
                  className="rounded-full border border-border bg-muted/40 px-3 py-1 text-xs font-medium transition-colors hover:border-primary/40 hover:text-primary"
                >
                  {k}
                </button>
              ))}
            </div>
          </div>

          {/* Trust stats inline */}
          <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5"><BadgeCheck className="h-4 w-4 text-accent" /> UMKM Terverifikasi</span>
            <span className="flex items-center gap-1.5"><Lock className="h-4 w-4 text-accent" /> Pembayaran Aman</span>
            <span className="flex items-center gap-1.5"><Truck className="h-4 w-4 text-accent" /> Gratis Ongkir</span>
          </div>
        </motion.div>

        {/* Right visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
          className="relative hidden lg:block"
        >
          <div className="relative overflow-hidden rounded-3xl shadow-2xl">
            <PlaceholderArt category="hero" variant="product" className="aspect-[4/3]" label="UMKM Sulawesi Tenggara" />
          </div>

          {/* Floating product cards */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-8 top-10 flex items-center gap-3 rounded-2xl border border-border bg-white/90 p-3 shadow-lift backdrop-blur dark:bg-card/90"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent text-white">
              <ShoppingBag className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs font-bold">25.000+</p>
              <p className="text-[10px] text-muted-foreground">Produk UMKM</p>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
            className="absolute -right-6 bottom-16 flex items-center gap-3 rounded-2xl border border-border bg-white/90 p-3 shadow-lift backdrop-blur dark:bg-card/90"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary/20 text-amber-600">
              <MapPin className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs font-bold">17 Kab/Kota</p>
              <p className="text-[10px] text-muted-foreground">Seluruh Sultra</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
