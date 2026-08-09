"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Package, ChevronRight } from "lucide-react";
import { MOCK_ALL } from "@/lib/mock/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { OrderStatusBadge } from "@/components/orders/order-status-badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatCurrency, formatDateTime } from "@/lib/format";

const TABS = ["semua", "pending", "paid", "processed", "shipped", "delivered", "cancelled"] as const;

export function SellerOrdersPage() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("semua");
  const [search, setSearch] = useState("");

  const orders = MOCK_ALL.orders.filter((o) => {
    const inTab = tab === "semua" || o.status === tab;
    const q = search.toLowerCase();
    const inSearch = !q || o.orderNumber.toLowerCase().includes(q) || o.items.some((i) => i.name.toLowerCase().includes(q));
    return inTab && inSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-extrabold tracking-tight">Pesanan Masuk</h1>
          <p className="mt-1 text-sm text-muted-foreground">{orders.length} pesanan</p>
        </div>
        <Input placeholder="Cari nomor pesanan / produk..." value={search} onChange={(e) => setSearch(e.target.value)} className="max-w-xs" aria-label="Cari pesanan" />
      </div>

      <Tabs value={tab} onValueChange={(v) => setTab(v as (typeof TABS)[number])}>
        <TabsList className="w-full justify-start overflow-x-auto">
          {TABS.map((t) => (
            <TabsTrigger key={t} value={t} className="capitalize">{t}</TabsTrigger>
          ))}
        </TabsList>
        <TabsContent value={tab} className="mt-4">
          <div className="space-y-3">
            {orders.map((order, i) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card p-4 shadow-soft"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-accent/15">
                    <Package className="h-5 w-5 text-primary" />
                  </span>
                  <div>
                    <p className="text-sm font-bold">{order.orderNumber}</p>
                    <p className="text-xs text-muted-foreground">
                      {order.items[0]?.storeName} · {order.items.length} produk · {formatDateTime(order.createdAt)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <p className="font-bold">{formatCurrency(order.total)}</p>
                  <OrderStatusBadge status={order.status} />
                  <Button size="sm" variant="outline">
                    Proses <ChevronRight className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </motion.div>
            ))}
            {orders.length === 0 && (
              <p className="rounded-2xl border border-dashed border-border py-12 text-center text-muted-foreground">
                Tidak ada pesanan pada kategori ini.
              </p>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
