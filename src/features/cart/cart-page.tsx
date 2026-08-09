"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Minus, Plus, ShoppingCart, Tag, Trash2, Truck } from "lucide-react";
import { toast } from "sonner";
import { useCartStore } from "@/store";
import { MOCK_ALL } from "@/lib/mock/data";
import { ProductImage } from "@/components/product/product-image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/shared/empty-state";
import { formatCurrency } from "@/lib/format";

const SHIPPING_FLAT = 15000;
const FREE_SHIPPING_MIN = 200000;

export function CartPage() {
  const { items, removeItem, updateQty, clearCart, couponCode, applyCoupon } = useCartStore();

  const cartRows = items
    .map((item) => {
      const product = MOCK_ALL.products.find((p) => p.id === item.productId);
      return product ? { item, product } : null;
    })
    .filter((r): r is { item: (typeof items)[number]; product: (typeof MOCK_ALL.products)[number] } => Boolean(r));

  const subtotal = cartRows.reduce((sum, { item, product }) => sum + product.price * item.qty, 0);
  const coupon = couponCode ? MOCK_ALL.coupons.find((c) => c.code === couponCode) : undefined;
  const discount = coupon
    ? coupon.type === "percent"
      ? Math.min(Math.round((subtotal * coupon.value) / 100), coupon.maxDiscount ?? Infinity)
      : Math.min(coupon.value, subtotal)
    : 0;
  const freeShipping = subtotal >= FREE_SHIPPING_MIN;
  const shipping = subtotal === 0 ? 0 : freeShipping ? 0 : SHIPPING_FLAT;
  const total = subtotal - discount + shipping;

  if (items.length === 0) {
    return (
      <div className="container-x py-16">
        <EmptyState
          icon={ShoppingCart}
          title="Keranjang belanja kosong"
          description="Ayo isi keranjangmu dengan produk UMKM terbaik dari Sulawesi Tenggara."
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
          <h1 className="font-heading text-2xl font-extrabold tracking-tight sm:text-3xl">Keranjang Belanja</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {items.reduce((a, i) => a + i.qty, 0)} item · {cartRows.length} produk
          </p>
        </div>
        <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive" onClick={() => { clearCart(); toast.success("Keranjang dikosongkan"); }}>
          <Trash2 className="h-4 w-4" /> Kosongkan
        </Button>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_22rem]">
        {/* Items */}
        <div className="space-y-4">
          <AnimatePresence mode="popLayout">
            {cartRows.map(({ item, product }) => (
              <motion.div
                key={item.productId + (item.variantLabel ?? "")}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.25 }}
                className="flex gap-4 rounded-2xl border border-border bg-card p-4 shadow-soft"
              >
                <Link href={`/produk/${product.slug}`} className="shrink-0">
                  <ProductImage src={product.image} alt={product.name} className="h-24 w-24 rounded-xl" />
                </Link>
                <div className="flex min-w-0 flex-1 flex-col gap-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <Link href={`/produk/${product.slug}`} className="block">
                        <h2 className="line-clamp-2 font-heading text-sm font-bold leading-snug hover:text-primary">
                          {product.name}
                        </h2>
                      </Link>
                      <p className="mt-1 text-xs text-muted-foreground">{product.region}</p>
                    </div>
                    <button onClick={() => removeItem(item.productId, item.variantLabel)} aria-label="Hapus item" className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center rounded-xl border border-input">
                      <button onClick={() => updateQty(item.productId, item.qty - 1, item.variantLabel)} aria-label="Kurangi jumlah" className="flex h-9 w-9 items-center justify-center rounded-l-xl hover:bg-muted">
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-10 text-center text-sm font-bold" aria-live="polite">{item.qty}</span>
                      <button onClick={() => updateQty(item.productId, item.qty + 1, item.variantLabel)} aria-label="Tambah jumlah" className="flex h-9 w-9 items-center justify-center rounded-r-xl hover:bg-muted">
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className="text-right">
                      <p className="font-heading text-base font-extrabold text-primary">{formatCurrency(product.price * item.qty)}</p>
                      {product.originalPrice && (
                        <p className="text-xs text-muted-foreground line-through">{formatCurrency(product.originalPrice * item.qty)}</p>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Summary */}
        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          {/* Coupon */}
          <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
            <h2 className="mb-3 flex items-center gap-2 font-heading text-sm font-bold">
              <Tag className="h-4 w-4 text-primary" /> Kupon & Voucher
            </h2>
            {coupon ? (
              <div className="flex items-center justify-between rounded-xl border border-accent/30 bg-accent/5 px-4 py-3">
                <p className="font-bold text-accent">{coupon.code}</p>
                <button onClick={() => applyCoupon(null)} className="text-xs font-semibold text-destructive">Hapus</button>
              </div>
            ) : (
              <div className="flex flex-wrap gap-2">
                {MOCK_ALL.coupons.slice(0, 2).map((c) => (
                  <button
                    key={c.id}
                    onClick={() => { applyCoupon(c.code); toast.success(`Kupon ${c.code} diterapkan`); }}
                    className="rounded-full border border-dashed border-primary/40 bg-primary/5 px-3 py-1.5 text-xs font-bold text-primary transition-colors hover:bg-primary/10"
                  >
                    {c.code}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Order summary */}
          <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
            <h2 className="mb-4 font-heading text-sm font-bold">Ringkasan Belanja</h2>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Subtotal</dt>
                <dd className="font-semibold">{formatCurrency(subtotal)}</dd>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-accent">
                  <dt>Diskon kupon</dt>
                  <dd className="font-semibold">-{formatCurrency(discount)}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="flex items-center gap-1 text-muted-foreground">
                  <Truck className="h-3.5 w-3.5" /> Ongkir
                </dt>
                <dd className={freeShipping ? "font-bold text-accent" : "font-semibold"}>
                  {freeShipping ? "Gratis" : formatCurrency(shipping)}
                </dd>
              </div>
              {!freeShipping && subtotal > 0 && (
                <p className="rounded-lg bg-muted/50 px-3 py-2 text-xs text-muted-foreground">
                  Belanja {formatCurrency(FREE_SHIPPING_MIN - subtotal)} lagi untuk gratis ongkir 🚚
                </p>
              )}
            </dl>
            <div className="my-4 border-t border-dashed border-border" />
            <div className="flex justify-between text-base font-bold">
              <span>Total</span>
              <span className="font-heading text-xl text-primary">{formatCurrency(total)}</span>
            </div>
            <Button size="lg" fullWidth asChild className="mt-5">
              <Link href="/checkout">
                Checkout <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <p className="mt-3 text-center text-xs text-muted-foreground">
              Dengan checkout, kamu setuju dengan Syarat & Ketentuan SultraMart.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
