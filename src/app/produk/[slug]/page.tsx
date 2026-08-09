import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { ProductDetailPage } from "@/features/products/detail-page";

export const metadata: Metadata = buildMetadata({
  title: "Detail Produk",
  description:
    "Lihat detail produk UMKM Sulawesi Tenggara: foto, harga, spesifikasi, ulasan, dan produk serupa.",
});

export default function ProductDetailRoute() {
  return <ProductDetailPage />;
}
