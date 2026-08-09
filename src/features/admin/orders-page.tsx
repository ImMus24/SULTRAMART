"use client";

import { ShoppingBag, ChevronRight, Package } from "lucide-react";
import { DataTable, type DataTableColumn } from "@/components/shared/data-table";
import { Button } from "@/components/ui/button";
import { MOCK_ALL } from "@/lib/mock/data";
import { OrderStatusBadge } from "@/components/orders/order-status-badge";
import { formatCurrency, formatDateTime } from "@/lib/format";
import { toast } from "sonner";

export function AdminOrdersPage() {
  const columns: DataTableColumn<(typeof MOCK_ALL.orders)[number]>[] = [
    { key: "orderNumber", header: "No. Pesanan", render: (o) => <span className="font-bold">{o.orderNumber}</span> },
    {
      key: "items",
      header: "Produk",
      render: (o) => (
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted">
            <Package className="h-3.5 w-3.5 text-muted-foreground" />
          </span>
          <span className="max-w-48 truncate text-muted-foreground">
            {o.items[0]?.name}
            {o.items.length > 1 && ` +${o.items.length - 1}`}
          </span>
        </div>
      ),
    },
    {
      key: "total",
      header: "Total",
      render: (o) => <span className="font-semibold">{formatCurrency(o.total)}</span>,
    },
    {
      key: "paymentMethod",
      header: "Pembayaran",
      render: (o) => <span className="capitalize">{o.paymentMethod}</span>,
    },
    {
      key: "createdAt",
      header: "Tanggal",
      render: (o) => <span className="text-muted-foreground">{formatDateTime(o.createdAt)}</span>,
    },
    { key: "status", header: "Status", render: (o) => <OrderStatusBadge status={o.status} /> },
    {
      key: "actions",
      header: "",
      render: (o) => (
        <div className="flex justify-end">
          <Button size="sm" variant="outline" onClick={() => toast.info(`Detail ${o.orderNumber} (demo)`)}>
            Detail <ChevronRight className="h-3.5 w-3.5" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="flex items-center gap-2 font-heading text-2xl font-extrabold tracking-tight">
          <ShoppingBag className="h-6 w-6 text-primary" /> Pesanan
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">Pantau seluruh transaksi platform.</p>
      </div>
      <DataTable columns={columns} data={MOCK_ALL.orders} rowKey={(o) => o.id} searchPlaceholder="Cari no. pesanan..." pageSize={10} />
    </div>
  );
}
