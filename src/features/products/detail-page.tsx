"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  BadgeCheck,
  Heart,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  Share2,
  ShoppingCart,
  Truck,
  Zap,
  ShieldCheck,
  Store as StoreIcon,
} from "lucide-react";
import { toast } from "sonner";
import { useProduct, useRelatedProducts } from "@/features/products/hooks";
import { useCartStore, useWishlistStore } from "@/store";
import { trackRecentlyViewed } from "@/hooks/use-recently-viewed";
import { PlaceholderArt } from "@/components/shared/placeholder-art";
import { RatingStars } from "@/components/shared/rating";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { ProductCard } from "@/components/product/product-card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatCurrency, formatNumber } from "@/lib/format";
import type { Product } from "@/types";

export function ProductDetailPage() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug ?? "";
  const { data: product, isLoading } = useProduct(slug);
  const { data: related } = useRelatedProducts(product?.id ?? "");

  if (isLoading || !product) {
    return (
      <div className="container-x grid gap-8 py-10 lg:grid-cols-2">
        <Skeleton className="aspect-square rounded-2xl" />
        <div className="space-y-4">
          <Skeleton className="h-8 w-3/4" />
          <Skeleton className="h-6 w-1/2" />
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-12 w-full" />
        </div>
      </div>
    );
  }

  return <ProductDetailView product={product} related={related ?? []} />;
}

