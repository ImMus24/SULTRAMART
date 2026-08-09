"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Download, MapPin, Printer } from "lucide-react";
import { MOCK_ALL } from "@/lib/mock/data";
import { Logo } from "@/components/shared/logo";
import { Button } from "@/components/ui/button";
import { OrderStatusBadge } from "@/components/orders/order-status-badge";
import { formatCurrency, formatDateTime } from "@/lib/format";
import { SITE_NAME } from "@/lib/seo";

export function InvoicePage() {
  const params = useParams<{ id: string }>();
  const order = MOCK_ALL.orders.find((o) => o.id === params?.id);

  if (!order) {
    return (
      <div className="container-x flex flex-col items-center gap-4 py-20 text-center">
        <h1 className="font-heading text-2xl font-extrabold">Invoice tidak ditemukan</h1>
        <Button asChild><Link href="/pesanan">Kembali ke Pesanan</Link></Button>
      </div>
    );
  }

  return (
    <div className="container-x py-10">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="font-heading text-2xl font-extrabold tracking-tight">Invoice Pesanan</h1>
        <div className="flex gap-2 print:hidden">
          <Button variant="outline" onClick={() => window.print()}>
            <Printer className="h-4 w-4" /> Cetak
          </Button>
          <Button variant="outline-primary">
            <Download className="h-4 w-4" /> Unduh PDF
          </Button>
        </div>
      </div>

      {/* Printable invoice card */}
      <div className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-border bg-card shadow-lift print:border-0 print:shadow-none">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border bg-muted/30 p-6 print:p-4">
          <Logo />
          <div className="text-right">
            <p className="font-heading text-lg font-extrabold">INVOICE</p>
            <p className="text-sm text-muted-foreground">{order.orderNumber}</p>
            <p className="text-xs text-muted-foreground">{formatDateTime(order.createdAt)}</p>
          </div>
        </div>

        <div className="space-y-6 p-6 print:p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Status</p>
              <OrderStatusBadge status={order.status} />
            </div>
            <div className="text-right text-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Metode Pembayaran</p>
              <p className="font-bold capitalize">{order.paymentMethod}</p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <p className="mb-1 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                <MapPin className="h-3.5 w-3.5" /> Kirim ke
              </p>
              <p className="font-bold">{order.address.recipientName}</p>
              <p className="text-sm text-muted-foreground">{order.address.phone}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {order.address.detail}, {order.address.city} {order.address.postalCode}
              </p>
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-4">
              <p className="mb-1 text-xs font-bold uppercase tracking-wider text-muted-foreground">Dari</p>
              <p className="font-bold">{SITE_NAME} Official</p>
              <p className="text-sm text-muted-foreground">Kendari, Sulawesi Tenggara</p>
              <p className="mt-1 text-sm text-muted-foreground">halo@sultramart.id</p>
            </div>
          </div>

          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left text-xs uppercase tracking-wider text-muted-foreground">
                <th className="pb-2 font-bold">Produk</th>
                <th className="pb-2 text-center font-bold">Qty</th>
                <th className="pb-2 text-right font-bold">Harga</th>
                <th className="pb-2 text-right font-bold">Subtotal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {order.items.map((item) => (
                <tr key={item.productId}>
                  <td className="py-3">
                    <p className="font-bold">{item.name}</p>
                    <p className="text-xs text-muted-foreground">{item.storeName}</p>
                  </td>
                  <td className="py-3 text-center">{item.qty}</td>
                  <td className="py-3 text-right">{formatCurrency(item.price)}</td>
                  <td className="py-3 text-right font-semibold">{formatCurrency(item.price * item.qty)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="ml-auto max-w-xs space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-semibold">{formatCurrency(order.subtotal)}</span>
            </div>
            {order.discount > 0 && (
              <div className="flex justify-between text-accent">
                <span>Diskon</span>
                <span className="font-semibold">-{formatCurrency(order.discount)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-muted-foreground">Ongkir</span>
              <span className="font-semibold">{formatCurrency(order.shippingCost)}</span>
            </div>
            <div className="flex justify-between border-t border-dashed border-border pt-2 text-base font-bold">
              <span>Total</span>
              <span className="font-heading text-lg text-primary">{formatCurrency(order.total)}</span>
            </div>
          </div>

          <p className="border-t border-border pt-4 text-center text-xs text-muted-foreground">
            Terima kasih telah mendukung UMKM Sulawesi Tenggara. Invoice ini dibuat otomatis oleh {SITE_NAME}.
          </p>
        </div>
      </div>
    </div>
  );
}
