"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { useRegions } from "@/features/products/hooks";
import { PlaceholderArt } from "@/components/shared/placeholder-art";
import { Skeleton } from "@/components/ui/skeleton";

export function RegionsSection() {
  const { data: regions, isLoading } = useRegions();

  return (
    <section className="container-x py-16" aria-label="Produk berdasarkan daerah">
      <SectionHeading
        eyebrow="Produk per Daerah"
        title="Dari Seluruh Penjuru Sultra"
        description="Temukan produk khas dari 17 kabupaten/kota di Sulawesi Tenggara."
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {isLoading
          ? Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} className="h-64 rounded-2xl" />)
          : (regions ?? []).map((region, i) => (
              <motion.div
                key={region.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.4 }}
                whileHover={{ y: -6 }}
              >
                <Link
                  href={`/produk?wilayah=${region.slug}`}
                  className="group relative block h-64 overflow-hidden rounded-2xl shadow-soft transition-shadow hover:shadow-lift"
                >
                  <PlaceholderArt category="region" variant="region" className="h-full w-full transition-transform duration-500 group-hover:scale-105" label={region.name} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />

                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <h3 className="flex items-center gap-1.5 font-heading text-lg font-bold text-white">
                      <MapPin className="h-4 w-4 text-secondary" /> {region.name}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-white/85">
                      {region.umkmCount.toLocaleString("id-ID")} UMKM · {region.productCount.toLocaleString("id-ID")} produk
                    </p>
                    <p className="mt-1 truncate text-[11px] text-white/70">
                      {region.popularProducts.join(" · ")}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
      </div>
    </section>
  );
}
