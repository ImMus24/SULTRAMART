"use client";

import { useState } from "react";
import { Moon, Bell, Shield, Globe } from "lucide-react";
import { toast } from "sonner";
import { useTheme } from "next-themes";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";

export function SettingsPage() {
  const { setTheme, theme } = useTheme();
  const [emailNotif, setEmailNotif] = useState(true);
  const [promoNotif, setPromoNotif] = useState(true);
  const [orderNotif, setOrderNotif] = useState(true);
  const [twoFactor, setTwoFactor] = useState(false);

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-extrabold tracking-tight">Pengaturan</h1>
        <p className="mt-1 text-sm text-muted-foreground">Sesuaikan preferensi akun kamu.</p>
      </div>

      {/* Appearance */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Moon className="h-4 w-4 text-primary" /> Tampilan
          </CardTitle>
          <CardDescription>Atur mode tampilan aplikasi.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold">Mode Gelap</p>
              <p className="text-xs text-muted-foreground">Ikuti preferensi sistem atau pilih manual.</p>
            </div>
            <Select value={theme} onValueChange={(v) => setTheme(v)}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Tema" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="system">Sistem</SelectItem>
                <SelectItem value="light">Terang</SelectItem>
                <SelectItem value="dark">Gelap</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="h-4 w-4 text-primary" /> Notifikasi
          </CardTitle>
          <CardDescription>Pilih notifikasi yang kamu inginkan.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <SettingRow title="Notifikasi Email" desc="Ringkasan pesanan lewat email" checked={emailNotif} onChange={setEmailNotif} />
          <Separator />
          <SettingRow title="Promo & Penawaran" desc="Info flash sale dan kupon" checked={promoNotif} onChange={setPromoNotif} />
          <Separator />
          <SettingRow title="Perkembangan Pesanan" desc="Status pengiriman dan pembayaran" checked={orderNotif} onChange={setOrderNotif} />
        </CardContent>
      </Card>

      {/* Security */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-4 w-4 text-primary" /> Keamanan
          </CardTitle>
          <CardDescription>Lindungi akun kamu.</CardDescription>
        </CardHeader>
        <CardContent>
          <SettingRow title="Autentikasi Dua Faktor" desc="Kode OTP saat login dari perangkat baru" checked={twoFactor} onChange={(v) => {
            setTwoFactor(v);
            toast.success(v ? "2FA diaktifkan" : "2FA dinonaktifkan");
          }} />
        </CardContent>
      </Card>

      {/* Language */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="h-4 w-4 text-primary" /> Bahasa & Wilayah
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold">Bahasa</p>
              <p className="text-xs text-muted-foreground">Bahasa tampilan aplikasi.</p>
            </div>
            <Select defaultValue="id">
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="id">Indonesia</SelectItem>
                <SelectItem value="en">English</SelectItem>
              </SelectContent>
            </Select>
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
