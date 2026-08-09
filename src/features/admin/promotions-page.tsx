"use client";

import { Megaphone, Plus, Percent, Ticket } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MOCK_ALL } from "@/lib/mock/data";
import { formatCurrency, formatDateShort } from "@/lib/format";
import { toast } from "sonner";

export function AdminPromotionsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="flex items-center gap-2 font-heading text-2xl font-extrabold tracking-tight">
            <Megaphone className="h-6 w-6 text-primary" /> Promosi
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">Kelola kupon, voucher, dan kampanye.</p>
        </div>
        <Button onClick={() => toast.info("Buat promosi (demo)")}>
          <Plus className="h-4 w-4" /> Buat Promosi
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {MOCK_ALL.coupons.map((coupon) => (
          <div key={coupon.id} className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-5 shadow-soft">
            <div className="flex items-center justify-between">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-accent/15">
                {coupon.type === "percent" ? <Percent className="h-5 w-5 text-primary" /> : <Ticket className="h-5 w-5 text-primary" />}
              </span>
              <Badge variant="success">Aktif</Badge>
            </div>
            <div>
              <p className="font-bold">{coupon.name}</p>
              <p className="font-heading text-lg font-extrabold text-primary">{coupon.code}</p>
            </div>
            <div className="text-xs text-muted-foreground">
              <p>
                {coupon.type === "percent" ? `Diskon ${coupon.value}%` : `Potongan ${formatCurrency(coupon.value)}`}
                {coupon.minSpend > 0 && ` · min ${formatCurrency(coupon.minSpend)}`}
              </p>
              <p>Berlaku s.d. {formatDateShort(coupon.expiresAt)}</p>
            </div>
            <div className="mt-auto flex gap-2">
              <Button size="sm" variant="outline" className="flex-1" onClick={() => toast.info("Edit promosi (demo)")}>
                Edit
              </Button>
              <Button size="sm" variant="ghost" className="text-destructive" onClick={() => toast.success("Promosi dihentikan (demo)")}>
                Hentikan
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
