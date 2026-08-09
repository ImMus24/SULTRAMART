"use client";

import { Image as ImageIcon, Plus, Pencil, Eye, EyeOff } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { useState } from "react";

const BANNERS = [
  { id: "b1", title: "Flash Sale akhir pekan", position: "Hero", active: true },
  { id: "b2", title: "Tenun Tolaki premium", position: "Mid", active: true },
  { id: "b3", title: "Kopi Buton diskon 20%", position: "Bottom", active: false },
  { id: "b4", title: "Daftar jadi UMKM", position: "Hero", active: true },
];

export function AdminBannersPage() {
  const [banners, setBanners] = useState(BANNERS);

  function toggle(id: string) {
    setBanners((prev) => prev.map((b) => (b.id === id ? { ...b, active: !b.active } : b)));
    toast.success("Status banner diperbarui");
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="flex items-center gap-2 font-heading text-2xl font-extrabold tracking-tight">
            <ImageIcon className="h-6 w-6 text-primary" /> Banner
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">Kelola banner utama marketplace.</p>
        </div>
        <Button onClick={() => toast.info("Tambah banner (demo)")}>
          <Plus className="h-4 w-4" /> Tambah Banner
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {banners.map((banner) => (
          <div key={banner.id} className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
            <div className="relative h-32 bg-gradient-to-br from-primary via-sky-600 to-accent">
              <div className="absolute inset-0 flex items-center justify-center font-heading text-sm font-bold text-white/90">
                {banner.title}
              </div>
              <Badge variant="gradient" className="absolute left-3 top-3">{banner.position}</Badge>
            </div>
            <div className="flex items-center justify-between gap-3 px-5 py-4">
              <div>
                <p className="font-bold">{banner.title}</p>
                <p className="text-xs text-muted-foreground">{banner.position} · {banner.active ? "Tayang" : "Nonaktif"}</p>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon-sm" aria-label="Edit banner" onClick={() => toast.info("Edit banner (demo)")}>
                  <Pencil className="h-4 w-4" />
                </Button>
                <Switch checked={banner.active} onCheckedChange={() => toggle(banner.id)} aria-label={`Aktifkan ${banner.title}`} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
