"use client";

import { useState } from "react";
import { Store, BadgeCheck, XCircle, MoreHorizontal } from "lucide-react";
import { DataTable, type DataTableColumn } from "@/components/shared/data-table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

interface UmkmRow {
  id: string;
  name: string;
  city: string;
  category: string;
  followers: number;
  verified: "verified" | "pending" | "rejected";
  rating: number;
}

const UMKM: UmkmRow[] = [
  { id: "s1", name: "Tenun Kendari", city: "Kendari", category: "Fashion", followers: 12400, verified: "verified", rating: 4.9 },
  { id: "s2", name: "Kolaka Rasa", city: "Kolaka", category: "Kuliner", followers: 8300, verified: "verified", rating: 4.8 },
  { id: "s3", name: "Bau-Bau Heritage", city: "Bau-Bau", category: "Kuliner", followers: 15000, verified: "verified", rating: 4.7 },
  { id: "s4", name: "Wakatobi Segara", city: "Wakatobi", category: "Perikanan", followers: 9500, verified: "verified", rating: 4.8 },
  { id: "s5", name: "Muna Alam", city: "Muna", category: "Kuliner", followers: 1800, verified: "pending", rating: 4.5 },
  { id: "s6", name: "Malaka Kreatif", city: "Muna", category: "Kerajinan", followers: 1200, verified: "pending", rating: 4.4 },
  { id: "s7", name: "Buton Kopi & Ikan", city: "Buton", category: "Kuliner", followers: 4200, verified: "verified", rating: 4.6 },
];

export function AdminUmkmPage() {
  const [filter, setFilter] = useState("all");

  const filtered = UMKM.filter((s) => filter === "all" || s.verified === filter);

  const columns: DataTableColumn<UmkmRow>[] = [
    {
      key: "name",
      header: "Toko",
      render: (s) => (
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-accent/15">
            <Store className="h-4 w-4 text-primary" />
          </span>
          <div>
            <p className="font-bold">{s.name}</p>
            <p className="text-xs text-muted-foreground">{s.city}</p>
          </div>
        </div>
      ),
    },
    { key: "category", header: "Kategori", render: (s) => <Badge variant="soft-primary">{s.category}</Badge> },
    { key: "followers", header: "Pengikut", render: (s) => s.followers.toLocaleString("id-ID") },
    { key: "rating", header: "Rating", render: (s) => <span>⭐ {s.rating.toFixed(1)}</span> },
    {
      key: "verified",
      header: "Verifikasi",
      render: (s) =>
        s.verified === "verified" ? (
          <Badge variant="success" className="gap-1">
            <BadgeCheck className="h-3 w-3" /> Terverifikasi
          </Badge>
        ) : s.verified === "pending" ? (
          <Badge variant="warning">Menunggu</Badge>
        ) : (
          <Badge variant="destructive" className="gap-1">
            <XCircle className="h-3 w-3" /> Ditolak
          </Badge>
        ),
    },
    {
      key: "actions",
      header: "",
      render: (s) => (
        <div className="flex justify-end gap-1.5">
          {s.verified === "pending" && (
            <>
              <Button size="sm" variant="accent" onClick={() => toast.success(`${s.name} diverifikasi`)}>
                Setujui
              </Button>
              <Button size="sm" variant="outline" className="text-destructive" onClick={() => toast.error(`${s.name} ditolak`)}>
                Tolak
              </Button>
            </>
          )}
          <Button variant="ghost" size="icon-sm" aria-label="Menu" onClick={() => toast.info(`Opsi ${s.name}`)}>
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
            <Store className="h-6 w-6 text-primary" /> UMKM
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">Kelola verifikasi dan status toko UMKM.</p>
        </div>
        <Select value={filter} onValueChange={setFilter}>
          <SelectTrigger className="w-44">
            <SelectValue placeholder="Semua Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Semua Status</SelectItem>
            <SelectItem value="verified">Terverifikasi</SelectItem>
            <SelectItem value="pending">Menunggu</SelectItem>
            <SelectItem value="rejected">Ditolak</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <DataTable columns={columns} data={filtered} rowKey={(s) => s.id} searchPlaceholder="Cari toko..." />
    </div>
  );
}
