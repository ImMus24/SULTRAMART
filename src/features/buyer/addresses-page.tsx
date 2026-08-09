"use client";

import { useState } from "react";
import { MapPin, Plus, Pencil, Trash2, Home, Briefcase } from "lucide-react";
import { toast } from "sonner";
import { MOCK_ALL } from "@/lib/mock/data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/shared/empty-state";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Address } from "@/types";

export function AddressesPage() {
  const [addresses, setAddresses] = useState<Address[]>(MOCK_ALL.addresses);
  const [editing, setEditing] = useState<Address | null>(null);

  function setDefault(id: string) {
    setAddresses((prev) => prev.map((a) => ({ ...a, isDefault: a.id === id })));
    toast.success("Alamat utama diperbarui");
  }

  function remove(id: string) {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
    toast.success("Alamat dihapus");
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-extrabold tracking-tight">Alamat</h1>
          <p className="mt-1 text-sm text-muted-foreground">Kelola alamat pengiriman kamu.</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4" /> Tambah Alamat
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Tambah Alamat Baru</DialogTitle>
              <DialogDescription>Lengkapi detail alamat pengiriman kamu.</DialogDescription>
            </DialogHeader>
            <AddressForm initial={{}} onSubmit={(data) => {
              const newAddr: Address = {
                id: `ad-${Date.now()}`,
                label: data.label || "Alamat",
                recipientName: data.recipientName,
                phone: data.phone,
                province: "Sulawesi Tenggara",
                city: data.city,
                district: data.district,
                detail: data.detail,
                postalCode: data.postalCode,
                isDefault: addresses.length === 0,
              };
              setAddresses((prev) => [...prev, newAddr]);
              toast.success("Alamat berhasil ditambahkan");
            }} />
          </DialogContent>
        </Dialog>
      </div>

      {!addresses.length ? (
        <EmptyState icon={MapPin} title="Belum ada alamat" description="Tambahkan alamat pertama kamu untuk mulai berbelanja." />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {addresses.map((address) => (
            <div key={address.id} className="rounded-2xl border border-border bg-card p-5 shadow-soft">
              <div className="flex items-center justify-between gap-2">
                <Badge variant="soft-primary" className="gap-1.5">
                  {address.label === "Kantor" ? <Briefcase className="h-3 w-3" /> : <Home className="h-3 w-3" />} {address.label}
                </Badge>
                {address.isDefault && <Badge variant="success">Utama</Badge>}
              </div>
              <p className="mt-3 font-bold">{address.recipientName}</p>
              <p className="text-sm text-muted-foreground">{address.phone}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {address.detail}, {address.district}, {address.city}, {address.province} {address.postalCode}
              </p>
              <div className="mt-4 flex gap-2">
                {!address.isDefault && (
                  <Button size="sm" variant="outline" onClick={() => setDefault(address.id)}>
                    Jadikan Utama
                  </Button>
                )}
                <Button size="sm" variant="ghost" onClick={() => setEditing(address)}>
                  <Pencil className="h-3.5 w-3.5" /> Ubah
                </Button>
                <Button size="sm" variant="ghost" className="text-destructive hover:text-destructive" onClick={() => remove(address.id)}>
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Edit dialog */}
      <Dialog open={Boolean(editing)} onOpenChange={(open) => !open && setEditing(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Ubah Alamat</DialogTitle>
          </DialogHeader>
          {editing && (
            <AddressForm
              initial={editing}
              onSubmit={(data) => {
                setAddresses((prev) =>
                  prev.map((a) =>
                    a.id === editing.id
                      ? { ...a, ...data, label: data.label || a.label }
                      : a,
                  ),
                );
                setEditing(null);
                toast.success("Alamat diperbarui");
              }}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function AddressForm({ initial, onSubmit }: { initial: Partial<Address>; onSubmit: (data: Record<string, string>) => void }) {
  const [form, setForm] = useState({
    label: initial.label ?? "",
    recipientName: initial.recipientName ?? "",
    phone: initial.phone ?? "",
    city: initial.city ?? "",
    district: initial.district ?? "",
    detail: initial.detail ?? "",
    postalCode: initial.postalCode ?? "",
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(form);
      }}
      className="grid gap-4"
    >
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label>Label</Label>
          <Input placeholder="Rumah / Kantor" value={form.label} onChange={(e) => setForm((f) => ({ ...f, label: e.target.value }))} />
        </div>
        <div className="space-y-1.5">
          <Label>Nama Penerima</Label>
          <Input required placeholder="Nama" value={form.recipientName} onChange={(e) => setForm((f) => ({ ...f, recipientName: e.target.value }))} />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label>No. HP</Label>
          <Input required placeholder="08xx" value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} />
        </div>
        <div className="space-y-1.5">
          <Label>Kota</Label>
          <Input required placeholder="Kendari" value={form.city} onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))} />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label>Kecamatan</Label>
          <Input placeholder="Mandonga" value={form.district} onChange={(e) => setForm((f) => ({ ...f, district: e.target.value }))} />
        </div>
        <div className="space-y-1.5">
          <Label>Kode Pos</Label>
          <Input placeholder="93111" value={form.postalCode} onChange={(e) => setForm((f) => ({ ...f, postalCode: e.target.value }))} />
        </div>
      </div>
      <div className="space-y-1.5">
        <Label>Detail Alamat</Label>
        <Input required placeholder="Jalan, gang, patokan" value={form.detail} onChange={(e) => setForm((f) => ({ ...f, detail: e.target.value }))} />
      </div>
      <DialogFooter>
        <Button type="submit">Simpan</Button>
      </DialogFooter>
    </form>
  );
}
