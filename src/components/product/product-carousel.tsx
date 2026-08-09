"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination, A11y } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Product } from "@/types";
import { ProductCard } from "@/components/product/product-card";
import { Skeleton } from "@/components/ui/skeleton";

// Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

interface ProductCarouselProps {
  products?: Product[];
  loading?: boolean;
  variant?: "default" | "flash-sale";
  uniqueId: string;
}

export function ProductCarousel({ products, loading, variant = "default", uniqueId }: ProductCarouselProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="aspect-[3/4] rounded-2xl" />
        ))}
      </div>
    );
  }

  if (!products?.length) return null;

  return (
    <div className="relative">
      <Swiper
        modules={[Autoplay, Navigation, Pagination, A11y]}
        spaceBetween={16}
        slidesPerView={1.2}
        breakpoints={{
          480: { slidesPerView: 2 },
          768: { slidesPerView: 3 },
          1024: { slidesPerView: 4 },
          1280: { slidesPerView: variant === "flash-sale" ? 5 : 4.5 },
        }}
        navigation={{
          prevEl: `#${uniqueId}-prev`,
          nextEl: `#${uniqueId}-next`,
        }}
        pagination={{ clickable: true, el: `#${uniqueId}-pagination` }}
        autoplay={{ delay: 4200, disableOnInteraction: false, pauseOnMouseEnter: true }}
        loop={products.length > 4}
        a11y={{
          prevSlideMessage: "Sebelumnya",
          nextSlideMessage: "Berikutnya",
        }}
        className="!overflow-visible !pb-12"
      >
        {products.map((p, i) => (
          <SwiperSlide key={p.id} className="!h-auto">
            <ProductCard product={p} index={i} />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Navigation buttons */}
      <button
        id={`${uniqueId}-prev`}
        type="button"
        aria-label="Produk sebelumnya"
        className="absolute -left-4 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-lift transition-all hover:border-primary/40 hover:text-primary md:flex"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        id={`${uniqueId}-next`}
        type="button"
        aria-label="Produk berikutnya"
        className="absolute -right-4 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-lift transition-all hover:border-primary/40 hover:text-primary md:flex"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      <div id={`${uniqueId}-pagination`} className="swiper-pagination-custom !bottom-0" />
    </div>
  );
}
