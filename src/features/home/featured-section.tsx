"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { ProductCarousel } from "@/components/product/product-carousel";
import { useFeaturedProducts } from "@/features/products/hooks";

export function FeaturedSection() {
  const { data: products, isLoading } = useFeaturedProducts();

  return (
    <section className="container-x py-16" aria-label="Produk unggulan">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          align="left"
          eyebrow="Produk Unggulan"
          title="Pilihan Terbaik Minggu Ini"
          description="Produk terlaris dan terbaik dari UMKM Sulawesi Tenggara."
          className="mb-0"
        />
        <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <Link
            href="/produk"
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-bold text-foreground shadow-soft transition-colors hover:border-primary/40 hover:text-primary"
          >
            Lihat Semua <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>

      <ProductCarousel products={products} loading={isLoading} uniqueId="featured" />
    </section>
  );
}
