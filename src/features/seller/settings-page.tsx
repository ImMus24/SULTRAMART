"use client";

import { useState } from "react";
import { Settings as SettingsIcon, Bell, Shield } from "lucide-react";
import { toast } from "sonner";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";

export function SellerSettingsPage() {
  const [orderNotif, setOrderNotif] = useState(true);
  const [messageNotif, setMessageNotif] = useState(true);
  const [stockNotif, setStockNotif] = useState(true);
  const [autoFulfill, setAutoFulfill] = useState(false);

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-extrabold tracking-tight">Pengaturan Toko</h1>
        <p className="mt-1 text-sm text-muted-foreground">Kelola preferensi toko dan notifikasi.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="h-4 w-4 text-primary" /> Notifikasi
          </CardTitle>
          <CardDescription>Kapan kamu ingin dihubungi?</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <SettingRow title="Pesanan baru" desc="Diberi tahu saat ada pesanan masuk" checked={orderNotif} onChange={setOrderNotif} />
          <Separator />
          <SettingRow title="Pesan pembeli" desc="Notifikasi chat dari pembeli" checked={messageNotif} onChange={setMessageNotif} />
          <Separator />
          <SettingRow title="Stok menipis" desc="Peringatan saat stok di bawah 15" checked={stockNotif} onChange={setStockNotif} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <SettingsIcon className="h-4 w-4 text-primary" /> Preferensi Pesanan
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <SettingRow title="Konfirmasi otomatis" desc="Terima pesanan tanpa konfirmasi manual" checked={autoFulfill} onChange={setAutoFulfill} />
          <Separator />
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold">Timezone</p>
              <p className="text-xs text-muted-foreground">Zona waktu toko.</p>
            </div>
            <Select defaultValue="wita">
              <SelectTrigger className="w-44">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="wita">WITA (UTC+8)</SelectItem>
                <SelectItem value="wib">WIB (UTC+7)</SelectItem>
                <SelectItem value="wit">WIT (UTC+9)</SelectItem>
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
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold">Ubah kata sandi</p>
              <p className="text-xs text-muted-foreground">Perbarui sandi akun penjual.</p>
            </div>
            <Button variant="outline" size="sm" onClick={() => toast.info("Fitur ubah sandi")}>
              Ubah
            </Button>
          </div>
          <Separator />
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold">Sesi perangkat</p>
              <p className="text-xs text-muted-foreground">Kelola perangkat yang masuk.</p>
            </div>
            <Button variant="outline" size="sm" onClick={() => toast.info("Fitur kelola sesi")}>
              Kelola
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function SettingRow({ title, desc, checked, onChange }: { title: string; desc: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <p className="text-sm font-semibold">{title}</p>
        <p className="text-xs text-muted-foreground">{desc}</p>
      </div>
      <Switch checked={checked} onCheckedChange={onChange} aria-label={title} />
    </div>
  );
}
