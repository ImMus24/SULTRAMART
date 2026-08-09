"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { AlertTriangle, CheckCircle2, Minus, Package, Plus, Search } from "lucide-react";
import { MOCK_ALL } from "@/lib/mock/data";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function InventoryPage() {
  const [search, setSearch] = useState("");
  const inventory = MOCK_ALL.products.filter((p) => {
    const q = search.toLowerCase();
    return !q || p.name.toLowerCase().includes(q);
  });

  const lowStock = inventory.filter((p) => p.stock <= 15).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-extrabold tracking-tight">Inventaris</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {inventory.length} produk · {lowStock} stok menipis
          </p>
        </div>
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Cari inventaris..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-64 pl-10" aria-label="Cari inventaris" />
        </div>
      </div>

      {/* Stock summary */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-5">
          <p className="font-heading text-2xl font-extrabold">{inventory.reduce((s, p) => s + p.stock, 0)}</p>
          <p className="text-sm text-muted-foreground">Total stok tersedia</p>
        </div>
        <div className="rounded-2xl border border-warning/30 bg-warning/5 p-5">
          <p className="flex items-center gap-2 font-heading text-2xl font-extrabold text-warning">
            <AlertTriangle className="h-5 w-5" /> {lowStock}
          </p>
          <p className="text-sm text-muted-foreground">Stok menipis (≤ 15)</p>
        </div>
        <div className="rounded-2xl border border-accent/30 bg-accent/5 p-5">
          <p className="flex items-center gap-2 font-heading text-2xl font-extrabold text-accent">
            <CheckCircle2 className="h-5 w-5" /> {inventory.filter((p) => p.stock > 15).length}
          </p>
          <p className="text-sm text-muted-foreground">Stok aman</p>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[42rem] text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40 text-left text-xs font-bold uppercase tracking-wider text-muted-foreground">
                <th className="px-5 py-3">Produk</th>
                <th className="px-5 py-3">Stok</th>
                <th className="px-5 py-3">Level</th>
                <th className="px-5 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {inventory.map((p, i) => {
                const level = p.stock <= 0 ? "Habis" : p.stock <= 15 ? "Menipis" : "Aman";
                const levelBadge = p.stock <= 0 ? ("destructive" as const) : p.stock <= 15 ? ("warning" as const) : ("success" as const);
                return (
                  <motion.tr key={p.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }} className="hover:bg-muted/30">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-accent/15 text-sm">📦</span>
                        <div>
                          <p className="max-w-56 truncate font-bold">{p.name}</p>
                          <p className="text-xs text-muted-foreground">{p.region}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon-sm" aria-label="Kurangi stok">
                          <Minus className="h-3.5 w-3.5" />
                        </Button>
                        <span className={cn("w-10 text-center font-bold", p.stock <= 15 && "text-warning")}>{p.stock}</span>
                        <Button variant="ghost" size="icon-sm" aria-label="Tambah stok">
                          <Plus className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </td>
                    <td className="px-5 py-3"><Badge variant={levelBadge}>{level}</Badge></td>
                    <td className="px-5 py-3 text-right">
                      <Button size="sm" variant="outline">Atur Stok</Button>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
