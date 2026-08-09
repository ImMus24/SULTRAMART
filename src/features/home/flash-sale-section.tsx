"use client";

import { motion } from "framer-motion";
import { Zap, Flame } from "lucide-react";
import { useFlashSaleProducts } from "@/features/products/hooks";
import { ProductCarousel } from "@/components/product/product-carousel";
import { useFlashSaleCountdown } from "@/hooks/use-countdown";
import { cn } from "@/lib/utils";

function TimeBox({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 text-xl font-extrabold text-white backdrop-blur-sm">
        {String(value).padStart(2, "0")}
      </span>
      <span className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-white/80">{label}</span>
    </div>
  );
}

export function FlashSaleSection() {
  const { data: products, isLoading } = useFlashSaleProducts();
  const { hours, minutes, seconds, isExpired } = useFlashSaleCountdown();

  return (
    <section className="container-x py-8" aria-label="Flash sale">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-red-600 via-rose-600 to-orange-500 p-6 shadow-lift sm:p-8"
      >
        {/* decor */}
        <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
        <div aria-hidden className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-yellow-300/20 blur-2xl" />

        <div className="relative">
          <div className="mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">
                <Zap className="h-6 w-6 text-yellow-300" />
              </span>
              <div>
                <h2 className={cn("flex items-center gap-2 font-heading text-2xl font-extrabold text-white sm:text-3xl")}>
                  <Flame className="h-6 w-6" /> Flash Sale
                </h2>
                <p className="text-sm text-white/80">Diskon hingga 50% • Hari ini saja</p>
              </div>
            </div>

            {!isExpired && (
              <div className="flex items-center gap-2">
                <span className="mr-1 text-xs font-bold uppercase tracking-wider text-white/85">Berakhir dalam</span>
                <TimeBox value={hours} label="Jam" />
                <span className="text-lg font-bold text-white/60">:</span>
                <TimeBox value={minutes} label="Menit" />
                <span className="text-lg font-bold text-white/60">:</span>
                <TimeBox value={seconds} label="Detik" />
              </div>
            )}
          </div>

          <ProductCarousel products={products} loading={isLoading} variant="flash-sale" uniqueId="flashsale" />
        </div>
      </motion.div>
    </section>
  );
}
