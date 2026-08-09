"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Package, Wallet, Star, Heart } from "lucide-react";
import { MOCK_ALL } from "@/lib/mock/data";
import { OrderStatusBadge } from "@/components/orders/order-status-badge";
import { formatCurrency } from "@/lib/format";
import { useUserStore } from "@/store";
import { useWishlistStore } from "@/store";

export function BuyerOverviewPage() {
  const user = useUserStore((s) => s.user);
  const wishlistCount = useWishlistStore((s) => s.ids.length);
  const orders = MOCK_ALL.orders;
  const totalSpent = orders.reduce((sum, o) => sum + o.total, 0);

  const stats = [
    { label: "Total Pesanan", value: String(orders.length), icon: Package, color: "from-primary to-sky-500" },
    { label: "Total Belanja", value: formatCurrency(totalSpent), icon: Wallet, color: "from-accent to-emerald-600" },
    { label: "Ulasan Diberikan", value: "4", icon: Star, color: "from-secondary to-amber-500" },
    { label: "Wishlist", value: String(wishlistCount), icon: Heart, color: "from-violet-500 to-purple-600" },
  ];

  return (
    <div className="space-y-8">
      {/* Greeting */}
      <div className="rounded-2xl border border-border bg-card p-6 shadow-soft sm:p-8">
        <h1 className="font-heading text-2xl font-extrabold tracking-tight sm:text-3xl">
          Halo, {user?.name?.split(" ")[0] ?? "Pembeli"}! 👋
        </h1>
        <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
          Terima kasih telah mendukung UMKM Sulawesi Tenggara. Lanjutkan belanja dan temukan produk baru setiap minggu.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/produk" className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground shadow-glow transition-colors hover:bg-primary/90">
            Cari Produk <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/pesanan" className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-5 py-2.5 text-sm font-bold transition-colors hover:border-primary/40 hover:text-primary">
            Lihat Pesanan
          </Link>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06, duration: 0.3 }}
            className="rounded-2xl border border-border bg-card p-5 shadow-soft"
          >
            <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${stat.color} text-white shadow-sm`}>
              <stat.icon className="h-5 w-5" />
            </span>
            <p className="mt-3 font-heading text-2xl font-extrabold tracking-tight">{stat.value}</p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Recent orders */}
      <div className="rounded-2xl border border-border bg-card shadow-soft">
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <h2 className="font-heading text-lg font-bold">Pesanan Terbaru</h2>
          <Link href="/pesanan" className="text-sm font-bold text-primary hover:underline">
            Lihat Semua
          </Link>
        </div>
        <div className="divide-y divide-border">
          {orders.slice(0, 3).map((order) => (
            <Link key={order.id} href={`/pesanan/${order.id}`} className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 transition-colors hover:bg-muted/40">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-accent/15 text-sm">
                  📦
                </span>
                <div>
                  <p className="text-sm font-bold">{order.orderNumber}</p>
                  <p className="text-xs text-muted-foreground">{order.items[0]?.name}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-bold">{formatCurrency(order.total)}</span>
                <OrderStatusBadge status={order.status} />
              </div>
            </Link>
          ))}
          {orders.length === 0 && (
            <p className="px-6 py-8 text-center text-sm text-muted-foreground">Belum ada pesanan.</p>
          )}
        </div>
      </div>
    </div>
  );
}
