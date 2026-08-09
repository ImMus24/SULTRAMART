"use client";

import { ListTree, Pencil, Trash2 } from "lucide-react";
import { DataTable, type DataTableColumn } from "@/components/shared/data-table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MOCK_ALL } from "@/lib/mock/data";
import { toast } from "sonner";

export function AdminCategoriesPage() {
  const columns: DataTableColumn<(typeof MOCK_ALL.categories)[number]>[] = [
    {
      key: "icon",
      header: "Kategori",
      render: (c) => (
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl text-lg" style={{ backgroundColor: `${c.color}1A` }}>
            {c.icon}
          </span>
          <div>
            <p className="font-bold">{c.name}</p>
            <p className="text-xs text-muted-foreground">/{c.slug}</p>
          </div>
        </div>
      ),
    },
    {
      key: "productCount",
      header: "Produk",
      render: (c) => c.productCount.toLocaleString("id-ID"),
    },
    {
      key: "color",
      header: "Warna",
      render: (c) => (
        <span className="flex items-center gap-2">
          <span className="h-4 w-4 rounded-md border border-border" style={{ backgroundColor: c.color }} />
          <code className="text-xs">{c.color}</code>
        </span>
      ),
    },
    {
      key: "actions",
      header: "",
      render: (c) => (
        <div className="flex justify-end gap-1">
          <Button variant="ghost" size="icon-sm" aria-label="Edit kategori" onClick={() => toast.info("Edit kategori (demo)")}>
            <Pencil className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon-sm" aria-label="Hapus kategori" className="text-destructive hover:text-destructive" onClick={() => toast.error("Hapus kategori (demo)")}>
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="flex items-center gap-2 font-heading text-2xl font-extrabold tracking-tight">
            <ListTree className="h-6 w-6 text-primary" /> Kategori
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">Kelola struktur kategori produk.</p>
        </div>
        <Button onClick={() => toast.info("Tambah kategori (demo)")}>+ Tambah Kategori</Button>
      </div>
      <DataTable columns={columns} data={MOCK_ALL.categories} rowKey={(c) => c.id} searchPlaceholder="Cari kategori..." pageSize={8} />
    </div>
  );
}
