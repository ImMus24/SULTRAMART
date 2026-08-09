"use client";

import { motion } from "framer-motion";
import { TrendingUp, MousePointerClick, Users, Repeat } from "lucide-react";
import { RevenueChart, SalesBarChart, CategoryPieChart, VisitorsOrdersChart } from "./charts";

const METRICS = [
  { label: "Konversi", value: "4,2%", trend: "+0,4%", icon: TrendingUp, color: "from-primary to-sky-500" },
  { label: "Klik Produk", value: "8.540", trend: "+18%", icon: MousePointerClick, color: "from-accent to-emerald-600" },
  { label: "Pengunjung", value: "12.380", trend: "+9%", icon: Users, color: "from-secondary to-amber-500" },
  { label: "Pembeli Baru", value: "342", trend: "+22%", icon: Repeat, color: "from-violet-500 to-purple-600" },
];

export function SellerAnalyticsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-2xl font-extrabold tracking-tight">Analitik & Grafik</h1>
        <p className="mt-1 text-sm text-muted-foreground">Pantau performa toko dan ambil keputusan berdasarkan data.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {METRICS.map((m, i) => (
          <motion.div
            key={m.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06, duration: 0.3 }}
            className="rounded-2xl border border-border bg-card p-5 shadow-soft"
          >
            <div className="flex items-start justify-between">
              <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${m.color} text-white shadow-sm`}>
                <m.icon className="h-5 w-5" />
              </span>
              <span className="rounded-full bg-accent/10 px-2 py-0.5 text-xs font-bold text-accent">{m.trend}</span>
            </div>
            <p className="mt-3 font-heading text-2xl font-extrabold tracking-tight">{m.value}</p>
            <p className="text-sm text-muted-foreground">{m.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <RevenueChart />
        <CategoryPieChart />
        <SalesBarChart />
        <VisitorsOrdersChart />
      </div>
    </div>
  );
}
