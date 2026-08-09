"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Package, ChevronRight, Download, Truck } from "lucide-react";
import { MOCK_ALL } from "@/lib/mock/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/shared/empty-state";
import { OrderStatusBadge } from "@/components/orders/order-status-badge";
import { formatCurrency, formatDateTime } from "@/lib/format";
import type { OrderStatus } from "@/types";

const STATUS_COLORS: Record<OrderStatus, string> = {
  pending: "bg-warning/10 text-warning",
  paid: "bg-info/10 text-info",
  processed: "bg-primary/10 text-primary",
  shipped: "bg-primary/10 text-primary",
  delivered: "bg-success/10 text-success",
  completed: "bg-success/10 text-success",
  cancelled: "bg-destructive/10 text-destructive",
};

const STATUS_LABELS: Record<OrderStatus, string> = {
  pending: "Menunggu Pembayaran",
  paid: "Dibayar",
  processed: "Dikemas",
  shipped: "Dikirim",
  delivered: "Terkirim",
  completed: "Selesai",
  cancelled: "Dibatalkan",
};

export function OrderHistoryPage() {
  const orders = MOCK_ALL.orders;

  if (!orders.length) {
    return (
      <div className="container-x py-16">
        <EmptyState
          icon={Package}
          title="Belum ada pesanan"
          description="Pesanan yang kamu buat akan muncul di sini."
          actionLabel="Mulai Belanja"
          actionHref="/produk"
        />
      </div>
    );
  }

  return (
    <div className="container-x py-10">
      <div className="mb-8">
        <h1 className="font-heading text-2xl font-extrabold tracking-tight sm:text-3xl">Pesanan Saya</h1>
        <p className="mt-1 text-sm text-muted-foreground">Kelola dan lacak semua pesananmu.</p>
      </div>

      <div className="space-y-5">
        {orders.map((order, i) => (
          <motion.article
            key={order.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05, duration: 0.3 }}
            className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft"
          >
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-muted/30 px-5 py-3">
              <div className="flex items-center gap-4 text-sm">
                <span className="font-bold">{order.orderNumber}</span>
                <span className="text-muted-foreground">{formatDateTime(order.createdAt)}</span>
              </div>
              <div className="flex items-center gap-3">
                <OrderStatusBadge status={order.status} />
                {order.status === "shipped" && order.trackingNumber && (
                  <span className="flex items-center gap-1 text-xs font-semibold text-primary">
                    <Truck className="h-3.5 w-3.5" /> {order.trackingNumber}
                  </span>
                )}
              </div>
            </div>

            {/* Items */}
            <div className="divide-y divide-border">
              {order.items.map((item) => (
                <div key={item.productId} className="flex items-center gap-4 px-5 py-4">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-accent/15 font-heading text-sm font-extrabold text-primary">
                    {item.name.slice(0, 2).toUpperCase()}
                  </span>
                  <div className="min-w-0 flex-1">
                    <Link href={`/produk/${item.productId}`} className="block truncate text-sm font-bold hover:text-primary">
                      {item.name}
                    </Link>
                    <p className="text-xs text-muted-foreground">
                      {item.storeName} · {item.qty} pcs × {formatCurrency(item.price)}
                    </p>
                  </div>
                  <p className="font-bold">{formatCurrency(item.price * item.qty)}</p>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-muted/20 px-5 py-3">
              <p className="text-sm">
                Total: <span className="font-heading text-base font-extrabold text-primary">{formatCurrency(order.total)}</span>
              </p>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" asChild>
                  <Link href={`/pesanan/${order.id}`}>
                    Lihat Detail <ChevronRight className="h-3.5 w-3.5" />
                  </Link>
                </Button>
                <Button size="sm" variant="outline-primary" asChild>
                  <Link href={`/pesanan/${order.id}/invoice`}>
                    <Download className="h-3.5 w-3.5" /> Invoice
                  </Link>
                </Button>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
