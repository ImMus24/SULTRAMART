"use client";

import { Newspaper, MoreHorizontal, Plus } from "lucide-react";
import { DataTable, type DataTableColumn } from "@/components/shared/data-table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MOCK_ALL } from "@/lib/mock/data";
import { formatDateShort } from "@/lib/format";
import { toast } from "sonner";

export function AdminArticlesPage() {
  const columns: DataTableColumn<(typeof MOCK_ALL.articles)[number]>[] = [
    {
      key: "title",
      header: "Artikel",
      render: (a) => (
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-accent/15 text-lg">
            📰
          </span>
          <div>
            <p className="max-w-72 truncate font-bold">{a.title}</p>
            <p className="text-xs text-muted-foreground">{a.author}</p>
          </div>
        </div>
      ),
    },
    { key: "category", header: "Kategori", render: (a) => <Badge variant="soft-primary">{a.category}</Badge> },
    { key: "date", header: "Tanggal", render: (a) => <span className="text-muted-foreground">{formatDateShort(a.date)}</span> },
    { key: "readMinutes", header: "Baca", render: (a) => <span>{a.readMinutes} mnt</span> },
    {
      key: "actions",
      header: "",
      render: () => (
        <div className="flex justify-end">
          <Button variant="ghost" size="icon-sm" aria-label="Menu" onClick={() => toast.info("Aksi artikel (demo)")}>
            <MoreHorizontal className="h-4 w-4" />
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
            <Newspaper className="h-6 w-6 text-primary" /> Artikel
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">Kelola konten editorial SultraMart.</p>
        </div>
        <Button onClick={() => toast.info("Tulis artikel (demo)")}>
          <Plus className="h-4 w-4" /> Tulis Artikel
        </Button>
      </div>
      <DataTable columns={columns} data={MOCK_ALL.articles} rowKey={(a) => a.id} searchPlaceholder="Cari artikel..." pageSize={6} />
    </div>
  );
}