function ProductDetailView({ product, related }: { product: Product; related: Product[] }) {
  const [qty, setQty] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  const addToCart = useCartStore((s) => s.addItem);
  const wishlist = useWishlistStore();

  useEffect(() => {
    trackRecentlyViewed(product.id);
  }, [product.id]);

  const isWishlisted = wishlist.ids.includes(product.id);
  const gallery = product.gallery?.length
    ? product.gallery
    : [{ src: product.image, alt: product.name }];

  function toggleWish() {
    wishlist.toggle(product.id);
    toast.success(isWishlisted ? "Dihapus dari wishlist" : "Ditambahkan ke wishlist");
  }

  function addToCartNow() {
    addToCart(product.id, qty);
    toast.success(`${qty} ${product.name} masuk keranjang`);
  }

  function share() {
    if (navigator.share) {
      navigator.share({ title: product.name, url: window.location.href }).catch(() => undefined);
    } else {
      navigator.clipboard?.writeText(window.location.href).then(() => toast.success("Link produk disalin"));
    }
  }

  return (
    <div className="container-x py-8">
      <Breadcrumb className="mb-6">
        <BreadcrumbList>
          <BreadcrumbItem><BreadcrumbLink href="/">Beranda</BreadcrumbLink></BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem><BreadcrumbLink href="/produk">Produk</BreadcrumbLink></BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem className="line-clamp-1 max-w-56">{product.name}</BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
            <div className="relative aspect-square">
              <PlaceholderArt category={product.categoryId} variant="product" className="h-full w-full" label={product.name} />
            </div>
            {product.discount && (
              <Badge variant="destructive" className="absolute left-4 top-4 text-sm shadow-sm">
                -{product.discount}%
              </Badge>
            )}
            <button
              onClick={share}
              aria-label="Bagikan produk"
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-foreground shadow-sm backdrop-blur transition-colors hover:text-primary"
            >
              <Share2 className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-3 flex gap-3 overflow-x-auto scrollbar-none">
            {gallery.map((img, i) => (
              <button
                key={img.src + i}
                onClick={() => setActiveImage(i)}
                aria-label={`Lihat gambar ${i + 1}`}
                className={`h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition-all ${
                  i === activeImage ? "border-primary shadow-glow" : "border-border opacity-70 hover:opacity-100"
                }`}
              >
                <PlaceholderArt category={product.categoryId} className="h-full w-full" />
              </button>
            ))}
          </div>
        </div>

        <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }} className="flex flex-col gap-5">
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <Badge variant="soft-primary">{product.region}</Badge>
              {product.isVerified && (
                <Badge variant="soft-amber" className="gap-1">
                  <BadgeCheck className="h-3 w-3" /> UMKM Terverifikasi
                </Badge>
              )}
              {product.freeShipping && (
                <Badge variant="success" className="gap-1">
                  <Truck className="h-3 w-3" /> Gratis Ongkir
                </Badge>
              )}
            </div>
            <h1 className="font-heading text-2xl font-extrabold tracking-tight sm:text-3xl">{product.name}</h1>
            <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
              <RatingStars rating={product.rating} showValue />
              <span>{formatNumber(product.reviewCount)} ulasan</span>
              <span aria-hidden className="text-border">|</span>
              <span className="flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" /> {product.region}, {product.province}
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
            <div className="flex flex-wrap items-end gap-3">
              <p className="font-heading text-3xl font-extrabold text-primary">{formatCurrency(product.price)}</p>
              {product.originalPrice && (
                <p className="text-lg text-muted-foreground line-through">{formatCurrency(product.originalPrice)}</p>
              )}
            </div>
            <div className="mt-2 flex items-center gap-4 text-xs text-muted-foreground">
              <span>💜 Terjual {formatNumber(product.soldCount)}+</span>
              <span>
                <Zap className="mr-0.5 inline h-3.5 w-3.5 text-secondary" /> Stok {product.stock}
              </span>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <div className="flex items-center rounded-xl border border-input">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Kurangi jumlah" className="flex h-11 w-11 items-center justify-center rounded-l-xl hover:bg-muted">
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-12 text-center font-bold" aria-live="polite">{qty}</span>
                <button onClick={() => setQty((q) => Math.min(product.stock, q + 1))} aria-label="Tambah jumlah" className="flex h-11 w-11 items-center justify-center rounded-r-xl hover:bg-muted">
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <Button variant="outline-primary" size="icon-lg" onClick={toggleWish} aria-label={isWishlisted ? "Hapus dari wishlist" : "Tambah wishlist"}>
                <Heart className={isWishlisted ? "fill-red-500 text-red-500" : ""} />
              </Button>
              <Button variant="outline-primary" onClick={addToCartNow}>
                <ShoppingCart className="h-4 w-4" /> Keranjang
              </Button>
              <Button variant="gradient" className="flex-1">
                <Zap className="h-4 w-4" /> Beli Sekarang
              </Button>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-4 shadow-soft">
            <div className="flex items-center gap-3">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/15 to-accent/15">
                <StoreIcon className="h-7 w-7 text-primary" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-1.5 font-bold">
                  Toko SultraMart {product.isVerified && <BadgeCheck className="h-4 w-4 text-accent" aria-label="Terverifikasi" />}
                </p>
                <p className="text-xs text-muted-foreground">{product.region} · ⭐ {product.rating.toFixed(1)}</p>
              </div>
              <Button size="sm" variant="outline">
                <MessageCircle className="h-4 w-4" /> Chat
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 text-center text-xs font-semibold text-muted-foreground">
            <div className="rounded-xl bg-muted/60 p-3">
              <ShieldCheck className="mx-auto mb-1 h-5 w-5 text-accent" /> Pembayaran Aman
            </div>
            <div className="rounded-xl bg-muted/60 p-3">
              <Truck className="mx-auto mb-1 h-5 w-5 text-primary" /> Kirim ke Seluruh Indonesia
            </div>
            <div className="rounded-xl bg-muted/60 p-3">
              <BadgeCheck className="mx-auto mb-1 h-5 w-5 text-secondary" /> Dijamin Autentik
            </div>
          </div>
        </motion.div>
      </div>

      <div className="mt-12">
        <Tabs defaultValue="deskripsi">
          <TabsList>
            <TabsTrigger value="deskripsi">Deskripsi</TabsTrigger>
            <TabsTrigger value="spesifikasi">Spesifikasi</TabsTrigger>
            <TabsTrigger value="ulasan">Ulasan ({formatNumber(product.reviewCount)})</TabsTrigger>
          </TabsList>
          <TabsContent value="deskripsi" className="rounded-2xl border border-border bg-card p-6 shadow-soft">
            <p className="leading-relaxed text-foreground/85">{product.description}</p>
          </TabsContent>
          <TabsContent value="spesifikasi" className="rounded-2xl border border-border bg-card p-6 shadow-soft">
            <SpecTable product={product} />
          </TabsContent>
          <TabsContent value="ulasan" className="rounded-2xl border border-border bg-card p-6 shadow-soft">
            <ReviewSummary rating={product.rating} count={product.reviewCount} />
          </TabsContent>
        </Tabs>
      </div>

      {related.length > 0 && (
        <div className="mt-14">
          <h2 className="mb-6 font-heading text-2xl font-extrabold tracking-tight">Produk Serupa</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {related.slice(0, 4).map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function SpecTable({ product }: { product: Product }) {
  const specs = product.specifications?.length
    ? product.specifications
    : [
        { label: "Berat", value: "± 250 g" },
        { label: "Asal", value: `${product.region}, Sulawesi Tenggara` },
        { label: "Kategori", value: product.categoryId },
        { label: "Kualitas", value: "Premium / Grade A" },
      ];
  return (
    <dl className="divide-y divide-border">
      {specs.map((s) => (
        <div key={s.label} className="grid grid-cols-3 gap-4 py-3">
          <dt className="font-semibold text-muted-foreground">{s.label}</dt>
          <dd className="col-span-2 text-foreground/90">{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function ReviewSummary({ rating, count }: { rating: number; count: number }) {
  return (
    <div className="flex items-center gap-6">
      <div className="text-center">
        <p className="font-heading text-5xl font-extrabold text-primary">{rating.toFixed(1)}</p>
        <RatingStars rating={rating} className="mt-2 justify-center" showValue={false} />
        <p className="mt-1 text-xs text-muted-foreground">{formatNumber(count)} ulasan</p>
      </div>
      <div className="h-24 w-px bg-border" aria-hidden />
      <div className="flex-1 space-y-1.5">
        {[5, 4, 3, 2, 1].map((star) => (
          <div key={star} className="flex items-center gap-2 text-xs">
            <span className="w-8 font-semibold">{star} ⭐</span>
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
              <div className="h-full rounded-full bg-amber-400" style={{ width: `${80 - star * 8}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
