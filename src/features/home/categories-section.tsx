"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { useCategories } from "@/features/products/hooks";

export function CategoriesSection() {
  const { data: categories, isLoading } = useCategories();

  return (
    <section className="container-100 py-16" aria-label="Kategori produk">
      <SectionHeading
        eyebrow="Kategori"
        title="Jelajahi Kategori Pilihan"
        description="Dari kuliner hingga kerajinan tangan, semua produk adalah karya asli UMKM Sulawesi Tenggara."
      />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {isLoading
          ? Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="h-28 animate-pulse rounded-2xl bg-muted" />
            ))
          : (categories ?? []).map((cat, i) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.35 }}
                whileHover={{ y: -6 }}
              >
                <Link
                  href={`/produk?kategori=${cat.slug}`}
                  className="group flex h-full flex-col items-center gap-3 rounded-2xl border border-border bg-card p-6 text-center shadow-soft transition-shadow hover:shadow-lift"
                >
                  <span
                    className="flex h-16 w-16 items-center justify-center rounded-2xl text-3xl shadow-inner transition-transform group-hover:scale-110"
                    style={{ backgroundColor: `${cat.color}1A` }}
                    aria-hidden
                  >
                    {cat.icon}
                  </span>
                  <div>
                    <h3 className="font-heading text-base font-bold">{cat.name}</h3>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {cat.productCount.toLocaleString("id-ID")} produk
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
      </div>

      <div className="mt-8 text-center">
        <Link
          href="/kategori"
          className="inline-flex items-center gap-2 text-sm font-bold text-primary transition-colors hover:gap-3"
        >
          Lihat Semua Kategori <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
