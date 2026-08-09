import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { OrderHistoryPage } from "@/features/orders/order-history-page";

export const metadata: Metadata = buildMetadata({
  title: "Pesanan Saya",
  description: "Kelola dan lacak semua pesanan produk UMKM kamu.",
});

export default function OrdersRoute() {
  return <OrderHistoryPage />;
}
