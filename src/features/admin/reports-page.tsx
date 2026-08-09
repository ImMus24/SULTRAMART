"use client";

import { FileBarChart, Download, TrendingUp, TrendingDown } from "lucide-react";
import { RevenueChart, SalesBarChart, CategoryPieChart } from "@/features/seller/charts";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

const KPIS = [
  { label: "GMV Kotor", value: "Rp 4,2 M", trend: "+12,7%", up: true },
  { label: "Komisi Platform", value: "Rp 210 jt", trend: "+11,2%", up: true },
  { label: "Transaksi Sukses", value: "48.210", trend: "+9,4%", up: true },
  { label: "Retur / Komplain", value: "312", trend: "-2,1%", up: false },
];

export function AdminReportsPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="flex items-center gap-2 font-heading text-2xl font-extrabold tracking-tight">
            <FileBarChart className="h-6 w-6 text-primary" /> Laporan
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">Kinerja finansial dan operasional bulan Ini.</p>
        </div>
        <Button variant="outline" onClick={() => toast.success("Laporan diekspor (demo)")}>
          <Download className="h-4 w-4" /> Ekspor Laporan
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {KPIS.map((kpi) => (
          <div key={kpi.label} className="rounded-2xl border border-border bg-card p-5 shadow-soft">
            <div className="flex items-start justify-between">
              <p className="text-sm text-muted-foreground">{kpi.label}</p>
              <Badge variant={kpi.up ? "success" : "destructive"} className="gap-1">
                {kpi.up ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />} {kpi.trend}
              </Badge>
            </div>
            <p className="mt-2 font-heading text-2xl font-extrabold tracking-tight">{kpi.value}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <RevenueChart />
        <CategoryPieChart />
        <SalesBarChart />
        <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
          <h3 className="mb-4 font-heading text-base font-bold">Ringkasan Operasional</h3>
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between"><dt className="text-muted-foreground">Pesanan baru</dt><dd className="font-bold">1.240</dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">Pesanan diproses</dt><dd className="font-bold">986</dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">Pesanan dikirim</dt><dd className="font-bold">1.102</dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">Pesanan selesai</dt><dd className="font-bold">1.318</dd></div>
            <div className="flex justify-between text-destructive"><dt>Komplain terbuka</dt><dd className="font-bold">32</dd></div>
          </dl>
        </div>
      </div>
    </div>
  );
}
