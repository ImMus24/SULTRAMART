"use client";

import { FileBarChart, Users, MapPin, TrendingUp } from "lucide-react";
import { RevenueChart, SalesBarChart, CategoryPieChart } from "@/features/seller/charts";
import { ChartCard } from "@/components/charts/chart-card";
import { MOCK_ALL } from "@/lib/mock/data";

export function AdminAnalyticsPage() {
  const totalProducts = MOCK_ALL.products.length;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-2xl font-extrabold tracking-tight">Analitik Platform</h1>
        <p className="mt-1 text-sm text-muted-foreground">Pertumbuhan pengguna, UMKM, dan transaksi.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <RevenueChart />
        <SalesBarChart />
        <CategoryPieChart />
        <ChartCard title="Pertumbuhan Pengguna" subtitle="Akun baru per bulan">
          <div className="flex h-56 items-center justify-center rounded-xl border border-dashed border-border bg-muted/30">
            <div className="text-center">
              <Users className="mx-auto mb-2 h-8 w-8 text-primary" />
              <p className="font-heading text-2xl font-extrabold">156.400</p>
              <p className="text-sm text-muted-foreground">Total pengguna terdaftar</p>
            </div>
          </div>
        </ChartCard>
      </div>

      {/* Regional summary */}
      <ChartCard title="Distribusi UMKM per Wilayah" subtitle="Kabupaten/kota di Sulawesi Tenggara">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {MOCK_ALL.regions.map((region) => (
            <div key={region.id} className="flex items-center justify-between rounded-xl border border-border bg-muted/30 px-4 py-3">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                <span className="text-sm font-semibold">{region.name}</span>
              </div>
              <span className="text-xs text-muted-foreground">{region.umkmCount.toLocaleString("id-ID")} UMKM</span>
            </div>
          ))}
        </div>
      </ChartCard>

      <div className="flex items-center gap-2 rounded-2xl border border-accent/30 bg-accent/5 p-4 text-sm text-muted-foreground">
        <TrendingUp className="h-5 w-5 shrink-0 text-accent" />
        <p>
          Pertumbuhan platform +12% bulan ini. {totalProducts} produk dari {MOCK_ALL.stores.length} toko contoh aktif di demo.
        </p>
      </div>
    </div>
  );
}
