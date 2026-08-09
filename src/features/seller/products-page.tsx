"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Pencil, Trash2, Eye, MoreHorizontal } from "lucide-react";
import { toast } from "sonner";
import { MOCK_ALL } from "@/lib/mock/data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ProductImage } from "@/components/product/product-image";
import { formatCurrency, formatNumber } from "@/lib/format";
import { cn } from "@/lib/utils";

export function SellerProductsPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const products = MOCK_ALL.products.filter((p) => {
    const q = search.toLowerCase();
    const matchesSearch = !q || p.name.toLowerCase().includes(q);
    const matchesFilter = filter === "all" || p.categoryId === filter;
    return matchesSearch && matchesFilter;
  });

  function remove(id: string) {
    toast.success("Produk dihapus (demo)");
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-extrabold tracking-tight">Produk Saya</h1>
          <p className="mt-1 text-sm text-muted-foreground">{products.length} produk aktif</p>
        </div>
        <Button asChild>
          <Link href="/seller/produk/baru">
            <Plus className="h-4 w-4" /> Tambah Produk
          </Link>
        </Button>
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap gap-3">
        <Input
          placeholder="Cari produk..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-xs"
          aria-label="Cari produk"
        />
        <Select value={filter} onValueChange={setFilter}>
          <SelectTrigger className="w-44">
            <SelectValue placeholder="Kategori" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Semua Kategori</SelectItem>
            {MOCK_ALL.categories.map((c) => (
              <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[48rem] text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40 text-left text-xs font-bold uppercase tracking-wider text-muted-foreground">
                <th className="px-5 py-3">Produk</th>
                <th className="px-5 py-3">Kategori</th>
                <th className="px-5 py-3">Harga</th>
                <th className="px-5 py-3">Stok</th>
                <th className="px-5 py-3">Terjual</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {products.map((p, i) => (
                <motion.tr
                  key={p.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.03 }}
                  className="hover:bg-muted/30"
                >
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <ProductImage src={p.image} alt={p.name} className="h-12 w-12 rounded-xl" />
                      <div>
                        <p className="max-w-56 truncate font-bold">{p.name}</p>
                        <p className="text-xs text-muted-foreground">{p.region}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3"><Badge variant="soft-primary" className="capitalize">{p.categoryId}</Badge></td>
                  <td className="px-5 py-3 font-semibold">{formatCurrency(p.price)}</td>
                  <td className="px-5 py-3">
                    <span className={cn("font-semibold", p.stock <= 15 && "text-warning")}>{p.stock}</span>
                  </td>
                  <td className="px-5 py-3">{formatNumber(p.soldCount)}</td>
                  <td className="px-5 py-3">
                    <Badge variant={p.stock > 0 ? "success" : "destructive"}>{p.stock > 0 ? "Aktif" : "Habis"}</Badge>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon-sm" aria-label="Lihat produk" asChild>
                        <Link href={`/produk/${p.slug}`}><Eye className="h-4 w-4" /></Link>
                      </Button>
                      <Button variant="ghost" size="icon-sm" aria-label="Edit produk" asChild>
                        <Link href={`/seller/produk/${p.id}/edit`}><Pencil className="h-4 w-4" /></Link>
                      </Button>
                      <Button variant="ghost" size="icon-sm" aria-label="Hapus produk" className="text-destructive hover:text-destructive" onClick={() => remove(p.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </motion.tr>
              ))}
              {products.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-12 text-center text-muted-foreground">
                    Tidak ada produk yang cocok.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
