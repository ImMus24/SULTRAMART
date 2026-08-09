"use client";

import Link from "next/link";
import { Heart, ShoppingCart, Trash2, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { useWishlistStore, useCartStore } from "@/store";
import { MOCK_ALL } from "@/lib/mock/data";
import { ProductImage } from "@/components/product/product-image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/shared/empty-state";
import { RatingStars } from "@/components/shared/rating";
import { formatCurrency } from "@/lib/format";

export function WishlistPage() {
  const { ids, toggle, clear } = useWishlistStore();
  const addToCart = useCartStore((s) => s.addItem);

  const products = MOCK_ALL.products.filter((p) => ids.includes(p.id));

  function moveToCart(id: string) {
    addToCart(id);
    toggle(id);
    toast.success("Produk dipindahkan ke keranjang");
  }

  if (products.length === 0) {
    return (
      <div className="container-x py-16">
        <EmptyState
          icon={Heart}
          title="Wishlist masih kosong"
          description="Simpan produk favoritmu dengan menekan ikon hati pada produk."
          actionLabel="Mulai Belanja"
          actionHref="/produk"
        />
      </div>
    );
  }

  return (
    <div className="container-x py-10">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-extrabold tracking-tight sm:text-3xl">
            Wishlist Saya
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">{products.length} produk tersimpan</p>
        </div>
        <Button variant="ghost" size="sm" onClick={clear} className="text-destructive hover:text-destructive">
          <Trash2 className="h-4 w-4" /> Hapus Semua
        </Button>
      </div>

      <motion.ul layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {products.map((p) => (
            <motion.li
              key={p.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft"
            >
              <div className="flex gap-4 p-4">
                <Link href={`/produk/${p.slug}`} className="relative shrink-0">
                  <ProductImage src={p.image} alt={p.name} className="h-24 w-24 rounded-xl" />
                  {p.discount && (
                    <Badge variant="destructive" className="absolute -left-1 -top-1 text-[10px]">
                      -{p.discount}%
                    </Badge>
                  )}
                </Link>
                <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                  <Link href={`/produk/${p.slug}`}>
                    <h2 className="line-clamp-2 font-heading text-sm font-bold leading-snug hover:text-primary">
                      {p.name}
                    </h2>
                  </Link>
                  <RatingStars rating={p.rating} size={13} showValue />
                  <p className="font-heading text-base font-extrabold text-primary">
                    {formatCurrency(p.price)}
                  </p>
                  <div className="mt-auto flex gap-2">
                    <Button size="sm" onClick={() => moveToCart(p.id)}>
                      <ShoppingCart className="h-3.5 w-3.5" /> Keranjang
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => toggle(p.id)} aria-label="Hapus dari wishlist">
                      <Heart className="fill-red-500 text-red-500" />
                    </Button>
                  </div>
                </div>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <div className="mt-10 text-center">
        <Button size="lg" asChild>
          <Link href="/produk">
            Lanjut Belanja <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
