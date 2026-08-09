import { Badge } from "@/components/ui/badge";
import type { OrderStatus } from "@/types";

const STATUS_MAP: Record<OrderStatus, { label: string; variant: "warning" | "info" | "default" | "success" | "destructive" }> = {
  pending: { label: "Menunggu Pembayaran", variant: "warning" },
  paid: { label: "Dibayar", variant: "info" },
  processed: { label: "Dikemas", variant: "default" },
  shipped: { label: "Dikirim", variant: "default" },
  delivered: { label: "Terkirim", variant: "success" },
  completed: { label: "Selesai", variant: "success" },
  cancelled: { label: "Dibatalkan", variant: "destructive" },
};

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  const config = STATUS_MAP[status];
  return <Badge variant={config.variant}>{config.label}</Badge>;
}
