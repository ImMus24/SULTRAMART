"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, TrendingUp } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { ProductCard } from "@/components/product/product-card";
import { usePopularProducts } from "@/features/products/hooks";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";

export function PopularSection() {
  const { data: products, isLoading } = usePopularProducts();

  return (
    <section className="bg-muted/30 py-16" aria-label="Produk populer">
      <div className="container-x">
        <SectionHeading
          eyebrow="Paling Populer"
          title={
            <span className="flex items-center justify-center gap-2">
              <TrendingUp className="h-8 w-8 text-primary" /> Produk Paling Laris
            </span>
          }
          description="Favorit pembeli, dengan rating tertinggi dan ulasan terbanyak."
        />
        <h2 className="sr-only">Produk Paling Laris</h2>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {isLoading
            ? Array.from({ length: 10 }).map((_, i) => <Skeleton key={i} className="aspect-[3/4] rounded-2xl" />)
            : (products ?? []).slice(0, 10).map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>

        <div className="mt-10 text-center">
          <Button size="lg" variant="outline-primary" asChild>
            <Link href="/produk">Jelajahi Semua Produk <ArrowRight className="h-4 w-4" /></Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
