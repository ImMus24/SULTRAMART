"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, ShoppingCart, Eye, MapPin, BadgeCheck, Zap, Truck } from "lucide-react";
import { toast } from "sonner";
import type { Product } from "@/types";
import { cn } from "@/lib/utils";
import { formatCurrency } from "@/lib/format";
import { useWishlistStore, useCartStore } from "@/store";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { RatingStars } from "@/components/shared/rating";
import { ProductImage } from "@/components/product/product-image";

interface ProductCardProps {
  product: Product;
  className?: string;
  index?: number;
  showQuickActions?: boolean;
}

export function ProductCard({ product, className, index = 0, showQuickActions = true }: ProductCardProps) {
  const wishlist = useWishlistStore();
  const addToCart = useCartStore((s) => s.addItem);
  const isWishlisted = wishlist.ids.includes(product.id);

  function toggleWish(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    wishlist.toggle(product.id);
    toast.success(isWishlisted ? "Dihapus dari wishlist" : "Ditambahkan ke wishlist", { position: "bottom-right" });
  }

  function quickAdd(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product.id);
    toast.success(`${product.name} masuk keranjang`, { position: "bottom-right" });
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.4), ease: "easeOut" }}
      whileHover={{ y: -6 }}
      className={cn("group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-shadow hover:shadow-lift", className)}
    >
      <Link href={`/produk/${product.slug}`} className="flex flex-1 flex-col" aria-label={product.name}>
        {/* Image */}
        <div className="relative overflow-hidden">
          <ProductImage src={product.image} alt={product.name} className="aspect-square" />

          {/* Discount badge */}
          {product.discount ? (
            <Badge variant="destructive" className="absolute left-3 top-3 shadow-sm">
              -{product.discount}%
            </Badge>
          ) : product.isFlashSale ? (
            <Badge variant="gradient" className="absolute left-3 top-3 shadow-sm">
              <Zap className="h-3 w-3" /> Flash Sale
            </Badge>
          ) : null}

          {product.freeShipping && (
            <Badge variant="success" className="absolute bottom-3 left-3 gap-1 shadow-sm">
              <Truck className="h-3 w-3" /> Gratis Ongkir
            </Badge>
          )}

          {/* Wishlist */}
          <button
            onClick={toggleWish}
            aria-label={isWishlisted ? "Hapus dari wishlist" : "Tambah ke wishlist"}
            className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-muted-foreground shadow-sm backdrop-blur transition-all hover:scale-110 hover:text-destructive dark:bg-card/90"
          >
            <Heart className={cn("h-4 w-4", isWishlisted && "fill-red-500 text-red-500")} />
          </button>

          {/* Quick actions on hover */}
          {showQuickActions && (
            <div className="absolute inset-x-3 bottom-3 flex translate-y-3 gap-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              <Button size="sm" className="flex-1 bg-white/95 text-foreground shadow hover:bg-white" onClick={quickAdd}>
                <ShoppingCart className="h-3.5 w-3.5" /> Keranjang
              </Button>
              <Button size="sm" variant="secondary" className="bg-primary text-white shadow" onClick={quickAdd}>
                Beli
              </Button>
              <Button size="icon-sm" variant="outline" className="bg-white/95 shadow" aria-label="Lihat cepat">
                <Eye className="h-3.5 w-3.5" />
              </Button>
            </div>
          )}
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col gap-1.5 p-4">
          <div className="flex items-center justify-between gap-2">
            <p className="truncate text-xs font-semibold text-primary">
              {product.region}
            </p>
            <RatingStars rating={product.rating} size={14} showValue={false} />
          </div>

          <h3 className="line-clamp-2 font-heading text-[15px] font-bold leading-snug">
            {product.name}
          </h3>

          <p className="flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin className="h-3 w-3" /> {product.region}, {product.province}
          </p>

          <div className="mt-1 flex items-end justify-between gap-2">
            <div>
              <p className="font-heading text-lg font-extrabold text-primary">{formatCurrency(product.price)}</p>
              {product.originalPrice && (
                <p className="text-xs text-muted-foreground line-through">{formatCurrency(product.originalPrice)}</p>
              )}
            </div>
            <Badge variant="soft-primary" className="gap-1">
              <BadgeCheck className="h-3 w-3" /> {product.isVerified ? "Terverifikasi" : "UMKM"}
            </Badge>
          </div>

          <p className="mt-auto flex items-center gap-1 text-xs text-muted-foreground">
            Terjual <span className="font-semibold text-foreground">{product.soldCount.toLocaleString("id-ID")}</span>+
            <span aria-hidden className="mx-1">·</span>
            {product.reviewCount.toLocaleString("id-ID")} ulasan
          </p>
        </div>
      </Link>
    </motion.article>
  );
}
