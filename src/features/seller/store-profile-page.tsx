"use client";

import { useState } from "react";
import { Camera, BadgeCheck, MapPin, Store as StoreIcon, Users } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { formatNumber } from "@/lib/format";

export function StoreProfilePage() {
  const [form, setForm] = useState({
    name: "Toko SultraMart",
    tagline: "Produk pilihan dari pengrajin Sulawesi Tenggara",
    description:
      "Kami menjual produk UMKM autentik: tenun, kopi, madu, dan oleh-oleh khas Sultra. Terverifikasi resmi oleh Dinas Koperasi & UMKM.",
    city: "Kendari",
    address: "Jl. La Ode Hadi No. 24, Mandonga",
    phone: "0813-2345-6789",
    instagram: "@sultramart",
    open: true,
    verified: true,
  });

  function save(e: React.FormEvent) {
    e.preventDefault();
    toast.success("Profil toko diperbarui");
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-extrabold tracking-tight">Profil Toko</h1>
        <p className="mt-1 text-sm text-muted-foreground">Informasi toko yang tampil ke pembeli.</p>
      </div>

      {/* Cover + logo */}
      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
        <div className="relative h-36 bg-gradient-to-br from-primary via-sky-600 to-accent">
          <Button variant="outline" size="sm" className="absolute right-4 top-4 bg-white/90 backdrop-blur">
            <Camera className="h-3.5 w-3.5" /> Ubah Sampul
          </Button>
        </div>
        <div className="flex flex-wrap items-end justify-between gap-4 px-6 pb-6">
          <div className="-mt-10 flex items-end gap-4">
            <span className="flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-card bg-white shadow-lift">
              <StoreIcon className="h-12 w-12 text-primary" />
            </span>
            <div className="pb-1">
              <h2 className="flex items-center gap-2 font-heading text-xl font-extrabold">
                {form.name}
                {form.verified && <BadgeCheck className="h-5 w-5 text-accent" aria-label="Terverifikasi" />}
              </h2>
              <p className="flex items-center gap-1 text-sm text-muted-foreground">
                <MapPin className="h-3.5 w-3.5" /> {form.city} · {formatNumber(12400)} pengikut
              </p>
            </div>
          </div>
          <Button variant="outline" size="sm">
            <Users className="h-3.5 w-3.5" /> Lihat Halaman Publik
          </Button>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={save} className="space-y-5 rounded-2xl border border-border bg-card p-6 shadow-soft">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="store-name">Nama Toko</Label>
            <Input id="store-name" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="store-tagline">Tagline</Label>
            <Input id="store-tagline" value={form.tagline} onChange={(e) => setForm((f) => ({ ...f, tagline: e.target.value }))} />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="store-desc">Deskripsi Toko</Label>
          <Textarea id="store-desc" rows={4} value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="store-city">Kota</Label>
            <Input id="store-city" value={form.city} onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="store-address">Alamat</Label>
            <Input id="store-address" value={form.address} onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))} />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="store-phone">Telepon</Label>
            <Input id="store-phone" value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="store-ig">Instagram</Label>
            <Input id="store-ig" value={form.instagram} onChange={(e) => setForm((f) => ({ ...f, instagram: e.target.value }))} />
          </div>
        </div>
        <Separator />
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold">Toko Buka</p>
            <p className="text-xs text-muted-foreground">Pembeli bisa melihat dan memesan produkmu.</p>
          </div>
          <Switch checked={form.open} onCheckedChange={(v) => setForm((f) => ({ ...f, open: v }))} aria-label="Status toko buka" />
        </div>
        <div className="flex items-center justify-between rounded-xl border border-accent/30 bg-accent/5 px-4 py-3">
          <div>
            <p className="flex items-center gap-1.5 text-sm font-semibold text-accent">
              <BadgeCheck className="h-4 w-4" /> Toko Terverifikasi
            </p>
            <p className="text-xs text-muted-foreground">Verifikasi resmi oleh SultraMart & Dinas Koperasi.</p>
          </div>
          <Badge variant="success">Aktif</Badge>
        </div>
        <div className="flex justify-end">
          <Button type="submit" size="lg" variant="gradient">
            Simpan Perubahan
          </Button>
        </div>
      </form>
    </div>
  );
}
