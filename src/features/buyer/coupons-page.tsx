"use client";

import Link from "next/link";
import { Ticket, Copy, Check } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { MOCK_ALL } from "@/lib/mock/data";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/shared/empty-state";
import { formatCurrency, formatDateShort } from "@/lib/format";

export function BuyerCouponsPage() {
  const coupons = MOCK_ALL.coupons;
  const [copied, setCopied] = useState<string | null>(null);

  function copyCode(code: string) {
    navigator.clipboard?.writeText(code).then(() => {
      setCopied(code);
      setTimeout(() => setCopied(null), 1500);
      toast.success("Kode kupon disalin!");
    });
  }

  if (!coupons.length) {
    return <EmptyState icon={Ticket} title="Belum ada kupon" description="Kupon dan voucher akan muncul di sini." />;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-extrabold tracking-tight">Kupon Saya</h1>
        <p className="mt-1 text-sm text-muted-foreground">Gunakan kupon untuk hemat lebih banyak saat checkout.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {coupons.map((coupon) => {
          const isExpired = new Date(coupon.expiresAt) < new Date();
          return (
            <div
              key={coupon.id}
              className={`relative overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-soft ${
                isExpired ? "opacity-60" : ""
              }`}
            >
              {/* perforation */}
              <span aria-hidden className="absolute -left-2 top-1/2 h-5 w-5 -translate-y-1/2 rounded-full bg-muted" />
              <span aria-hidden className="absolute -right-2 top-1/2 h-5 w-5 -translate-y-1/2 rounded-full bg-muted" />

              <div className="flex items-start justify-between gap-3">
                <div>
                  <Badge variant={isExpired ? "outline" : "soft-primary"}>{isExpired ? "Kedaluwarsa" : "Aktif"}</Badge>
                  <h2 className="mt-2 font-heading text-lg font-extrabold text-primary">{coupon.name}</h2>
                  <p className="text-sm text-muted-foreground">
                    {coupon.type === "percent" ? `Diskon ${coupon.value}%` : `Potongan ${formatCurrency(coupon.value)}`}
                    {coupon.minSpend > 0 && ` · min. belanja ${formatCurrency(coupon.minSpend)}`}
                  </p>
                </div>
                <button
                  onClick={() => copyCode(coupon.code)}
                  aria-label={`Salin kode ${coupon.code}`}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                >
                  {copied === coupon.code ? <Check className="h-4 w-4 text-accent" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>

              <div className="mt-4 flex items-center justify-between rounded-xl border border-dashed border-primary/30 bg-muted/40 px-4 py-3">
                <code className="font-heading text-base font-extrabold tracking-widest text-primary">{coupon.code}</code>
                <span className="text-xs text-muted-foreground">Berlaku s.d. {formatDateShort(coupon.expiresAt)}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
