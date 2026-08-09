"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Wallet, Banknote, Landmark, ArrowDownToLine } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { formatCurrency, formatDateShort } from "@/lib/format";

const HISTORY = [
  { id: "w1", amount: 2500000, status: "completed", method: "Bank BRI", account: "Budi Purnomo", date: "2025-03-01" },
  { id: "w2", amount: 1800000, status: "processing", method: "GoPay", account: "Budi Purnomo", date: "2025-03-18" },
  { id: "w3", amount: 3200000, status: "completed", method: "Bank BRI", account: "Budi Purnomo", date: "2025-02-15" },
] as const;

const STATUS_BADGE = {
  completed: { label: "Selesai", variant: "success" as const },
  processing: { label: "Diproses", variant: "warning" as const },
  pending: { label: "Menunggu", variant: "info" as const },
  rejected: { label: "Ditolak", variant: "destructive" as const },
};

export function WithdrawPage() {
  const [amount, setAmount] = useState("");
  const balance = 54200000; // demo saldo

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const value = Number(amount);
    if (!value || value < 50000) {
      toast.error("Minimal penarikan Rp 50.000");
      return;
    }
    if (value > balance) {
      toast.error("Saldo tidak mencukupi");
      return;
    }
    toast.success("Permintaan penarikan diajukan 🎉");
    setAmount("");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-extrabold tracking-tight">Penarikan Dana</h1>
        <p className="mt-1 text-sm text-muted-foreground">Tarik saldo hasil penjualanmu ke rekening.</p>
      </div>

      {/* Balance card */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary via-sky-600 to-accent p-6 text-white shadow-lift sm:p-8">
        <div aria-hidden className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
        <p className="text-sm font-semibold text-white/80">Saldo Tersedia</p>
        <p className="mt-2 font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">{formatCurrency(balance)}</p>
        <p className="mt-2 flex items-center gap-1.5 text-xs text-white/80">
          <Wallet className="h-3.5 w-3.5" /> Estimasi cair 1-2 hari kerja
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Withdraw form */}
        <form onSubmit={submit} className="space-y-5 rounded-2xl border border-border bg-card p-6 shadow-soft">
          <h2 className="font-heading text-lg font-bold">Ajukan Penarikan</h2>
          <div className="space-y-2">
            <Label htmlFor="withdraw-amount">Jumlah (Rp)</Label>
            <div className="relative">
              <Banknote className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input id="withdraw-amount" type="number" min={50000} placeholder="100000" value={amount} onChange={(e) => setAmount(e.target.value)} className="pl-10" />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Metode</Label>
            <Select defaultValue="bri">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="bri">Bank BRI · •••• 1234</SelectItem>
                <SelectItem value="bni">Bank BNI · •••• 5678</SelectItem>
                <SelectItem value="gopay">GoPay · •••• 9012</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button type="submit" size="lg" fullWidth variant="gradient">
            <ArrowDownToLine className="h-4 w-4" /> Tarik Dana
          </Button>
        </form>

        {/* History */}
        <div className="rounded-2xl border border-border bg-card shadow-soft">
          <div className="flex items-center justify-between border-b border-border px-6 py-4">
            <h2 className="font-heading text-lg font-bold">Riwayat Penarikan</h2>
            <Landmark className="h-5 w-5 text-primary" />
          </div>
          <div className="divide-y divide-border">
            {HISTORY.map((h, i) => (
              <motion.div
                key={h.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center justify-between gap-4 px-6 py-4"
              >
                <div>
                  <p className="font-bold">{formatCurrency(h.amount)}</p>
                  <p className="text-xs text-muted-foreground">{h.method} · {formatDateShort(h.date)}</p>
                </div>
                <Badge variant={STATUS_BADGE[h.status].variant}>{STATUS_BADGE[h.status].label}</Badge>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
