"use client";

import { useState } from "react";
import { Camera, User as UserIcon, Mail, Phone, BadgeCheck } from "lucide-react";
import { toast } from "sonner";
import { useUserStore } from "@/store";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export function ProfilePage() {
  const user = useUserStore((s) => s.user);
  const setUser = useUserStore((s) => s.setUser);
  const [form, setForm] = useState({
    name: user?.name ?? "",
    email: user?.email ?? "",
    phone: user?.phone ?? "",
  });

  function save(e: React.FormEvent) {
    e.preventDefault();
    if (user) setUser({ ...user, ...form });
    toast.success("Profil berhasil diperbarui");
  }

  if (!user) return null;

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-extrabold tracking-tight">Profil Saya</h1>
        <p className="mt-1 text-sm text-muted-foreground">Kelola informasi akun kamu.</p>
      </div>

      {/* Avatar card */}
      <div className="flex items-center gap-5 rounded-2xl border border-border bg-card p-6 shadow-soft">
        <Avatar className="h-20 w-20">
          <AvatarImage src={user.avatar} alt={user.name} />
          <AvatarFallback className="text-2xl">{user.name.slice(0, 1).toUpperCase()}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <p className="font-heading text-lg font-bold">{user.name}</p>
          <p className="text-sm text-muted-foreground">{user.email}</p>
          <div className="mt-2 flex gap-2">
            <Badge variant={user.isVerified ? "success" : "outline"} className="gap-1">
              <BadgeCheck className="h-3 w-3" /> {user.isVerified ? "Terverifikasi" : "Belum verifikasi"}
            </Badge>
            <Badge variant="soft-primary" className="capitalize">{user.role}</Badge>
          </div>
        </div>
        <Button variant="outline" size="sm" onClick={() => toast.info("Upload foto profil")}>
          <Camera className="h-4 w-4" /> Ganti Foto
        </Button>
      </div>

      {/* Form */}
      <form onSubmit={save} className="space-y-5 rounded-2xl border border-border bg-card p-6 shadow-soft">
        <div className="space-y-2">
          <Label htmlFor="profile-name">Nama Lengkap</Label>
          <div className="relative">
            <UserIcon className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input id="profile-name" className="pl-10" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="profile-email">Email</Label>
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input id="profile-email" type="email" className="pl-10" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="profile-phone">No. Telepon</Label>
          <div className="relative">
            <Phone className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input id="profile-phone" type="tel" className="pl-10" value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} />
          </div>
        </div>
        <Separator />
        <div className="flex justify-end gap-3">
          <Button type="button" variant="outline" onClick={() => toast.info("Ubah kata sandi")}>
            Ubah Kata Sandi
          </Button>
          <Button type="submit" variant="gradient">
            Simpan Perubahan
          </Button>
        </div>
      </form>
    </div>
  );
}
