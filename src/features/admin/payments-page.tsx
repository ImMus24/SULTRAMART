"use client";

import { CreditCard, Download } from "lucide-react";
import { DataTable, type DataTableColumn } from "@/components/shared/data-table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MOCK_ALL } from "@/lib/mock/data";
import { formatCurrency, formatDateTime } from "@/lib/format";
import { toast } from "sonner";

interface PaymentRow {
  id: string;
  orderNumber: string;
  method: string;
  amount: number;
  status: "success" | "pending" | "failed" | "refunded";
  paidAt: string;
}

const PAYMENTS: PaymentRow[] = MOCK_ALL.orders.map((o) => ({
  id: `pay-${o.id}`,
  orderNumber: o.orderNumber,
  method: o.paymentMethod,
  amount: o.total,
  status: o.status === "pending" || o.status === "cancelled" ? "pending" : "success",
  paidAt: o.createdAt,
}));

export function AdminPaymentsPage() {
  const columns: DataTableColumn<PaymentRow>[] = [
    { key: "orderNumber", header: "Ref. Pesanan", render: (p) => <span className="font-bold">{p.orderNumber}</span> },
    {
      key: "method",
      header: "Metode",
      render: (p) => <Badge variant="soft-primary" className="uppercase">{p.method}</Badge>,
    },
    { key: "amount", header: "Nominal", render: (p) => <span className="font-semibold">{formatCurrency(p.amount)}</span> },
    {
      key: "status",
      header: "Status",
      render: (p) =>
        p.status === "success" ? (
          <Badge variant="success">Berhasil</Badge>
        ) : p.status === "pending" ? (
          <Badge variant="warning">Menunggu</Badge>
        ) : p.status === "failed" ? (
          <Badge variant="destructive">Gagal</Badge>
        ) : (
          <Badge variant="outline">Dikembalikan</Badge>
        ),
    },
    { key: "paidAt", header: "Waktu", render: (p) => <span className="text-muted-foreground">{formatDateTime(p.paidAt)}</span> },
    {
      key: "actions",
      header: "",
      render: (p) => (
        <div className="flex justify-end">
          <Button size="sm" variant="outline" onClick={() => toast.info("Unduh bukti (demo)")}>
            <Download className="h-3.5 w-3.5" /> Bukti
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="flex items-center gap-2 font-heading text-2xl font-extrabold tracking-tight">
          <CreditCard className="h-6 w-6 text-primary" /> Pembayaran
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">Rekonsiliasi semua metode pembayaran.</p>
      </div>
      <DataTable columns={columns} data={PAYMENTS} rowKey={(p) => p.id} searchPlaceholder="Cari pembayaran..." pageSize={10} />
    </div>
  );
}
