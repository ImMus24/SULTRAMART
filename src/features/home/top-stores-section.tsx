"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { BadgeCheck, Eye, MapPin, Store as StoreIcon, Users } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { useTopStores } from "@/features/products/hooks";
import { PlaceholderArt } from "@/components/shared/placeholder-art";
import { RatingStars } from "@/components/shared/rating";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { formatNumber } from "@/lib/format";

export function TopStoresSection() {
  const { data: stores, isLoading } = useTopStores();

  return (
    <section className="bg-muted/30 py-16" aria-label="UMKM terbaik">
      <div className="container-x">
        <SectionHeading
          eyebrow="UMKM Unggulan"
          title="Toko UMKM Terbaik Sultra"
          description="Pengrajin, petani, dan nelayan terverifikasi dengan kualitas terbaik."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {isLoading
            ? Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-72 animate-pulse rounded-2xl bg-card" style={{ border: "1px solid var(--border)" }} />
              ))
            : (stores ?? []).map((store, i) => (
                <motion.article
                  key={store.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07, duration: 0.4 }}
                  whileHover={{ y: -6 }}
                  className="group overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-shadow hover:shadow-lift"
                >
                  {/* Cover */}
                  <div className="relative h-28 overflow-hidden">
                    <PlaceholderArt category="store" variant="store" className="h-full w-full" label={store.name} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  </div>

                  <div className="relative -mt-10 px-5 pb-5">
                    {/* Logo */}
                    <div className="flex items-end justify-between">
                      <span className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl border-4 border-card bg-gradient-to-br from-primary/20 to-accent/20 shadow-lift">
                        <StoreIcon className="h-8 w-8 text-primary" />
                      </span>
                      {store.verified && (
                        <BadgeCheck className="h-6 w-6 text-accent" aria-label="Terverifikasi" />
                      )}
                    </div>

                    <h3 className="mt-3 font-heading text-lg font-bold">{store.name}</h3>
                    <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
                      <MapPin className="h-3 w-3" /> {store.city}, Sulawesi Tenggara
                    </p>

                    <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
                      <RatingStars rating={store.rating} size={14} showValue />
                      <span className="flex items-center gap-1">
                        <Users className="h-3 w-3" /> {formatNumber(store.followers)} pengikut
                      </span>
                    </div>

                    <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{store.description}</p>

                    <p className="mt-2 flex items-center gap-1 text-xs font-semibold text-primary">
                      <Eye className="h-3 w-3" /> {formatNumber(store.productsSold)}+ produk terjual
                    </p>

                    <div className="mt-4">
                      <Button size="sm" variant="outline-primary" fullWidth asChild>
                        <Link href={`/umkm/${store.slug}`}>Kunjungi Toko</Link>
                      </Button>
                    </div>
                  </div>
                </motion.article>
              ))}
        </div>
      </div>
    </section>
  );
}
