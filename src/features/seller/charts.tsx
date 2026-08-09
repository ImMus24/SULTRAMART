"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ChartCard } from "@/components/charts/chart-card";
import { formatCurrencyCompact } from "@/lib/format";

export const REVENUE_DATA = [
  { month: "Jan", revenue: 8.4, orders: 320 },
  { month: "Feb", revenue: 9.1, orders: 350 },
  { month: "Mar", revenue: 11.2, orders: 410 },
  { month: "Apr", revenue: 10.5, orders: 390 },
  { month: "Mei", revenue: 12.8, orders: 450 },
  { month: "Jun", revenue: 13.9, orders: 480 },
  { month: "Jul", revenue: 15.2, orders: 520 },
  { month: "Agu", revenue: 14.6, orders: 500 },
  { month: "Sep", revenue: 16.1, orders: 540 },
  { month: "Okt", revenue: 17.8, orders: 580 },
  { month: "Nov", revenue: 19.4, orders: 620 },
  { month: "Des", revenue: 22.7, orders: 710 },
];

export const CATEGORY_DATA = [
  { name: "Kuliner", value: 42, color: "#0B5ED7" },
  { name: "Fashion", value: 24, color: "#FFC107" },
  { name: "Kerajinan", value: 18, color: "#22C55E" },
  { name: "Lainnya", value: 16, color: "#8B5CF6" },
];

export const DAILY_DATA = [
  { day: "Sen", visitors: 1200, orders: 86 },
  { day: "Sel", visitors: 1400, orders: 98 },
  { day: "Rab", visitors: 1100, orders: 82 },
  { day: "Kam", visitors: 1500, orders: 110 },
  { day: "Jum", visitors: 1800, orders: 132 },
  { day: "Sab", visitors: 2400, orders: 180 },
  { day: "Min", visitors: 2100, orders: 150 },
];

export function RevenueChart() {
  return (
    <ChartCard
      title="Pendapatan Bulanan"
      subtitle="Dalam juta Rupiah (Rp jt)"
      action={
        <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-bold text-accent">↑ 17% YoY</span>
      }
      className="flex-1"
    >
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={REVENUE_DATA} margin={{ top: 4, right: 8, bottom: 0, left: -16 }}>
            <defs>
              <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0B5ED7" stopOpacity={0.32} />
                <stop offset="100%" stopColor="#0B5ED7" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 12, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}jt`} />
            <Tooltip
              contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", fontSize: 12 }}
              formatter={(value) => [`Rp ${value} jt`, "Pendapatan"]}
            />
            <Area type="monotone" dataKey="revenue" stroke="#0B5ED7" strokeWidth={2.5} fill="url(#revenueFill)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  );
}

export function SalesBarChart() {
  return (
    <ChartCard title="Penjualan 7 Hari Terakhir" subtitle="Jumlah pesanan per hari">
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={DAILY_DATA} margin={{ top: 4, right: 8, bottom: 0, left: -20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
            <XAxis dataKey="day" tick={{ fontSize: 12, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 12, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", fontSize: 12 }} />
            <Bar dataKey="orders" fill="#0B5ED7" radius={[6, 6, 0, 0]} maxBarSize={36} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  );
}

export function CategoryPieChart() {
  return (
    <ChartCard title="Penjualan per Kategori" subtitle="Distribusi kategori produk">
      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={CATEGORY_DATA} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={48} outerRadius={76} paddingAngle={3}>
              {CATEGORY_DATA.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", fontSize: 12 }} formatter={(v) => [`${v}%`, "Porsi"]} />
            <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  );
}

export function VisitorsOrdersChart() {
  return (
    <ChartCard title="Traffic Pengunjung vs Pesanan" subtitle="Performa toko mingguan">
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={DAILY_DATA} margin={{ top: 4, right: 8, bottom: 0, left: -20 }}>
            <defs>
              <linearGradient id="visitorsFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#22C55E" stopOpacity={0.28} />
                <stop offset="100%" stopColor="#22C55E" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
            <XAxis dataKey="day" tick={{ fontSize: 12, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 12, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", fontSize: 12 }} />
            <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
            <Area type="monotone" dataKey="visitors" name="Pengunjung" stroke="#22C55E" strokeWidth={2.5} fill="url(#visitorsFill)" />
            <Area type="monotone" dataKey="orders" name="Pesanan" stroke="#0B5ED7" strokeWidth={2.5} fill="transparent" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  );
}

export { formatCurrencyCompact };
