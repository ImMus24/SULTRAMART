import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { OrderDetailPage } from "@/features/orders/order-detail-page";

export const metadata: Metadata = buildMetadata({
  title: "Detail Pesanan",
  description: "Lacak status pesanan produk UMKM kamu.",
});

export default function OrderDetailRoute() {
  return <OrderDetailPage />;
}
