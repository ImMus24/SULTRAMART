"use client";

import { useState } from "react";
import { Settings as SettingsIcon, Globe, Shield, CreditCard } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export function AdminSettingsPage() {
  const [maintenance, setMaintenance] = useState(false);
  const [registration, setRegistration] = useState(true);
  const [commission, setCommission] = useState("2.5");

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-extrabold tracking-tight">Pengaturan Platform</h1>
        <p className="mt-1 text-sm text-muted-foreground">Konfigurasi umum marketplace.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <SettingsIcon className="h-4 w-4 text-primary" /> Umum
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="site-name">Nama Situs</Label>
            <Input id="site-name" defaultValue="SultraMart" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="site-email">Email Resmi</Label>
            <Input id="site-email" type="email" defaultValue="halo@sultramart.id" />
          </div>
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold">Pendaftaran Terbuka</p>
              <p className="text-xs text-muted-foreground">Izinkan pengguna baru mendaftar.</p>
            </div>
            <Switch checked={registration} onCheckedChange={setRegistration} aria-label="Pendaftaran terbuka" />
          </div>
          <Separator />
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold">Mode Pemeliharaan</p>
              <p className="text-xs text-muted-foreground">Aktifkan halaman maintenance sementara.</p>
            </div>
            <Switch checked={maintenance} onCheckedChange={setMaintenance} aria-label="Mode pemeliharaan" aria-busy={false} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="h-4 w-4 text-primary" /> Komisi & Pembayaran
          </CardTitle>
          <CardDescription>Pengaturan komisi platform dan penarikan.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="commission">Komisi Platform (%)</Label>
            <Input id="commission" type="number" step="0.1" value={commission} onChange={(e) => setCommission(e.target.value)} />
          </div>
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold">Otomatis ke rekening</p>
              <p className="text-xs text-muted-foreground">Penarikan dana otomatis setiap 2 minggu.</p>
            </div>
            <Switch defaultChecked aria-label="Penarikan otomatis" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="h-4 w-4 text-primary" /> Regional & Mata Uang
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold">Mata Uang</p>
              <p className="text-xs text-muted-foreground">Format harga di seluruh platform.</p>
            </div>
            <Select defaultValue="idr">
              <SelectTrigger className="w-44">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="idr">IDR — Rupiah</SelectItem>
                <SelectItem value="usd">USD — Dollar</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-4 w-4 text-primary" /> Keamanan
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="min-password">Panjang Sandi Minimum</Label>
            <Input id="min-password" type="number" defaultValue="6" className="max-w-32" />
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button variant="gradient" onClick={() => toast.success("Pengaturan platform disimpan")}>
          Simpan Pengaturan
        </Button>
      </div>
    </div>
  );
}
