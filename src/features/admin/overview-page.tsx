"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Users, Store, Package, ShoppingBag, Banknote, TrendingUp, ArrowRight } from "lucide-react";
import { SalesBarChart, CategoryPieChart } from "@/features/seller/charts";
import { RevenueChart } from "@/features/seller/charts";
import { Badge } from "@/components/ui/badge";
import { formatCurrencyCompact } from "@/lib/format";

const STATS = [
  { label: "Total Pengguna", value: "156.400", trend: "+4.2%", icon: Users, color: "from-primary to-sky-500" },
  { label: "UMKM Aktif", value: "3.512", trend: "+6.1%", icon: Store, color: "from-accent to-emerald-600" },
  { label: "Total Produk", value: "25.890", trend: "+3.8%", icon: Package, color: "from-secondary to-amber-500" },
  { label: "Pesanan Bulan Ini", value: "48.210", trend: "+9.4%", icon: ShoppingBag, color: "from-violet-500 to-purple-600" },
  { label: "GMV Bulan Ini", value: "Rp 4,2 M", trend: "+12.7%", icon: Banknote, color: "from-rose-500 to-pink-600" },
];

const RECENT_STORES = [
  { name: "Tenun Kendari", city: "Kendari", status: "Terverifikasi", verified: true },
  { name: "Kolaka Rasa", city: "Kolaka", status: "Terverifikasi", verified: true },
  { name: "Muna Alam", city: "Muna", status: "Menunggu Verifikasi", verified: false },
  { name: "Malaka Kreatif", city: "Muna", status: "Menunggu Verifikasi", verified: false },
];

export function AdminOverviewPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card p-6 shadow-soft sm:p-8">
        <div>
          <h1 className="font-heading text-2xl font-extrabold tracking-tight sm:text-3xl">
            Ringkasan Eksekutif 📊
          </h1>
          <p className="mt-2 max-w-lg text-sm text-muted-foreground">
            Platform tumbuh sehat. Pertahankan dukungan untuk UMKM Sulawesi Tenggara.
          </p>
        </div>
        <Link
          href="/admin/laporan"
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground shadow-glow transition-colors hover:bg-primary/90"
        >
          Lihat Laporan <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {STATS.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05, duration: 0.3 }}
            className="rounded-2xl border border-border bg-card p-5 shadow-soft"
          >
            <div className="flex items-start justify-between">
              <span className={`inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${stat.color} text-white shadow-sm`}>
                <stat.icon className="h-5 w-5" />
              </span>
              <span className="flex items-center gap-0.5 rounded-full bg-accent/10 px-2 py-0.5 text-[11px] font-bold text-accent">
                <TrendingUp className="h-3 w-3" /> {stat.trend}
              </span>
            </div>
            <p className="mt-3 font-heading text-lg font-extrabold tracking-tight">{stat.value}</p>
            <p className="text-xs text-muted-foreground">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <RevenueChart />
        <div className="space-y-6">
          <SalesBarChart />
          <CategoryPieChart />
        </div>
      </div>

      {/* Store verification queue */}
      <div className="rounded-2xl border border-border bg-card shadow-soft">
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <h2 className="font-heading text-lg font-bold">Antrean Verifikasi UMKM</h2>
          <Link href="/admin/umkm" className="text-sm font-bold text-primary hover:underline">
            Kelola
          </Link>
        </div>
        <div className="divide-y divide-border">
          {RECENT_STORES.map((store) => (
            <div key={store.name} className="flex items-center justify-between gap-4 px-6 py-3.5">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-accent/15">
                  <Store className="h-4 w-4 text-primary" />
                </span>
                <div>
                  <p className="text-sm font-bold">{store.name}</p>
                  <p className="text-xs text-muted-foreground">{store.city}</p>
                </div>
              </div>
              <Badge variant={store.verified ? "success" : "warning"}>{store.status}</Badge>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
