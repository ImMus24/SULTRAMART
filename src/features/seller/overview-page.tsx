"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Banknote, Package, PackageCheck, Star, Users } from "lucide-react";
import { RevenueChart } from "./charts";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/format";

const STATS = [
  { label: "Pendapatan Bulan Ini", value: "Rp 22,7 jt", trend: "+17%", icon: Banknote, color: "from-primary to-sky-500", up: true },
  { label: "Pesanan Bulan Ini", value: "710", trend: "+12%", icon: PackageCheck, color: "from-accent to-emerald-600", up: true },
  { label: "Produk Aktif", value: "48", trend: "+3", icon: Package, color: "from-secondary to-amber-500", up: true },
  { label: "Rating Toko", value: "4.9", trend: "+0.2", icon: Star, color: "from-violet-500 to-purple-600", up: true },
];

const RECENT_ORDERS = [
  { id: "SM-2025-0088", customer: "Ani Rahmawati", product: "Kain Tenun Tolaki Sutra", total: 285000, status: "Dikirim" },
  { id: "SM-2025-0087", customer: "Budi Santoso", product: "Kacang Berendel Khas Bau-Bau", total: 50000, status: "Selesai" },
  { id: "SM-2025-0086", customer: "Citra Lestari", product: "Kopi Bahari Buton", total: 104000, status: "Dikemas" },
  { id: "SM-2025-0085", customer: "Dewi Kusuma", product: "Madu Hutan Muna", total: 135000, status: "Menunggu" },
];

export function SellerOverviewPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card p-6 shadow-soft sm:p-8">
        <div>
          <h1 className="font-heading text-2xl font-extrabold tracking-tight sm:text-3xl">
            Selamat datang kembali, Penjual! 👋
          </h1>
          <p className="mt-2 max-w-lg text-sm text-muted-foreground">
            Toko kamu berkinerja baik minggu ini. Pertahankan momentumnya!
          </p>
        </div>
        <div className="flex gap-3">
          <Button asChild>
            <Link href="/seller/produk">+ Tambah Produk</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/seller/analitik">
              Lihat Analitik <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {STATS.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06, duration: 0.3 }}
            className="rounded-2xl border border-border bg-card p-5 shadow-soft"
          >
            <div className="flex items-start justify-between">
              <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${stat.color} text-white shadow-sm`}>
                <stat.icon className="h-5 w-5" />
              </span>
              <span className="rounded-full bg-accent/10 px-2 py-0.5 text-xs font-bold text-accent">{stat.trend}</span>
            </div>
            <p className="mt-3 font-heading text-xl font-extrabold tracking-tight">{stat.value}</p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Revenue chart */}
      <RevenueChart />

      {/* Recent orders */}
      <div className="rounded-2xl border border-border bg-card shadow-soft">
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <h2 className="font-heading text-lg font-bold">Pesanan Terbaru</h2>
          <Link href="/seller/pesanan" className="text-sm font-bold text-primary hover:underline">
            Lihat Semua
          </Link>
        </div>
        <div className="divide-y divide-border">
          {RECENT_ORDERS.map((order) => (
            <div key={order.id} className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 transition-colors hover:bg-muted/40">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-accent/15">
                  <Users className="h-4 w-4 text-primary" />
                </span>
                <div>
                  <p className="text-sm font-bold">{order.customer}</p>
                  <p className="text-xs text-muted-foreground">{order.product}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-bold">{formatCurrency(order.total)}</span>
                <Badge variant={order.status === "Dikirim" ? "info" : order.status === "Selesai" ? "success" : order.status === "Dikemas" ? "default" : "warning"}>
                  {order.status}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
