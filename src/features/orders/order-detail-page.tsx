"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { Check, Circle, MapPin, Package, Truck, Home, PackageCheck, X } from "lucide-react";
import { MOCK_ALL } from "@/lib/mock/data";
import { OrderStatusBadge } from "@/components/orders/order-status-badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/shared/empty-state";
import { formatCurrency, formatDateTime } from "@/lib/format";
import type { OrderStatus } from "@/types";

const STEP_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  pending: Package,
  paid: Check,
  processed: PackageCheck,
  shipped: Truck,
  delivered: Home,
  completed: Check,
  cancelled: X,
};

export function OrderDetailPage() {
  const params = useParams<{ id: string }>();
  const order = MOCK_ALL.orders.find((o) => o.id === params?.id);

  if (!order) {
    return (
      <div className="container-x py-16">
        <EmptyState icon={Package} title="Pesanan tidak ditemukan" actionLabel="Kembali ke Pesanan" actionHref="/pesanan" />
      </div>
    );
  }

  return (
    <div className="container-x py-10">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link href="/pesanan" className="text-sm font-bold text-primary hover:underline">
            ← Kembali ke pesanan
          </Link>
          <h1 className="mt-2 font-heading text-2xl font-extrabold tracking-tight sm:text-3xl">
            Pesanan {order.orderNumber}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">Dibuat {formatDateTime(order.createdAt)}</p>
        </div>
        <OrderStatusBadge status={order.status} />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_20rem]">
        {/* Left column */}
        <div className="space-y-6">
          {/* Tracking timeline */}
          <section className="rounded-2xl border border-border bg-card p-6 shadow-soft" aria-label="Lacak pesanan">
            <h2 className="mb-6 flex items-center gap-2 font-heading text-lg font-bold">
              <Truck className="h-5 w-5 text-primary" /> Lacak Pesanan
            </h2>
            <ol className="relative space-y-6">
              {order.timeline.map((t, i) => {
                const isLast = i === order.timeline.length - 1;
                const Icon = STEP_ICONS[t.status] ?? Circle;
                const isDone = i < order.timeline.length - 1 || order.status !== "cancelled";
                return (
                  <li key={`${t.status}-${i}`} className="relative flex gap-4">
                    {!isLast && <span className="absolute left-[15px] top-9 h-[calc(100%-1.25rem)] w-0.5 bg-border" aria-hidden />}
                    <span
                      className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 ${
                        isDone
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border bg-muted text-muted-foreground"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="pb-1">
                      <p className={`font-bold ${isDone ? "text-foreground" : "text-muted-foreground"}`}>{t.label}</p>
                      <p className="text-xs text-muted-foreground">{formatDateTime(t.date)}</p>
                      {t.description && <p className="mt-1 text-sm text-muted-foreground">{t.description}</p>}
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>

          {/* Items */}
          <section className="rounded-2xl border border-border bg-card p-6 shadow-soft" aria-label="Item pesanan">
            <h2 className="mb-4 font-heading text-lg font-bold">Produk Dipesan</h2>
            <div className="divide-y divide-border">
              {order.items.map((item) => (
                <div key={item.productId} className="flex items-center gap-4 py-3">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-accent/15 font-heading text-sm font-extrabold text-primary">
                    {item.name.slice(0, 2).toUpperCase()}
                  </span>
                  <div className="min-w-0 flex-1">
                    <Link href={`/produk/${item.productId}`} className="block truncate text-sm font-bold hover:text-primary">
                      {item.name}
                    </Link>
                    <p className="text-xs text-muted-foreground">{item.storeName} · {item.qty} pcs</p>
                  </div>
                  <p className="font-bold">{formatCurrency(item.price * item.qty)}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right column */}
        <aside className="space-y-6">
          {/* Address */}
          <section className="rounded-2xl border border-border bg-card p-6 shadow-soft" aria-label="Alamat pengiriman">
            <h2 className="mb-3 flex items-center gap-2 font-heading text-sm font-bold">
              <MapPin className="h-4 w-4 text-primary" /> Alamat Pengiriman
            </h2>
            <p className="text-sm font-bold">{order.address.recipientName}</p>
            <p className="text-sm text-muted-foreground">{order.address.phone}</p>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              {order.address.detail}, {order.address.district}, {order.address.city}, {order.address.province} {order.address.postalCode}
            </p>
          </section>

          {/* Payment summary */}
          <section className="rounded-2xl border border-border bg-card p-6 shadow-soft" aria-label="Ringkasan pembayaran">
            <h2 className="mb-4 font-heading text-sm font-bold">Ringkasan Pembayaran</h2>
            <dl className="space-y-2.5 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Subtotal</dt>
                <dd className="font-semibold">{formatCurrency(order.subtotal)}</dd>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-accent">
                  <dt>Diskon</dt>
                  <dd className="font-semibold">-{formatCurrency(order.discount)}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Ongkir</dt>
                <dd className="font-semibold">{formatCurrency(order.shippingCost)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Pembayaran</dt>
                <dd className="font-semibold capitalize">{order.paymentMethod}</dd>
              </div>
              <div className="flex justify-between border-t border-dashed border-border pt-3 text-base font-bold">
                <dt>Total</dt>
                <dd className="font-heading text-lg text-primary">{formatCurrency(order.total)}</dd>
              </div>
            </dl>
            <Button variant="outline-primary" fullWidth className="mt-5" asChild>
              <Link href={`/pesanan/${order.id}/invoice`}>Lihat Invoice</Link>
            </Button>
          </section>
        </aside>
      </div>
    </div>
  );
}
