"use client";

import { Package, Eye, Pencil, MoreHorizontal } from "lucide-react";
import { DataTable, type DataTableColumn } from "@/components/shared/data-table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProductImage } from "@/components/product/product-image";
import { MOCK_ALL } from "@/lib/mock/data";
import { formatCurrency } from "@/lib/format";
import { toast } from "sonner";

interface AdminProductRow {
  id: string;
  name: string;
  categoryId: string;
  region: string;
  price: number;
  stock: number;
  soldCount: number;
  image: string;
  slug: string;
  status: "active" | "hidden" | "reported";
}

const PRODUCTS: AdminProductRow[] = MOCK_ALL.products.map((p, i) => ({
  id: p.id,
  name: p.name,
  categoryId: p.categoryId,
  region: p.region,
  price: p.price,
  stock: p.stock,
  soldCount: p.soldCount,
  image: p.image,
  slug: p.slug,
  status: i === 3 ? "reported" : "active",
}));

export function AdminProductsPage() {
  const columns: DataTableColumn<AdminProductRow>[] = [
    {
      key: "name",
      header: "Produk",
      render: (p) => (
        <div className="flex items-center gap-3">
          <ProductImage src={p.image} alt={p.name} className="h-11 w-11 rounded-xl" />
          <div>
            <p className="max-w-56 truncate font-bold">{p.name}</p>
            <p className="text-xs text-muted-foreground">{p.region}</p>
          </div>
        </div>
      ),
    },
    { key: "categoryId", header: "Kategori", render: (p) => <Badge variant="soft-primary" className="capitalize">{p.categoryId}</Badge> },
    { key: "price", header: "Harga", render: (p) => <span className="font-semibold">{formatCurrency(p.price)}</span> },
    { key: "stock", header: "Stok", render: (p) => <span>{p.stock}</span> },
    { key: "soldCount", header: "Terjual", render: (p) => p.soldCount.toLocaleString("id-ID") },
    {
      key: "status",
      header: "Status",
      render: (p) =>
        p.status === "active" ? (
          <Badge variant="success">Aktif</Badge>
        ) : p.status === "hidden" ? (
          <Badge variant="outline">Disembunyikan</Badge>
        ) : (
          <Badge variant="destructive">Dilaporkan</Badge>
        ),
    },
    {
      key: "actions",
      header: "",
      render: (p) => (
        <div className="flex justify-end gap-1">
          <Button variant="ghost" size="icon-sm" aria-label="Lihat" onClick={() => toast.info(`Buka ${p.name}`)}>
            <Eye className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon-sm" aria-label="Sembunyikan" onClick={() => toast.info(`${p.name} disembunyikan (demo)`)}>
            <Pencil className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon-sm" aria-label="Menu" onClick={() => toast.info("Aksi lain (demo)")}>
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="flex items-center gap-2 font-heading text-2xl font-extrabold tracking-tight">
          <Package className="h-6 w-6 text-primary" /> Produk
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">Kelola seluruh produk di platform.</p>
      </div>
      <DataTable columns={columns} data={PRODUCTS} rowKey={(p) => p.id} searchPlaceholder="Cari produk..." pageSize={8} />
    </div>
  );
}
